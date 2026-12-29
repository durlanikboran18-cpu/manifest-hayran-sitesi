// Yönetim sayfası
{
// Sayfa başka bir sitenin içine gömülüp düğmelerine gizlice bastırılamasın
if(top!==self){document.documentElement.replaceChildren();throw Error('gömülemez')}
// Bu sayfanın adresi gizli değildir, koruyan şey şifredir: şifre her istekte veritabanında denetlenir, yanlışsa hiçbir kayıt dönmez.
const ADRES='https://tjckidaimyixqbfrched.supabase.co',ANAHTAR='sb_publishable_7L56zLyjEjV5cRvE_y_WTw_BCC7o41d';
const $=i=>document.getElementById(i);
// Şifre tarayıcıya kaydedilmez, yalnız sayfa açıkken bellekte durur. Sayfa yenilenince yeniden sorulur
let sifre='';try{sessionStorage.removeItem('yonetim')}catch{}
const cagir=async(ad,v)=>{const r=await fetch(`${ADRES}/rest/v1/rpc/manifest_${ad}`,{method:'POST',headers:{apikey:ANAHTAR,'Content-Type':'application/json'},body:JSON.stringify({p_sifre:sifre,...v})});if(!r.ok){const m=await r.text();throw Error(r.status===403||m.includes('sifre yanlis')?'Şifre yanlış.':r.status===429?'Çok fazla yanlış deneme oldu. 15 dakika sonra tekrar dene.':'Bağlantı kurulamadı, biraz sonra tekrar dene.')}return r.json()};
const tarih=x=>new Date(x).toLocaleString('tr-TR',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
const kart=(yazi,alt,isler)=>{
 const li=document.createElement('li'),p=document.createElement('p'),s=document.createElement('small'),d=document.createElement('div');p.textContent=yazi;s.textContent=alt;
 for(const[ad,is,v,ana,yol='yonet']of isler){const b=document.createElement('button');b.type='button';b.textContent=ad;if(ana)b.className='ana';let emin=is!=='sil'&&is!=='kapat';
  b.onclick=async()=>{if(!emin){emin=true;b.textContent=is==='kapat'?'Hesabı kapatmak için tekrar tıkla':'Silmek için tekrar tıkla';return}
   [...d.children].forEach(x=>{x.disabled=true});
   try{const oldu=await cagir(yol,{p_is:is,...v});await yukle(oldu?'':'Bu kayıt sen bakarken değişmiş, son hali aşağıda.')}catch(e){$('durum').textContent=e.message;[...d.children].forEach(x=>{x.disabled=false})}};
  d.append(b)}
 li.append(p,s,d);return li};
const koy=(id,l,bos)=>{if(l.length)$(id).replaceChildren(...l);else{const p=document.createElement('li');p.textContent=bos;$(id).replaceChildren(p)}};
// ---- Klip geceleri ----
let klipId=null;
const klipForm=k=>{
 klipId=k?.id??null;$('kg-ad').value=k?.ad||'';$('kg-link').value=k?.video?`https://youtu.be/${k.video}`:'';$('kg-sure').value=k?`${k.sure/60|0}:${String(k.sure%60).padStart(2,'0')}`:'';
 $('kg-bas').value=k?new Date(Date.parse(k.bas)-new Date(k.bas).getTimezoneOffset()*6e4).toISOString().slice(0,16):'';
 $('kg-kaydet').textContent=k?'Değişikliği kaydet':'Geceyi ekle';$('kg-vazgec').hidden=!k;if(k)$('kg-ad').focus()};
const klipCiz=async v=>{
 v??=await cagir('yonet_klip',{p_is:'liste'});
 koy('klipler',v.map(k=>{
  const li=kart(k.ad,`${tarih(k.bas)}, ${k.video?`youtu.be/${k.video}`:'klip bağlantısı henüz yok'}${Date.parse(k.bas)<Date.now()?`, ${k.izledi} kişi izledi`:''}`,[['Sil','sil',{p_id:k.id},0,'yonet_klip']]),b=document.createElement('button');
  b.type='button';b.textContent='Değiştir';b.onclick=()=>klipForm(k);li.querySelector('div').prepend(b);return li}),'Klip gecesi yok.')};
$('kg-vazgec').onclick=()=>klipForm();
$('klip').onsubmit=async e=>{
 e.preventDefault();const l=$('kg-link').value.trim(),video=l?/(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live)\/)([\w-]{11})(?![\w-])/.exec(l)?.[1]:'';
 if(video===undefined){$('durum').textContent='YouTube bağlantısı anlaşılamadı. Klibi aç, adresini kopyalayıp yapıştır.';return}
 const[d,s]=$('kg-sure').value.split(':').map(Number);if(d*60+s<10||d*60+s>3600){$('durum').textContent='Süre 10 saniye ile 60 dakika arasında olmalı.';return}
 $('kg-kaydet').disabled=true;
 try{await klipCiz(await cagir('yonet_klip',{p_is:klipId===null?'ekle':'degistir',p_id:klipId,p_ad:$('kg-ad').value.trim(),p_video:video,p_bas:new Date($('kg-bas').value).toISOString(),p_sure:d*60+s}));$('durum').textContent='Klip gecesi kaydedildi.';klipForm()}catch(x){$('durum').textContent=x.message}
 $('kg-kaydet').disabled=false};
const yukle=async mesaj=>{
 const l=await cagir('yonet_liste',{}),v=k=>({p_tur:k.tur,p_id:k.id,p_zaman:k.zaman}),duvar=l.filter(k=>k.tur==='duvar'),bek=duvar.filter(k=>!k.onay);
 $('giris').hidden=true;$('ic').hidden=false;$('durum').textContent=mesaj||'';
 $('b-bekleyen').textContent=bek.length?`Onay bekleyen mesajlar (${bek.length})`:'Onay bekleyen mesajlar';
 koy('bekleyen',bek.map(k=>kart(k.veri.mesaj,`${k.veri.ad}, ${tarih(k.zaman)}`,[['Onayla','onayla',v(k),1],['Sil','sil',v(k)]])),'Bekleyen mesaj yok.');
 await klipCiz().catch(()=>koy('klipler',[],'Klip geceleri henüz kurulmadı ya da okunamadı.'));
 const y=(await cagir('yonet_yazilar',{})),yk=(ad,is,x,ana)=>[ad,is,{p_id:x.id},ana,'yonet_yazi'],yz=x=>`${x.baslik}\n\n${x.metin}`,alt=x=>`${x.ad}${x.anonim?' (sitede anonim)':''}, ${x.konu}, ${tarih(x.zaman)}`,yb=y.filter(x=>!x.onay);
 $('b-yazi').textContent=yb.length?`Onay bekleyen blog yazıları (${yb.length})`:'Onay bekleyen blog yazıları';
 koy('yazi-bekleyen',yb.map(x=>kart(yz(x),alt(x),[yk('Yayımla','onayla',x,1),yk('Sil','sil',x),yk('Hesabı kapat','kapat',x)])),'Bekleyen yazı yok.');
 koy('yazi-yayin',y.filter(x=>x.onay).map(x=>kart(yz(x),alt(x),[yk('Yayından kaldır','gizle',x),yk('Sil','sil',x),yk('Hesabı kapat','kapat',x)])),'Yayında yazı yok.');
 koy('duvar',duvar.filter(k=>k.onay).map(k=>kart(k.veri.mesaj,`${k.veri.ad}, ${tarih(k.zaman)}`,[['Duvardan kaldır','gizle',v(k)],['Sil','sil',v(k)]])),'Duvarda mesaj yok.');
 koy('oneriler',l.filter(k=>k.tur==='oneriler').flatMap(k=>(k.veri.liste||[]).map(x=>({k,x}))).sort((a,b)=>b.x.t-a.x.t).map(({k,x})=>kart(x.metin,`${x.tur}, ${tarih(x.t)}`,[['Sil','sil',{...v(k),p_t:x.t}]])),'Henüz öneri yok.');
 koy('puanlar',l.filter(k=>k.tur==='puanlar').map(k=>kart(k.veri.ad||'İsimsiz',`Toplam puan: ${['sarki','uye','genel'].reduce((a,q)=>a+(k.veri[q]||0),0)}`,[['Sil','sil',v(k)]])),'Tabloda kimse yok.');
};
const cik=()=>{sifre='';$('ic').hidden=true;$('giris').hidden=false;for(const i of['yazi-bekleyen','yazi-yayin','bekleyen','duvar','oneriler','puanlar','klipler'])$(i).replaceChildren()};
$('giris').onsubmit=async e=>{e.preventDefault();sifre=$('sifre').value.trim();$('durum').textContent='Bakılıyor.';try{await yukle();$('sifre').value=''}catch(x){sifre='';$('durum').textContent=x.message}};
$('yenile').onclick=()=>yukle('Liste güncel.').catch(e=>{$('durum').textContent=e.message});
$('cik').onclick=()=>{cik();$('durum').textContent='Çıkış yapıldı.'};
}
