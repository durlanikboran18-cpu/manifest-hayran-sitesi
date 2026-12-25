// "Kim söylüyor?": şarkının bir bölümü resmî ses kaydından çalınır, oyuncu söyleyen üyeleri işaretler.
// Şarkı sözü telifli olduğu için yazılmaz; ses YouTube'daki resmî kanaldan gömülür (y: video, z: bölümlerin saniyeleri).
window.SOZ=({$,t,adet,kizlar,sakla,kar,paylas,bitince})=>{
const P=window.ICERIK.parca,HARF='SHLMZE',BOL={G:'Giriş',B:'Bölüm',O:'Ön nakarat',N:'Nakarat',A:'Arka nakarat',K:'Köprü',C:'Çıkış'};
const RENK=window.ICERIK.neon;
// "G:HL" -> {ad, kim:[1,2], hep, sor}. Aynı türden birden çok bölüm varsa numara alır
const coz=p=>{const l=p.b.split(' ').map(x=>x.split(':')),z=p.z.split(' '),say={};return l.map(([k,s],i)=>{say[k]=(say[k]||0)+1;const kim=[...HARF].flatMap((h,i)=>s.includes(h)?[i]:[]),hep=s.includes('*');return{k,no:l.filter(x=>x[0]===k).length>1?say[k]:0,kim:hep&&!kim.length?[0,1,2,3,4,5]:kim,hep,z:z[i]==='-'?null:z[i].split('-'),sor:kim.length>0&&s!=='*'&&s[0]!=='?'&&z[i]!=='-'}})};
const bolAd=b=>b.no?t('{0}. {1}',b.no,t(BOL[b.k]).toLocaleLowerCase(document.documentElement.lang)):t(BOL[b.k]);
const sarkilar=P.map(p=>({...p,l:coz(p)}));
const rekor=()=>{try{return JSON.parse(sakla('soz-rekor'))||{}}catch{return{}}};
const boya=k=>k.length?`linear-gradient(90deg,${k.map((i,n)=>`${RENK[i]} ${n*100/k.length}% ${(n+1)*100/k.length}%`).join(',')})`:'none';
let o=null;
const basla=i=>{const adim=i<0?kar(sarkilar.flatMap((p,s)=>p.l.flatMap((b,n)=>b.sor?[[s,n]]:[]))).slice(0,10):sarkilar[i].l.flatMap((b,n)=>b.sor?[[i,n]]:[]);o={i,adim,n:0,sec:new Set,sonuc:[]};ciz(true)};
const serit=(p,l,simdi)=>`<div class="sz-serit" aria-hidden="true">${p.l.map((b,n)=>{const j=l.findIndex(a=>a[1]===n),acik=b.sor?j>=0&&j<o.sonuc.length:true;return`<i class="${n===simdi?'s':''}" style="${acik&&b.kim.length&&(b.sor||b.hep)?'background:'+boya(b.kim):''}"></i>`}).join('')}</div>`;
const ciz=(odak,k=$('sozalan'))=>{
 if(!o){const r=rekor();
  k.innerHTML=`<button type="button" class="sz-karisik" data-i="-1"><b>${t('Rastgele 10 bölüm')}</b><span>${t('Bas, bütün şarkılardan rastgele bir bölüm çalsın. Kim söylüyor, bil.')}</span></button><h2 class="sz-b">${t('Ya da bir şarkı seç')}</h2><div class="sz-liste">${sarkilar.map((p,i)=>{const n=p.l.filter(b=>b.sor).length;return`<button type="button" data-i="${i}"><b>${p.ad}</b><span class="sz-serit" aria-hidden="true">${p.l.map(b=>`<i></i>`).join('')}</span><span>${r[p.ad]!==undefined?t('En iyi: {0} / {1}',r[p.ad],n):adet(n,'bölüm')}</span></button>`}).join('')}</div><p class="not">${t('Ses, grubun YouTube’daki resmî kayıtlarından çalınır. Kimin söylediği hayranların etiketlerinden derlendi ve renk kodlu videolarla karşılaştırıldı. Yanlış gördüğünü öneri sayfasından yaz.')}</p>`;
 }else if(o.n>=o.adim.length){
  const d=o.sonuc.filter(Boolean).length,n=o.adim.length,ad=o.i<0?t('Karışık'):sarkilar[o.i].ad;
  if(o.i>=0){const r=rekor();if(!(r[ad]>=d)){r[ad]=d;sakla('soz-rekor',JSON.stringify(r))}}
  sakla('soz-bitti',1);bitince();
  k.innerHTML=`<div class="soru"><h2 tabindex="-1">${t('{0}: sonucun',ad)}</h2><div class="puan">${d}/${n}</div>${o.i>=0?serit(sarkilar[o.i],o.adim,-1)+renkler():''}<p style="margin-top:18px">${t(d===n?'Her sesi tanıdın, kulağın çok iyi.':d>=n/2?'Güzel. Şarkıyı bir kez daha dinle, hepsini bilirsin.':'Renk kodlu videoyu izleyip tekrar dene.')}</p><div class="sonuc" style="justify-content:flex-start"><button type="button" class="dugme" data-i="${o.i}">${t('Yeniden oyna')}</button><button type="button" class="dugme ikinci" data-don>${t('Şarkılara dön')}</button><button type="button" class="dugme ikinci" data-kart>${t('Paylaşım kartı yap')}</button>${dinle(sarkilar[o.i])}</div></div>`;
 }else{
  const[s,n]=o.adim[o.n],p=sarkilar[s],b=p.l[n],bitti=o.sonuc.length>o.n;
  k.innerHTML=`<div class="soru"><div class="ust"><button type="button" class="dugme ikinci kucuk" data-don>${t('Şarkılara dön')}</button><span>${o.n+1} / ${o.adim.length}</span></div>${serit(p,o.i<0?[]:o.adim,n)}<p class="sz-sarki">${p.ad}</p><h2 tabindex="-1">${t('{0}: kim söylüyor?',bolAd(b))}</h2><p>${b.hep?t('Hepsiyle birlikte ayrıca {0} öne çıkıyor. Onları seç.',adet(b.kim.length,'üye')):b.kim.length>1?t('{0} seç.',adet(b.kim.length,'üye')):t('Tek kişi söylüyor.')}</p>
  <div class="sz-cal"><button type="button" class="sz-dinle" data-cal="${p.y}|${b.z}"><span class="sz-dalga" aria-hidden="true">${RENK.map((c,i)=>`<i style="--c:${c};--i:${i}"></i>`).join('')}</span><b>${t('Bu bölümü dinle')}</b></button></div>
  <div class="sz-kizlar">${kizlar.map((z,i)=>{const v=o.sec.has(i),d=b.kim.includes(i);return`<button type="button" data-k="${i}" style="--c:${RENK[i]}" aria-pressed="${v}" ${bitti?'disabled':''} class="${bitti?d?'dogru':v?'yanlis':'solgun':''}"><img src="photos/${z.id}.webp" alt=""><span>${z.ad.split(' ')[0]}</span></button>`}).join('')}</div>
  <div class="sonuc" role="status">${bitti?`<p><b>${t(o.sonuc[o.n]?'Doğru!':'Yanlış.')}</b> ${t('Bu bölüm: {0}.',b.kim.map(i=>kizlar[i].ad.split(' ')[0]).join(', '))}</p>${dinle(p)}<button type="button" class="dugme" data-ileri>${t(o.n+1<o.adim.length?'Sonraki bölüm':'Sonucu gör')}</button>`:`<p></p><button type="button" class="dugme" data-bak ${o.sec.size===b.kim.length?'':'disabled'}>${t('Cevabı kontrol et')}</button>`}</div></div>`;
 }
 if(odak){k.querySelector('h2').focus({preventScroll:true});if(o)k.scrollIntoView({block:'start',behavior:'instant'})}
 // Rastgele turda yeni bölüm kendiliğinden çalar
 if(odak&&o?.i<0&&o.n<o.adim.length)calOynat(k.querySelector('.sz-dinle'));
};
const dinle=p=>p?.v?`<a class="dugme ikinci" href="https://www.youtube.com/watch?v=${p.v}" target="_blank" rel="noopener">${t('Renk kodlu videoda dinle')}</a>`:'';
const renkler=()=>`<ul class="sz-renk">${kizlar.map((z,i)=>`<li style="--c:${RENK[i]}">${z.ad.split(' ')[0]}</li>`).join('')}</ul>`;
const calOynat=b=>{const[y,z]=b.dataset.cal.split('|'),[bas,son]=z.split(','),k=b.parentElement,f=document.createElement('iframe');
 f.src=`https://www.youtube-nocookie.com/embed/${y}?start=${bas}&end=${son}&autoplay=1&playsinline=1&rel=0`;f.allow='autoplay; encrypted-media';f.title=t('Bu bölümü dinle');
 const s=k.querySelector('button')||b;s.querySelector('b').textContent=t('Baştan dinle');s.classList.add('kucuk');k.querySelector('iframe')?.remove();k.prepend(f)};
$('sozalan').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;const v=b.dataset;
 if('i'in v)basla(+v.i);
 else if('cal'in v)calOynat(b);
 else if('don'in v){o=null;ciz();scrollTo({top:0,behavior:'instant'})}
 else if('kart'in v)paylas({ust:t('Kim söylüyor?'),buyuk:`${o.sonuc.filter(Boolean).length}/${o.adim.length}`,alt:t('Sen kaç yaparsın?'),ad:'manifest-kim-soyluyor'});
 else if('k'in v){const i=+v.k,[s,n]=o.adim[o.n],c=sarkilar[s].l[n].kim.length;if(o.sec.has(i))o.sec.delete(i);else{if(c===1)o.sec.clear();if(o.sec.size<c)o.sec.add(i)}
  $('sozalan').querySelectorAll('[data-k]').forEach(x=>x.setAttribute('aria-pressed',o.sec.has(+x.dataset.k)));$('sozalan').querySelector('[data-bak]').disabled=o.sec.size!==c}
 else if('bak'in v){const[s,n]=o.adim[o.n],c=sarkilar[s].l[n].kim;o.sonuc.push(c.length===o.sec.size&&c.every(i=>o.sec.has(i)));
  // Çalan ses kesilmesin diye oynatıcı yerinde kalır, geri kalanı yenilenir
  const cal=$('sozalan').querySelector('.sz-cal'),q=cal.parentElement,k=$('sozalan'),y=document.createElement('div');ciz(false,y);
  const yc=y.querySelector('.sz-cal'),ls=[...yc.parentElement.children],yer=ls.indexOf(yc);[...q.children].forEach(e=>e!==cal&&e.remove());cal.before(...ls.slice(0,yer));cal.after(...ls.slice(yer+1));k.querySelector('[data-ileri]').focus({preventScroll:true})}
 else if('ileri'in v){o.n++;o.sec=new Set;ciz(true)}
};
// Üye sayfasında: üyenin sesinin şarkılardaki yeri
const harita=n=>`<ul class="sz-harita" style="--c:${RENK[n]}">${sarkilar.filter(p=>p.l.some(b=>b.kim.includes(n)&&!b.hep)).map(p=>`<li><b>${p.ad}</b><span class="sz-serit" role="img" aria-label="${p.l.filter(b=>b.kim.includes(n)&&!b.hep).map(bolAd).join(', ')}">${p.l.map(b=>`<i class="${b.kim.includes(n)&&!b.hep?'v':b.hep?'h':''}"></i>`).join('')}</span></li>`).join('')}</ul>`;
return{ciz,harita};
};
