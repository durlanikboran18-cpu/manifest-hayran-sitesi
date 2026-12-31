// Bölüm adresiyle açılan ya da yenilenen sayfa ilk kareden kendisi görünür. Bu dosya olmasa kod inene kadar ana sayfa görünür,
// yavaş bağlantıda "ana sayfaya attı" sanılırdı. site.js çalışınca YOL.bitti() ile işi devralır.
{
const h=location.hash.slice(1),ad=h.startsWith('album-')?'galeri':h.startsWith('canli-')?'canli':h;
let stil=null;
window.YOL={bitti:()=>{stil?.remove();stil=null}};
if(/^[a-z0-9]+$/.test(ad)&&ad!=='ana'&&!(window.DEPO?.gizli||[]).includes(ad)){
 stil=document.createElement('style');
 // Üye sayfaları boş gelir, içini site.js doldurur; o ana dek yalnız zemin görünür
 const yaz=s=>{if(stil)stil.textContent=`#ana{display:none}#${s}{display:block!important;min-height:100vh}`};
 yaz('uye');document.head.append(stil);
 const goz=new MutationObserver(()=>{
  const e=document.getElementById(ad);
  if(e){goz.disconnect();if(e.matches('main'))yaz(ad);else YOL.bitti()}else if(document.querySelector('body>footer'))goz.disconnect()});
 goz.observe(document.documentElement,{childList:true,subtree:true});
}
}
