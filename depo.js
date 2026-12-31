// Ortak bölümlerin (oylar, duvar, puanlar, öneriler, setlist, düello, üyelik, blog) veritabanı bağlantısı.
// Buraya yalnız herkese açık (publishable) anahtar yazılır, gizli anahtar asla.
{
// Site başka bir sayfanın içine gömülüp düğmelerine gizlice bastırılamasın
if(top!==self){document.documentElement.replaceChildren();throw Error('gömülemez')}
const ADRES='https://tjckidaimyixqbfrched.supabase.co',ANAHTAR='sb_publishable_7L56zLyjEjV5cRvE_y_WTw_BCC7o41d';
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
// Oylar ve duvar üyelik istemez: her tarayıcı kendine rastgele bir anahtar üretir, kayıtlar bu anahtarın özetine bağlanır
let gizli;try{gizli=localStorage.getItem('ziyaretci')}catch{}
if(!/^[0-9a-f]{64}$/.test(gizli||'')){gizli=hex(crypto.getRandomValues(new Uint8Array(32)));try{localStorage.setItem('ziyaretci',gizli)}catch{}}
const istek=async(ad,v)=>{const r=await fetch(`${ADRES}/rest/v1/rpc/manifest_${ad}`,{method:'POST',headers:{apikey:ANAHTAR,'Content-Type':'application/json'},body:JSON.stringify(v)});if(!r.ok)throw Error(await r.text());const m=await r.text();return m?JSON.parse(m):null};
// Üye giriş yapınca oylar, duvar, puanlar ve öneriler hesabın anahtarına bağlanır (veritabani/018-hesap-oylari.sql).
// Harita, canlı quiz ve klip gecesi hep tarayıcının anahtarını kullanır: şehir hesapla eşleştirilemez
let hesap='';
const HESAPLI=['yaz','sil','oku','say','hafta_oku','hafta_yaz'];
const cagir=(ad,v)=>istek(ad,{p_anahtar:hesap&&HESAPLI.includes(ad)?hesap:gizli,...v});
const sayilan=['oylar','katilim','setlist','duello'];
// Kayıt listesi [{id,veri}] ya da sayılan türlerde {toplam,say:{seçenek:adet},benim:[...]}
const oku=t=>cagir(sayilan.includes(t)?'say':'oku',{p_tur:t});
const dinleyen={},yenile=async t=>{const l=dinleyen[t];if(!l)return;try{const v=await oku(t);l.forEach(([f])=>f(v))}catch(e){l.forEach(([,h])=>h?.(e))}};
// Başkalarının yazdıkları, sekme açıkken dakikada bir yenilenir
setInterval(()=>{if(!document.hidden)Object.keys(dinleyen).forEach(yenile)},60000);
window.DEPO={
 // false yapılırsa blog, hesap ve girişli işaretleme gizlenir
 // Şimdilik gizli sayfalar. Bir sayfayı yeniden açmak için adını listeden sil: 'galeri', 'kimsoyluyor'. Haftalık ligi kapatmak için 'lig' eklenir
 gizli:['galeri','kimsoyluyor','lig'],
 // Bildirimleri imzalayan anahtarın herkese açık yarısı (gizli yarısı yalnız veritabanında). Boşsa "Haber ver" sayfası görünmez
 bildirimAnahtari:'BLN3AH9z2KQ0LGLppZQa0kDEoYxPCowivSevmRgHRz5BaV3R85T90GP3-Z9QJoZMPECC8O_oFeHqHU3H2wu5LzQ',
 uyelikAcik:true,
 // false yapılırsa konser defteri gizlenir (tablosu: veritabani/007-konser-defteri.sql)
 defterAcik:true,
 // Kartlar üyenin hesabında durur, her cihazda aynı albüm görünür (tablosu: veritabani/017-hesap-kayitlari.sql). false yapılırsa yalnız tarayıcıda kalır
 kartlarHesapta:false,
 // Rozet, rekor, dans ve ışık çubuğu kayıtları ile oylar üyenin hesabında durur (hesap-kayit.js, veritabani/017 ve 018). false yapılırsa yalnız tarayıcıda kalır
 hesapKaydi:false,
 uye:istek,
 cagir,
 anahtar:()=>gizli,
 kimlik:()=>crypto.subtle.digest('SHA-256',new TextEncoder().encode(hesap||gizli)).then(hex),
 hesapla:async a=>{a=/^[0-9a-f]{64}$/.test(a||'')?a:'';if(a===hesap)return;hesap=a;document.dispatchEvent(new Event('oykimligi'));await Promise.all(Object.keys(dinleyen).map(yenile))},
 benim:async t=>{const id=await DEPO.kimlik();return(await oku(t)).find(d=>d.id===id)?.veri},
 yaz:async(t,v)=>{await cagir('yaz',{p_tur:t,p_veri:v});await yenile(t)},
 sil:async t=>{await cagir('sil',{p_tur:t});await yenile(t)},
 izle:(t,f,h)=>{(dinleyen[t]??=[]).push([f,h]);yenile(t)}};
}
