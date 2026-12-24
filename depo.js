// Site kendi adresinde açılınca oylar, duvar, puanlar ve öneriler Supabase'e yazılır.
// Aşağıdaki iki değer boş bırakılırsa ortak bölümler "kullanılamıyor" der, sitenin kalanı çalışır.
// Buraya yalnız herkese açık (publishable) anahtar yazılır, gizli anahtar asla.
{
const ADRES='https://tjckidaimyixqbfrched.supabase.co',ANAHTAR='sb_publishable_7L56zLyjEjV5cRvE_y_WTw_BCC7o41d';
if(ADRES&&ANAHTAR){
 const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
 let gizli;try{gizli=localStorage.getItem('ziyaretci')}catch{}
 if(!/^[0-9a-f]{64}$/.test(gizli||'')){gizli=hex(crypto.getRandomValues(new Uint8Array(32)));try{localStorage.setItem('ziyaretci',gizli)}catch{}}
 const kimlik=crypto.subtle.digest('SHA-256',new TextEncoder().encode(gizli)).then(hex);
 const cagir=async(ad,v)=>{const r=await fetch(`${ADRES}/rest/v1/rpc/manifest_${ad}`,{method:'POST',headers:{apikey:ANAHTAR,'Content-Type':'application/json'},body:JSON.stringify({p_anahtar:gizli,...v})});if(!r.ok)throw Error(await r.text());const m=await r.text();return m?JSON.parse(m):null};
 const oku=async t=>(await cagir('oku',{p_tur:t})).map(s=>({id:s.id,exists:true,data:()=>s.veri}));
 const dinleyen={},yenile=async t=>{const l=dinleyen[t];if(!l)return;try{const docs=await oku(t);l.forEach(([f])=>f({docs}))}catch(e){l.forEach(([,h])=>h?.(e))}};
 // Başkalarının yazdıkları, sekme açıkken dakikada bir yenilenir
 setInterval(()=>{if(!document.hidden)Object.keys(dinleyen).forEach(yenile)},60000);
 const db={
  doc:yol=>{const[t,id]=yol.split('/');return{
   get:async()=>(await oku(t)).find(d=>d.id===id)||{id,exists:false,data:()=>undefined},
   set:async v=>{await cagir('yaz',{p_tur:t,p_veri:v});await yenile(t)},
   delete:async()=>{await cagir('sil',{p_tur:t});await yenile(t)}}},
  collection:t=>({limit:()=>({onSnapshot:(f,h)=>{(dinleyen[t]??=[]).push([f,h]);yenile(t)}})})};
 window.DEPO={db,user:{id:()=>kimlik,isOwner:async()=>false,canEdit:async()=>false,can:async()=>true}};
}
}
