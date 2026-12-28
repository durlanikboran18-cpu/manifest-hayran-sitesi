// Konser videoları için Supabase işlevi. Adı "video", JWT denetimi kapalı kurulur (yetkiyi üye jetonu ya da yönetim bileti verir).
// Dosyalar buradan geçmez: tarayıcı, burada imzalanan süreli bağlantılarla doğrudan özel depoya yükler ve oradan indirir.
// Gizli ayarlar (Supabase > Edge Functions > Secrets): DEPO_ADRES (https://<hesap>.eu.r2.cloudflarestorage.com), DEPO_KOVA, DEPO_ANAHTAR, DEPO_GIZLI
import { AwsClient } from 'npm:aws4fetch@1.0.20';

const env = (a: string) => Deno.env.get(a) || '';
const PARCA = 16 * 1024 * 1024, KAPAK_EN_COK = 200_000, SAAT = 3600;
const BAS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type, apikey', 'access-control-allow-methods': 'POST' };
const cevap = (v: unknown, s = 200) => new Response(JSON.stringify(v), { status: s, headers: { ...BAS, 'content-type': 'application/json', 'cache-control': 'no-store' } });

const rpc = async (ad: string, v: unknown) => {
  const k = env('SUPABASE_SERVICE_ROLE_KEY');
  const r = await fetch(`${env('SUPABASE_URL')}/rest/v1/rpc/manifest_${ad}`, { method: 'POST', headers: { apikey: k, authorization: `Bearer ${k}`, 'content-type': 'application/json' }, body: JSON.stringify(v) });
  if (!r.ok) throw Error(`${ad} ${r.status} ${await r.text()}`);
  const m = await r.text();
  return m ? JSON.parse(m) : null;
};

const aws = () => new AwsClient({ accessKeyId: env('DEPO_ANAHTAR'), secretAccessKey: env('DEPO_GIZLI'), service: 's3', region: 'auto', retries: 2 });
const adres = (yol: string, q: Record<string, string> = {}) => {
  const u = new URL(`${env('DEPO_ADRES')}/${env('DEPO_KOVA')}/${yol}`);
  for (const [a, b] of Object.entries(q)) u.searchParams.set(a, b);
  return u.toString();
};
const kapakYolu = (yol: string) => yol.replace(/\.\w+$/, '.jpg');
// Kapak önce geçici yere yüklenir, bitince işlev yerine taşır; böylece onaydan sonra değiştirilemez
const geciciYol = (yol: string) => 'gecici/' + kapakYolu(yol).split('/')[1];
// Başlıklar da imzalanır: söylenenden büyük parça ya da başka türde dosya kabul edilmez
const imzala = async (c: AwsClient, method: string, yol: string, sure: number, q = {}, headers = {}) =>
  (await c.sign(adres(yol, { 'X-Amz-Expires': String(sure), ...q }), { method, headers, aws: { signQuery: true, allHeaders: true } })).url;
const oku = (c: AwsClient, yol: string, q = {}) => imzala(c, 'GET', yol, 6 * SAAT, q);
const depo = async (c: AwsClient, method: string, yol: string, q = {}, o: RequestInit = {}) => {
  const r = await c.fetch(adres(yol, q), { method, ...o });
  if (!r.ok && !(method === 'DELETE' && r.status === 404)) throw Error(`depo ${method} ${r.status} ${(await r.text()).slice(0, 300)}`);
  return r;
};
const etiket = (x: string, a: string) => x.match(new RegExp(`<${a}>([^<]*)</${a}>`))?.[1] || '';

const temizle = async (c: AwsClient) => {
  const biten: string[] = [];
  for (const x of await rpc('video_cop_oku', {})) {
    try {
      if (x.yukleme) await depo(c, 'DELETE', x.yol, { uploadId: x.yukleme });
      await depo(c, 'DELETE', x.yol);
      await depo(c, 'DELETE', kapakYolu(x.yol));
      await depo(c, 'DELETE', geciciYol(x.yol));
      biten.push(x.yol);
    } catch (e) { console.error('silinemedi', x.yol, String(e)); }
  }
  if (biten.length) await rpc('video_cop_sil', { p_yollar: biten });
};

