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
// Video dosyalarının bağlantılarını işlev verir. Ona şifre değil, listeyle gelen on dakikalık bilet gider
const islev=async v=>{const r=await fetch(`${ADRES}/functions/v1/video`,{method:'POST',headers:{apikey:ANAHTAR,'Content-Type':'application/json'},body:JSON.stringify(v)});if(!r.ok)throw Error(r.status);return r.json()};
const tarih=x=>new Date(x).toLocaleString('tr-TR',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
const kart=(yazi,alt,isler)=>{
 const li=document.createElement('li'),p=document.createElement('p'),s=document.createElement('small'),d=document.createElement('div');p.textContent=yazi;s.textContent=alt;
 for(const[ad,is,v,ana,yol='yonet']of isler){const b=document.createElement('button');b.type='button';b.textContent=ad;if(ana)b.className='ana';let emin=is!=='sil'&&is!=='kapat';
  b.onclick=async()=>{if(!emin){emin=true;b.textContent=is==='kapat'?'Hesabı kapatmak için tekrar tıkla':'Silmek için tekrar tıkla';return}
   [...d.children].forEach(x=>{x.disabled=true});
   try{const oldu=await cagir(yol,{p_is:is,...v});if(yol==='yonet_video')islev({is:'temizle'}).catch(()=>{});await yukle(oldu?'':'Bu kayıt sen bakarken değişmiş, son hali aşağıda.')}catch(e){$('durum').textContent=e.message;[...d.children].forEach(x=>{x.disabled=false})}};
  d.append(b)}
 li.append(p,s,d);return li};
const koy=(id,l,bos)=>{if(l.length)$(id).replaceChildren(...l);else{const p=document.createElement('li');p.textContent=bos;$(id).replaceChildren(p)}};
const yukle=async mesaj=>{
 const l=await cagir('yonet_liste',{}),v=k=>({p_tur:k.tur,p_id:k.id,p_zaman:k.zaman}),duvar=l.filter(k=>k.tur==='duvar'),bek=duvar.filter(k=>!k.onay);
 $('giris').hidden=true;$('ic').hidden=false;$('durum').textContent=mesaj||'';
 $('b-bekleyen').textContent=bek.length?`Onay bekleyen mesajlar (${bek.length})`:'Onay bekleyen mesajlar';
 koy('bekleyen',bek.map(k=>kart(k.veri.mesaj,`${k.veri.ad}, ${tarih(k.zaman)}`,[['Onayla','onayla',v(k),1],['Sil','sil',v(k)]])),'Bekleyen mesaj yok.');
 const y=(await cagir('yonet_yazilar',{})),yk=(ad,is,x,ana)=>[ad,is,{p_id:x.id},ana,'yonet_yazi'],yz=x=>`${x.baslik}\n\n${x.metin}`,alt=x=>`${x.ad}${x.anonim?' (sitede anonim)':''}, ${x.konu}, ${tarih(x.zaman)}`,yb=y.filter(x=>!x.onay);
 $('b-yazi').textContent=yb.length?`Onay bekleyen blog yazıları (${yb.length})`:'Onay bekleyen blog yazıları';
 koy('yazi-bekleyen',yb.map(x=>kart(yz(x),alt(x),[yk('Yayımla','onayla',x,1),yk('Sil','sil',x),yk('Hesabı kapat','kapat',x)])),'Bekleyen yazı yok.');
 koy('yazi-yayin',y.filter(x=>x.onay).map(x=>kart(yz(x),alt(x),[yk('Yayından kaldır','gizle',x),yk('Sil','sil',x),yk('Hesabı kapat','kapat',x)])),'Yayında yazı yok.');
 await videoYukle();
 koy('duvar',duvar.filter(k=>k.onay).map(k=>kart(k.veri.mesaj,`${k.veri.ad}, ${tarih(k.zaman)}`,[['Duvardan kaldır','gizle',v(k)],['Sil','sil',v(k)]])),'Duvarda mesaj yok.');
 koy('oneriler',l.filter(k=>k.tur==='oneriler').flatMap(k=>(k.veri.liste||[]).map(x=>({k,x}))).sort((a,b)=>b.x.t-a.x.t).map(({k,x})=>kart(x.metin,`${x.tur}, ${tarih(x.t)}`,[['Sil','sil',{...v(k),p_t:x.t}]])),'Henüz öneri yok.');
 koy('puanlar',l.filter(k=>k.tur==='puanlar').map(k=>kart(k.veri.ad||'İsimsiz',`Toplam puan: ${['sarki','uye','genel'].reduce((a,q)=>a+(k.veri[q]||0),0)}`,[['Sil','sil',v(k)]])),'Tabloda kimse yok.');
};
const videoYukle=async()=>{
 let r;try{r=await cagir('yonet_videolar',{})}catch{koy('video-bekleyen',[],'Videolar şu an alınamadı.');koy('video-yayin',[],'Videolar şu an alınamadı.');return}
 const bag=r.liste.length?await islev({is:'yonet',bilet:r.bilet}).catch(()=>({})):{},gb=b=>(b/1e9).toLocaleString('tr-TR',{maximumFractionDigits:2});
 const vk=(ad,is,x,ana)=>[ad,is,{p_id:x.id},ana,'yonet_video'],bek=r.liste.filter(x=>!x.onay);
 const vkart=(x,isler)=>{const li=kart(x.yazi||'Açıklama yok',`${x.ad}, ${new Date(x.konser).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})} konseri, ${Math.max(1,Math.round(x.boyut/1e6))} MB, ${tarih(x.zaman)}`,isler),b=bag[x.id];
  if(b?.izle){const v=document.createElement('video');v.controls=true;v.playsInline=true;v.preload='none';if(b.kapak)v.poster=b.kapak;v.src=b.izle;li.prepend(v);const a=document.createElement('a');a.href=b.izle;a.target='_blank';a.rel='noopener';a.textContent='Ayrı sekmede aç';a.style.cssText='color:inherit;font-weight:600;align-self:center;margin-left:8px';li.lastChild.append(a)}return li};
 $('b-video').textContent=bek.length?`Onay bekleyen konser videoları (${bek.length})`:'Onay bekleyen konser videoları';
 $('video-alan').textContent=`Dolu alan: ${gb(r.dolu)} / ${gb(r.sinir)} GB`;
 koy('video-bekleyen',bek.map(x=>vkart(x,[vk('Yayımla','onayla',x,1),vk('Sil','sil',x),vk('Hesabı kapat','kapat',x)])),'Bekleyen video yok.');
 koy('video-yayin',r.liste.filter(x=>x.onay).map(x=>vkart(x,[vk('Yayından kaldır','gizle',x),vk('Sil','sil',x),vk('Hesabı kapat','kapat',x)])),'Yayında video yok.')};
const cik=()=>{sifre='';$('ic').hidden=true;$('giris').hidden=false;for(const i of['video-bekleyen','video-yayin','yazi-bekleyen','yazi-yayin','bekleyen','duvar','oneriler','puanlar'])$(i).replaceChildren()};
$('giris').onsubmit=async e=>{e.preventDefault();sifre=$('sifre').value.trim();$('durum').textContent='Bakılıyor.';try{await yukle();$('sifre').value=''}catch(x){sifre='';$('durum').textContent=x.message}};
$('yenile').onclick=()=>yukle('Liste güncel.').catch(e=>{$('durum').textContent=e.message});
$('cik').onclick=()=>{cik();$('durum').textContent='Çıkış yapıldı.'};
}
