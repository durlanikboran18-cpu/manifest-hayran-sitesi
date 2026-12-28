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
const cagir=(ad,v)=>istek(ad,{p_anahtar:gizli,...v});
const sayilan=['oylar','katilim','setlist','duello'];
// Kayıt listesi [{id,veri}] ya da sayılan türlerde {toplam,say:{seçenek:adet},benim:[...]}
const oku=t=>cagir(sayilan.includes(t)?'say':'oku',{p_tur:t});
const dinleyen={},yenile=async t=>{const l=dinleyen[t];if(!l)return;try{const v=await oku(t);l.forEach(([f])=>f(v))}catch(e){l.forEach(([,h])=>h?.(e))}};
// Başkalarının yazdıkları, sekme açıkken dakikada bir yenilenir
setInterval(()=>{if(!document.hidden)Object.keys(dinleyen).forEach(yenile)},60000);
window.DEPO={
 // false yapılırsa blog, hesap ve girişli işaretleme gizlenir
 // Şimdilik gizli sayfalar. Bir sayfayı yeniden açmak için adını listeden sil: 'galeri', 'kimsoyluyor'
 gizli:['galeri','kimsoyluyor'],
 uyelikAcik:true,
 // false yapılırsa konser defteri gizlenir (tablosu: veritabani/007-konser-defteri.sql)
 defterAcik:true,
 // false yapılırsa konser videoları gizlenir (veritabani/011-konser-videolari.sql ve veritabani/video-islevi)
 videoAcik:false,
 uye:istek,
 // Video işlevi: yükleme ve izleme bağlantılarını verir
 video:async(is,v)=>{const r=await fetch(`${ADRES}/functions/v1/video`,{method:'POST',headers:{apikey:ANAHTAR,'Content-Type':'application/json'},body:JSON.stringify({is,...v})});if(!r.ok)throw Error(r.status);return r.json()},
 cagir,
 kimlik:()=>crypto.subtle.digest('SHA-256',new TextEncoder().encode(gizli)).then(hex),
 benim:async t=>{const id=await DEPO.kimlik();return(await oku(t)).find(d=>d.id===id)?.veri},
 yaz:async(t,v)=>{await cagir('yaz',{p_tur:t,p_veri:v});await yenile(t)},
 sil:async t=>{await cagir('sil',{p_tur:t});await yenile(t)},
 izle:(t,f,h)=>{(dinleyen[t]??=[]).push([f,h]);yenile(t)}};
}
