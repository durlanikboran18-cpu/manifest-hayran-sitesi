// Supabase sunucu işlevi "bildirim": yönetim sayfasının yazdığı bildirimi cihazlara parça parça gönderir (Web Push, ücretsiz).
// GET: açık anahtarı döner. POST {id, anahtar}: sıradaki 50 cihaza gönderir, {giden, bitti} döner; sayfa bitene kadar yeniden çağırır.
// Şifre buraya gelmez: anahtar, manifest_yonet_bildirim_hazirla'nın verdiği 15 dakikalık tek seferlik anahtardır.
const TABAN = Deno.env.get('SUPABASE_URL')!, GIZLI = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const SITE = 'https://durlanikboran18-cpu.github.io', ADRES = SITE + '/manifest-hayran-sitesi/', ADET = 50;
const HEDEF: Record<string, string> = { sarki: '#sarkilar', konser: '#biletler', bilet: '#biletler' };
type Cift = { acik: string; gizli: JsonWebKey };
type Abone = { id: number; uc: string; p: string; a: string; dil: string };

const yazi = (s: string) => new TextEncoder().encode(s);
const b64 = (b: Uint8Array) => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const coz = (s: string) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
const ekle = (...l: Uint8Array[]) => { const r = new Uint8Array(l.reduce((a, b) => a + b.length, 0)); let i = 0; for (const b of l) { r.set(b, i); i += b.length; } return r; };
const EC = { name: 'ECDH', namedCurve: 'P-256' }, ES = { name: 'ECDSA', namedCurve: 'P-256' };

const cagir = async (ad: string, v: unknown) => {
  const r = await fetch(`${TABAN}/rest/v1/rpc/manifest_ic_bildirim_${ad}`, { method: 'POST', headers: { apikey: GIZLI, Authorization: `Bearer ${GIZLI}`, 'Content-Type': 'application/json' }, body: JSON.stringify(v) });
  const m = await r.text(); if (!r.ok) throw Error(m); return m ? JSON.parse(m) : null;
};
const vapid = async (): Promise<Cift> => {
  const v = await cagir('vapid', {}); if (v) return v;
  const c = await crypto.subtle.generateKey(ES, true, ['sign', 'verify']) as CryptoKeyPair;
  return cagir('vapid', { p_yeni: { acik: b64(new Uint8Array(await crypto.subtle.exportKey('raw', c.publicKey))), gizli: await crypto.subtle.exportKey('jwk', c.privateKey) } });
};
const imza = async (koken: string, v: Cift) => {
  const k = await crypto.subtle.importKey('jwk', v.gizli, ES, false, ['sign']);
  const g = `${b64(yazi('{"typ":"JWT","alg":"ES256"}'))}.${b64(yazi(JSON.stringify({ aud: koken, exp: Math.floor(Date.now() / 1000) + 43200, sub: ADRES })))}`;
  return `vapid t=${g}.${b64(new Uint8Array(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, k, yazi(g))))}, k=${v.acik}`;
};
const hkdf = async (tuz: Uint8Array, ikm: Uint8Array, bilgi: Uint8Array, n: number) =>
  new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt: tuz, info: bilgi }, await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']), n * 8));
// RFC 8291: metni yalnız o cihaz açabilir, aradaki Google/Apple/Mozilla sunucusu okuyamaz
export const sifrele = async (metin: string, p: string, a: string) => {
  const alici = coz(p), tuz = crypto.getRandomValues(new Uint8Array(16)), c = await crypto.subtle.generateKey(EC, true, ['deriveBits']) as CryptoKeyPair;
  const ben = new Uint8Array(await crypto.subtle.exportKey('raw', c.publicKey));
  const ortak = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: await crypto.subtle.importKey('raw', alici, EC, false, []) }, c.privateKey, 256));
  const ikm = await hkdf(coz(a), ortak, ekle(yazi('WebPush: info\0'), alici, ben), 32);
  const k = await crypto.subtle.importKey('raw', await hkdf(tuz, ikm, yazi('Content-Encoding: aes128gcm\0'), 16), 'AES-GCM', false, ['encrypt']);
  const govde = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: await hkdf(tuz, ikm, yazi('Content-Encoding: nonce\0'), 12) }, k, ekle(yazi(metin), new Uint8Array([2]))));
  return ekle(tuz, new Uint8Array([0, 0, 16, 0, 65]), ben, govde);
};

Deno.serve(async (q) => {
  const bas = { 'Access-Control-Allow-Origin': SITE, 'Access-Control-Allow-Headers': 'content-type,apikey', 'Access-Control-Allow-Methods': 'GET,POST', 'Content-Type': 'application/json', Vary: 'Origin' };
  const cevap = (v: unknown, status = 200) => new Response(JSON.stringify(v), { status, headers: bas });
  if (q.method === 'OPTIONS') return new Response(null, { status: 204, headers: bas });
  try {
    if (q.method === 'GET') return cevap({ acik: (await vapid()).acik });
    if (q.method !== 'POST') return cevap({ hata: 'yontem' }, 405);
    const g = await q.json().catch(() => null);
    if (!Number.isSafeInteger(g?.id) || !/^[0-9a-f]{64}$/.test(g?.anahtar ?? '')) return cevap({ hata: 'istek' }, 400);
    const v = await vapid(), b = await cagir('al', { p_id: g.id, p_anahtar: g.anahtar, p_adet: ADET });
    if (!b) return cevap({ hata: 'anahtar' }, 403);
    const imzalar = new Map<string, Promise<string>>(), olen: number[] = []; let giden = 0;
    await Promise.all((b.liste as Abone[]).map(async (x) => {
      try {
        const en = x.dil !== 'tr' && b.baslik_en, koken = new URL(x.uc).origin;
        if (!imzalar.has(koken)) imzalar.set(koken, imza(koken, v));
        const headers = { Authorization: await imzalar.get(koken)!, 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', TTL: '172800', Urgency: 'high' };
        const body = await sifrele(JSON.stringify({ b: en ? b.baslik_en : b.baslik, m: en ? b.metin_en : b.metin, u: HEDEF[b.tur], t: 'haber-' + g.id, d: en ? 'en' : 'tr' }), x.p, x.a);
        const at = () => fetch(x.uc, { method: 'POST', headers, body, redirect: 'manual', signal: AbortSignal.timeout(10000) });
        let r = await at(); await r.body?.cancel();
        if (r.status === 429 || r.status >= 500) { await new Promise((o) => setTimeout(o, 1500)); r = await at(); await r.body?.cancel(); }
        if (r.ok) giden++; else if (r.status === 404 || r.status === 410) olen.push(x.id); else console.warn('teslim', koken, r.status);
      } catch (e) { console.warn('teslim', (e as Error).message); }
    }));
    await cagir('sonuc', { p_id: g.id, p_giden: giden, p_olen: olen });
    return cevap({ giden, bitti: b.bitti });
  } catch (e) { console.error((e as Error).message); return cevap({ hata: 'sunucu' }, 500); }
});
