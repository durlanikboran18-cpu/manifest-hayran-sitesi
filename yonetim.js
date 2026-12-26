// Yönetim sayfası
{
// Sayfa başka bir sitenin içine gömülüp düğmelerine gizlice bastırılamasın
if(top!==self){document.documentElement.replaceChildren();throw Error('gömülemez')}
// Bu sayfanın adresi gizli değildir, koruyan şey şifredir: şifre her istekte veritabanında denetlenir, yanlışsa hiçbir kayıt dönmez.
const ADRES='https://tjckidaimyixqbfrched.supabase.co',ANAHTAR='sb_publishable_7L56zLyjEjV5cRvE_y_WTw_BCC7o41d';
const $=i=>document.getElementById(i);
let sifre='';try{sifre=sessionStorage.getItem('yonetim')||''}catch{}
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
const yukle=async mesaj=>{
 const l=await cagir('yonet_liste',{}),v=k=>({p_tur:k.tur,p_id:k.id,p_zaman:k.zaman}),duvar=l.filter(k=>k.tur==='duvar'),bek=duvar.filter(k=>!k.onay);
 $('giris').hidden=true;$('ic').hidden=false;$('durum').textContent=mesaj||'';
 $('b-bekleyen').textContent=bek.length?`Onay bekleyen mesajlar (${bek.length})`:'Onay bekleyen mesajlar';
 koy('bekleyen',bek.map(k=>kart(k.veri.mesaj,`${k.veri.ad}, ${tarih(k.zaman)}`,[['Onayla','onayla',v(k),1],['Sil','sil',v(k)]])),'Bekleyen mesaj yok.');
 const y=(await cagir('yonet_yazilar',{})),yk=(ad,is,x,ana)=>[ad,is,{p_id:x.id},ana,'yonet_yazi'],yz=x=>`${x.baslik}\n\n${x.metin}`,alt=x=>`${x.ad}${x.anonim?' (sitede anonim)':''}, ${x.konu}, ${tarih(x.zaman)}`,yb=y.filter(x=>!x.onay);
 $('b-yazi').textContent=yb.length?`Onay bekleyen blog yazıları (${yb.length})`:'Onay bekleyen blog yazıları';
 koy('yazi-bekleyen',yb.map(x=>kart(yz(x),alt(x),[yk('Yayımla','onayla',x,1),yk('Sil','sil',x),yk('Hesabı kapat','kapat',x)])),'Bekleyen yazı yok.');
 koy('yazi-yayin',y.filter(x=>x.onay).map(x=>kart(yz(x),alt(x),[yk('Yayından kaldır','gizle',x),yk('Sil','sil',x),yk('Hesabı kapat','kapat',x)])),'Yayında yazı yok.');
 koy('duvar',duvar.filter(k=>k.onay).map(k=>kart(k.veri.mesaj,`${k.veri.ad}, ${tarih(k.zaman)}`,[['Duvardan kaldır','gizle',v(k)],['Sil','sil',v(k)]])),'Duvarda mesaj yok.');
 koy('oneriler',l.filter(k=>k.tur==='oneriler').flatMap(k=>(k.veri.liste||[]).map(x=>({k,x}))).sort((a,b)=>b.x.t-a.x.t).map(({k,x})=>kart(x.metin,`${x.tur}, ${tarih(x.t)}`,[['Sil','sil',{...v(k),p_t:x.t}]])),'Henüz öneri yok.');
 koy('puanlar',l.filter(k=>k.tur==='puanlar').map(k=>kart(k.veri.ad||'İsimsiz',`Toplam puan: ${['sarki','uye','genel'].reduce((a,q)=>a+(k.veri[q]||0),0)}`,[['Sil','sil',v(k)]])),'Tabloda kimse yok.');
};
const cik=()=>{sifre='';try{sessionStorage.removeItem('yonetim')}catch{}$('ic').hidden=true;$('giris').hidden=false;for(const i of['yazi-bekleyen','yazi-yayin','bekleyen','duvar','oneriler','puanlar'])$(i).replaceChildren()};
$('giris').onsubmit=async e=>{e.preventDefault();sifre=$('sifre').value.trim();$('durum').textContent='Bakılıyor.';try{await yukle();try{sessionStorage.setItem('yonetim',sifre)}catch{}$('sifre').value=''}catch(x){$('durum').textContent=x.message}};
$('yenile').onclick=()=>yukle('Liste güncel.').catch(e=>{$('durum').textContent=e.message});
$('cik').onclick=()=>{cik();$('durum').textContent='Çıkış yapıldı.'};
if(sifre)yukle().catch(e=>{cik();$('durum').textContent=e.message});
}