const isler: Record<string, (c: AwsClient, v: any) => Promise<unknown>> = {
  async liste(c, v) {
    const l = await rpc('videolar', { p_jeton: v.jeton || null, p_konser: v.konser });
    return Promise.all(l.map(async ({ yol, ...x }: any) => ({
      ...x,
      izle: await oku(c, yol),
      indir: await oku(c, yol, { 'response-content-disposition': `attachment; filename="manifest-${yol.slice(0, 10)}-${x.id.slice(0, 4)}${yol.match(/\.\w+$/)[0]}"` }),
      kapak: x.kapak ? await oku(c, kapakYolu(yol)) : null,
    })));
  },
  async basla(c, v) {
    await temizle(c).catch((e) => console.error(String(e)));
    const boyut = Number(v.boyut), kapak = Number(v.kapak) || 0;
    if (!Number.isSafeInteger(boyut) || !Number.isSafeInteger(kapak) || kapak < 0 || kapak > KAPAK_EN_COK) return { hata: 'video_uygun_degil' };
    const r = await rpc('video_basla', { p_jeton: v.jeton, p_konser: v.konser, p_boyut: boyut, p_tur: v.tur, p_yazi: v.yazi, p_sure: v.sure, p_en: v.en, p_boy: v.boy });
    if (r.hata) return r;
    try {
      const x = await (await depo(c, 'POST', r.yol, { uploads: '' }, { headers: { 'content-type': v.tur } })).text(), no = etiket(x, 'UploadId');
      if (!no) throw Error('yükleme numarası yok');
      const k = await rpc('video_yukleme', { p_jeton: v.jeton, p_id: r.id, p_yukleme: no });
      if (k.hata) return k;
      const n = Math.ceil(boyut / PARCA);
      return {
        id: r.id, parca: PARCA,
        adresler: await Promise.all(Array.from({ length: n }, (_, i) => imzala(c, 'PUT', r.yol, 12 * SAAT, { partNumber: String(i + 1), uploadId: no }, { 'content-length': String(Math.min(PARCA, boyut - i * PARCA)) }))),
        kapak: kapak ? await imzala(c, 'PUT', geciciYol(r.yol), SAAT / 4, {}, { 'content-type': 'image/jpeg', 'content-length': String(kapak) }) : null,
      };
    } catch (e) { await rpc('video_bitti', { p_id: r.id, p_tamam: false, p_kapak: false }); throw e; }
  },
  async bitir(c, v) {
    const r = await rpc('video_yukleme', { p_jeton: v.jeton, p_id: v.id });
    if (r.hata) return r;
    if (!r.yukleme) return { hata: 'video_yok' };
    // Parçalar tarayıcının sözüne göre değil, deponun kendi listesine göre birleştirilir
    const x = await (await depo(c, 'GET', r.yol, { uploadId: r.yukleme, 'max-parts': '1000' })).text();
    const p = [...x.matchAll(/<Part>([\s\S]*?)<\/Part>/g)].map((m) => ({ no: +etiket(m[1], 'PartNumber'), e: etiket(m[1], 'ETag'), b: +etiket(m[1], 'Size') })).sort((a, b) => a.no - b.no);
    if (p.reduce((a, q) => a + q.b, 0) !== r.boyut) return { hata: 'video_eksik' };
    const s = await (await depo(c, 'POST', r.yol, { uploadId: r.yukleme }, { headers: { 'content-type': 'application/xml' }, body: `<CompleteMultipartUpload>${p.map((q) => `<Part><PartNumber>${q.no}</PartNumber><ETag>${q.e}</ETag></Part>`).join('')}</CompleteMultipartUpload>` })).text();
    if (s.includes('<Error>')) throw Error(s.slice(0, 300));
    // Gerçekten video mu: MP4 ve MOV dosyaları "ftyp" kutusuyla başlar
    const bas = new TextDecoder('latin1').decode(new Uint8Array(await (await depo(c, 'GET', r.yol, {}, { headers: { range: 'bytes=0-15' } })).arrayBuffer()).slice(4, 8));
    const tamam = ['ftyp', 'wide', 'moov', 'mdat', 'free', 'skip'].includes(bas);
    let kapak = false;
    if (tamam && v.kapak === true) {
      try {
        const g = new Uint8Array(await (await depo(c, 'GET', geciciYol(r.yol))).arrayBuffer());
        if (g.length <= KAPAK_EN_COK && g[0] === 0xff && g[1] === 0xd8) { await depo(c, 'PUT', kapakYolu(r.yol), {}, { headers: { 'content-type': 'image/jpeg' }, body: g }); kapak = true; }
        await depo(c, 'DELETE', geciciYol(r.yol));
      } catch (e) { console.error('kapak', String(e)); }
    }
    await rpc('video_bitti', { p_id: v.id, p_tamam: tamam, p_kapak: kapak });
    if (!tamam) { await temizle(c); return { hata: 'video_uygun_degil' }; }
    return { tamam: true };
  },
  async yonet(c, v) {
    const l = await rpc('video_bilet', { p_bilet: v.bilet });
    if (!l) return { hata: 'giris_gerek' };
    return Object.fromEntries(await Promise.all(l.map(async (x: any) => [x.id, { izle: await oku(c, x.yol), kapak: x.kapak ? await oku(c, kapakYolu(x.yol)) : null }])));
  },
  async temizle(c) { await temizle(c); return { tamam: true }; },
};

Deno.serve(async (q) => {
  if (q.method === 'OPTIONS') return new Response(null, { headers: BAS });
  if (q.method !== 'POST') return cevap({ hata: 'yontem' }, 405);
  if (!env('DEPO_ADRES') || !env('DEPO_KOVA') || !env('DEPO_ANAHTAR') || !env('DEPO_GIZLI')) return cevap({ hata: 'video_kapali' });
  try {
    const m = await q.text();
    if (m.length > 5000) return cevap({ hata: 'video_uygun_degil' }, 400);
    const v = JSON.parse(m), f = Object.hasOwn(isler, v.is) && isler[v.is];
    return f ? cevap(await f(aws(), v)) : cevap({ hata: 'yok' }, 400);
  } catch (e) { console.error(String(e)); return cevap({ hata: 'sunucu' }, 500); }
});
