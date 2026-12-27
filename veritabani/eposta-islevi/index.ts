// "eposta" Edge Function'ı: onay ve şifre yenileme kodunu siteye ait Gmail hesabından gönderir.
// Gizli bilgiler Supabase'de durur: EPOSTA_ADRES (Gmail adresi) ve EPOSTA_SIFRE (uygulama şifresi). Bu dosyaya yazılmaz.
import nodemailer from 'npm:nodemailer@10.6.6';

const IZINLI = ['https://durlanikboran18-cpu.github.io', 'https://localhost', 'capacitor://localhost'];
const METIN: Record<string, { onay: string; kurtar: string; sure: string; degil: string }> = {
  tr: { onay: 'E-postanı onaylama kodun', kurtar: 'Şifreni yenileme kodun', sure: 'Kod 15 dakika geçerli. Kimseyle paylaşma.', degil: 'Bunu sen istemediysen bu mesajı yok say.' },
  en: { onay: 'Your email confirmation code', kurtar: 'Your password reset code', sure: 'The code is valid for 15 minutes. Do not share it.', degil: 'If you did not ask for this, ignore this message.' },
  de: { onay: 'Dein Code zur E-Mail-Bestätigung', kurtar: 'Dein Code für ein neues Passwort', sure: 'Der Code gilt 15 Minuten. Gib ihn nicht weiter.', degil: 'Wenn du das nicht angefordert hast, ignoriere diese Nachricht.' },
  fr: { onay: 'Ton code de confirmation', kurtar: 'Ton code pour changer de mot de passe', sure: 'Le code est valable 15 minutes. Ne le partage pas.', degil: 'Si tu n’as rien demandé, ignore ce message.' },
};

const veritabani = async (ad: string, v: unknown) => {
  const anahtar = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS')!).default;
  const r = await fetch(`${Deno.env.get('SUPABASE_URL')}/rest/v1/rpc/manifest_ic_posta_${ad}`, { method: 'POST', headers: { apikey: anahtar, 'Content-Type': 'application/json' }, body: JSON.stringify(v) });
  if (!r.ok) throw Error(`veritabani ${r.status}`);
  return await r.json();
};

const gonder = async (is: 'onay' | 'kurtar', dil: string, g: { kod: string; eposta: string }) => {
  const adres = Deno.env.get('EPOSTA_ADRES')!, m = METIN[dil] ?? METIN.tr;
  const posta = nodemailer.createTransport({ host: Deno.env.get('EPOSTA_SUNUCU') ?? 'smtp.gmail.com', port: Number(Deno.env.get('EPOSTA_KAPI') ?? 465), secure: true, auth: { user: adres, pass: Deno.env.get('EPOSTA_SIFRE')!.replace(/\s/g, '') }, connectionTimeout: 10000, socketTimeout: 15000 });
  await posta.sendMail({ from: { name: 'manifest hayran sitesi', address: adres }, to: g.eposta, subject: `${m[is]}: ${g.kod}`, text: `${m[is]}: ${g.kod}\n\n${m.sure}\n${m.degil}\n\nmanifest hayran sitesi (resmî değildir)` });
};

Deno.serve(async (istek) => {
  const kaynak = istek.headers.get('origin') ?? '';
  const baslik: Record<string, string> = { 'Content-Type': 'application/json', Vary: 'Origin' };
  if (IZINLI.includes(kaynak)) Object.assign(baslik, { 'Access-Control-Allow-Origin': kaynak, 'Access-Control-Allow-Headers': 'content-type, apikey', 'Access-Control-Allow-Methods': 'POST' });
  const yanit = (v: unknown, kod = 200) => new Response(JSON.stringify(v), { status: kod, headers: baslik });
  if (istek.method === 'OPTIONS') return new Response(null, { status: 204, headers: baslik });
  if (istek.method !== 'POST' || !IZINLI.includes(kaynak)) return yanit({ hata: 'gecersiz' }, 403);
  try {
    const v = await istek.json(), yazi = (x: unknown, n: number) => typeof x === 'string' ? x.slice(0, n) : '';
    const p_ip = istek.headers.get('cf-connecting-ip') ?? istek.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'yok', dil = yazi(v.dil, 2);
    if (v.is === 'ekle') {
      const g = await veritabani('ekle', { p_jeton: yazi(v.jeton, 64), p_sifre: yazi(v.sifre, 200), p_eposta: yazi(v.eposta, 300), p_ip });
      if (g.hata) return yanit(g);
      try { await gonder('onay', dil, g); } catch (e) { console.error('mail gitmedi', (e as { code?: string }).code ?? ''); return yanit({ hata: 'mail_gitmedi' }); }
      return yanit({ tamam: true });
    }
    if (v.is === 'kurtar') {
      // Adın kayıtlı olup olmadığı yanıttan da süreden de anlaşılmasın: iş arkada yapılır, yanıt hep aynıdır
      // @ts-ignore EdgeRuntime Supabase'de tanımlıdır
      EdgeRuntime.waitUntil((async () => { try { const g = await veritabani('kurtar', { p_ad: yazi(v.ad, 40), p_ip }); if (g) await gonder('kurtar', dil, g); } catch (e) { console.error('kurtarma maili gitmedi', (e as { code?: string }).code ?? ''); } })());
      return yanit({ tamam: true });
    }
    return yanit({ hata: 'gecersiz' }, 400);
  } catch { return yanit({ hata: 'sunucu' }, 500); }
});
