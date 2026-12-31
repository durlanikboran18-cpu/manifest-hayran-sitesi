// Üyelik, blog ve "Ben de geliyorum". E-posta istenmez: kullanıcı adı, şifre ve doğum yılı yeter.
// Şifre tarayıcıda tutulmaz. Yetki her istekte veritabanında denetlenir, buradaki kontroller yalnız kolaylık içindir.
window.UYELIK=({$,t,yerel,dil,yaz,adet,kizlar,rozetBak,sakla,geriGit})=>{
let jeton=sakla('uye-jeton')||'',ben=null,kod='',kip='giris',yazilar=null,acik=null,gelen=null,donus='';
const HATA={cok_deneme:'Çok fazla deneme oldu. Biraz bekleyip tekrar dene.',ad_uygun_degil:'Kullanıcı adı 3-20 karakter olmalı. Harf, rakam, nokta ve alt çizgi kullanabilirsin.',sifre_zayif:'Şifre en az 10 karakter olmalı. Kullanıcı adını içermemeli, çok bilinen bir şifre olmamalı.',sifre_farkli:'İki şifre aynı değil. Göz simgesine basıp kontrol et.',yil:'Doğum yılını kontrol et.',yas:'Üye olmak için en az 14 yaşında olmalısın. Siteyi üye olmadan da gezebilirsin.',ad_ayrilmis:'Bu kullanıcı adı site için ayrılmış. Başka bir ad seç.',ad_alinmis:'Bu kullanıcı adı alınmış.',giris_yanlis:'Kullanıcı adı ya da şifre yanlış.',kurtarma_yanlis:'Kullanıcı adı ya da kurtarma kodu yanlış.',giris_gerek:'Oturumun kapanmış, tekrar gir.',ani_uygun_degil:'Bu konser deftere eklenemedi.',yazi_uygun_degil:'Başlık en az 3, yazı en az 40 karakter olmalı.',gunluk_sinir:'Bir günde en fazla üç yazı gönderebilirsin.'};
const cagir=async(ad,v)=>{const r=await window.DEPO.uye(ad,v).catch(e=>{if(/ad ayrilmis/.test(e.message))return{hata:'ad_ayrilmis'};throw e});if(r?.hata){if(r.hata==='giris_gerek')unut();throw Error(HATA[r.hata]||'Bir şey ters gitti. Biraz sonra tekrar dene.')}return r};
// Kurtarma kodu bir kez gösterilir. "Sakladım" denmeden sayfa yenilenirse kaybolmasın diye o düğmeye kadar sekmede tutulur
const kodSakla=()=>{try{kod?sessionStorage.setItem('kurtarma-goster',kod):sessionStorage.removeItem('kurtarma-goster')}catch{}};
const unut=()=>{kod='';kodSakla();for(const i of['y-baslik','y-metin'])if($(i))$(i).value='';yarim={};jeton='';kip='giris';ben=null;acik=null;sakla('uye-jeton','');ustYaz();haberVer();blogYukle();gelYukle()};
const gir=r=>{sifreYaz=false;for(const e of document.querySelectorAll('#hesapform input'))e.type==='checkbox'?e.checked=false:e.value='';yarim={};jeton=r.jeton;ben={ad:r.ad,yetiskin:r.yetiskin};kod=r.kurtarma||'';kodSakla();sakla('uye-jeton',jeton);ustYaz();haberVer();ciz();blogYukle();gelYukle();if(!kod)don()};
const don=()=>{if(!donus)return;const d=donus;donus='';if(!geriGit?.('#'+d))location.hash=d};
const ustYaz=()=>{
 $('uyelik-ad').textContent=ben?ben.ad:t('Giriş yap');$('hesapac-ad').textContent=ben?ben.ad:t('Üye ol');
 // Ana sayfadaki çağrı: üye olmayana iki düğme, üyeye selam
 const c=$('uyecagri');
 c.innerHTML=ben?`<b></b><a class="dugme ikinci" href="#hesap">${t('Hesabım')}</a><a class="dugme" href="#blog">${t('Bloga yaz')}</a>`:`<b>${t('Bloga yaz, gideceğin konseri işaretle.')}</b><a class="dugme" href="#hesap" data-kipac="yeni">${t('Üye ol')}</a><a class="dugme ikinci" href="#hesap" data-kipac="giris">${t('Giriş yap')}</a>`;
 if(ben)c.querySelector('b').textContent=t('Merhaba {0}',ben.ad)};
// Giriş, çıkış ve açılıştaki oturum denetimi bitince konser defteri haber alır
const haberVer=()=>document.dispatchEvent(new Event('uyedegisti'));
document.addEventListener('click',e=>{const a=e.target.closest('[data-kipac]');if(a&&!ben){kip=a.dataset.kipac;ciz()}});
const neden=x=>Object.values(HATA).includes(x.message)?x.message:'Bağlantı kurulamadı. Biraz sonra tekrar dene.',hata=(e,x)=>{e.textContent=t(neden(x))};
// Şifre alanları: göz düğmesi yazılanı gösterir, düğme etiketin dışında durur
const GOZ='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.600-7 10-7 10 7 10 7-3.600 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path class="cizgi" d="M4 4l16 16"/></svg>';
const sifreAlan=(id,ad,oto,not)=>`<div class="sifrealan"><label for="${id}">${t(ad)}</label><div><input id="${id}" type="password" maxlength="72" autocomplete="${oto}" autocapitalize="none" spellcheck="false" required><button type="button" data-goz="${id}" aria-pressed="false" aria-label="${t('Şifreyi göster')}">${GOZ}</button></div>${not?`<small>${t(not)}</small>`:''}</div>`;
const alan=(id,ad,ek,not)=>`<label for="${id}">${t(ad)}<input id="${id}" ${ek} required>${not?`<small>${t(not)}</small>`:''}</label>`;
// Okudum kutusu işaretli gelmez. Metnin bağlantısı etiketin dışında durur, basınca kutu değişmez
const onay=(id,yazi,hedef,ad)=>`<div class="onaykutu"><label for="${id}"><input type="checkbox" id="${id}" required><span>${t(yazi)}</span></label><a href="#${hedef}">${t(ad)}</a></div>`;

// Yarım kalan form: yeniden çizilince (sekme, dil, metni okuyup dönme) yazılanlar yerinde kalır.
// Sayfa yenilenince de gelsin diye sekme kapanana kadar sessionStorage'da durur; şifreler ve kurtarma kodu oraya hiç yazılmaz
const YARIM=['h-ad','h-sifre','h-sifre2','h-yil','h-kod','h-okudum','h-kosul','y-baslik','y-konu','y-metin'];
const GIZLI=['h-sifre','h-sifre2','h-kod'];
let yarim={},sifreYaz=false;
try{const v=JSON.parse(sessionStorage.getItem('yarim-form'));if(v?.f){for(const i of[...YARIM,'kim'])if(!GIZLI.includes(i)&&['string','boolean'].includes(typeof v.f[i]))yarim[i]=v.f[i];if(['giris','yeni','kurtar'].includes(v.kip))kip=v.kip;donus=/^[a-z]+$/.test(v.donus||'')?v.donus:'';sifreYaz=!!v.sifre}}catch{}
const formSakla=()=>{topla();const f={};for(const i in yarim)if(!GIZLI.includes(i)&&yarim[i])f[i]=yarim[i];
 try{ben||kip!=='giris'||Object.keys(f).length?sessionStorage.setItem('yarim-form',JSON.stringify({f,kip,donus,sifre:!ben&&GIZLI.some(i=>yarim[i])})):sessionStorage.removeItem('yarim-form')}catch{}};
addEventListener('pagehide',formSakla);document.addEventListener('visibilitychange',()=>{if(document.hidden)formSakla()});
const topla=()=>{for(const i of YARIM){const e=$(i);if(e)yarim[i]=e.type==='checkbox'?e.checked:e.value}const k=document.querySelector('[name=y-kim]:checked');if(k)yarim.kim=k.value};
const yerine=k=>{for(const i of YARIM){const e=k.querySelector('#'+i);if(e&&yarim[i]){if(e.type==='checkbox')e.checked=true;else e.value=yarim[i]}}const r=yarim.kim&&k.querySelector(`[name=y-kim][value="${yarim.kim}"]`);if(r)r.checked=true};

// Hesap sayfası
const ciz=()=>{
 const k=$('hesapalan');topla();
 if(kod){k.innerHTML=`<div class="form dar"><h2>${t('Kurtarma kodunu sakla')}</h2><p>${t('Şifreni unutursan hesabına yalnız bu kodla dönebilirsin. Ekran görüntüsünü al ya da bir yere yaz. Bir daha gösterilmez.')}</p><output class="kodkutu">${kod.match(/.{1,5}/g).join('-')}</output><button type="button" class="dugme" data-kod>${t('Sakladım, devam et')}</button></div>`;k.scrollIntoView({block:'center',behavior:'instant'});return}
 if(ben){k.innerHTML=`<div class="form dar"><h2></h2><p>${t(ben.yetiskin?'Hesabın 18 yaş üstü olarak kayıtlı.':'Hesabın 18 yaş altı olarak kayıtlı. Yazı yazabilir ve konser işaretleyebilirsin.')}</p><div class="islem"><a href="#blog">${t('Bloga git')}</a><a href="#biletler">${t('Konserlere git')}</a>${DEPO.defterAcik?`<a href="#anilar">${t('Konser defterim')}</a>`:''}<button type="button" data-cik>${t('Çıkış yap')}</button></div><details class="silme"><summary>${t('Hesabımı sil')}</summary><form id="silform"><p>${t(DEPO.defterAcik?'Hesabın, yazıların, konser işaretlerin ve konser defterin hemen ve kalıcı olarak silinir.':'Hesabın, yazıların ve konser işaretlerin hemen ve kalıcı olarak silinir.')}${DEPO.kartlarHesapta?' '+t('Kart koleksiyonun da silinir.'):''}${DEPO.hesapKaydi?' '+t('Rozetlerin, rekorların ve oyların da silinir.'):''}${window.LIGAD?' '+t('Lig puanların ve şampiyon kartların da silinir.'):''}</p>${sifreAlan('h-sil','Şifren','current-password')}<button class="dugme">${t('Kalıcı olarak sil')}</button></form></details><p class="durum" role="status" id="h-durum"></p></div>`;
  k.querySelector('h2').textContent=t('Merhaba {0}',ben.ad);
  {const c=window.LIGAD?.sinif(ben.ad);if(c){const s=e_('p','','lg-plaka');s.innerHTML=window.LIGAD.adYaz(ben.ad,c);k.querySelector('h2').after(s)}}
  $('silform').onsubmit=e=>gonder(e,async()=>{await cagir('uye_sil',{p_jeton:jeton,p_sifre:$('h-sil').value});document.dispatchEvent(new Event('uyesilindi'));unut();ciz()});return}
 const y=new Date().getFullYear();
 k.innerHTML=`<div class="dar"><div class="sekme" role="group" aria-label="${t('Üyelik')}"><button type="button" data-kip="giris" aria-pressed="${kip==='giris'}">${t('Giriş yap')}</button><button type="button" data-kip="yeni" aria-pressed="${kip==='yeni'}">${t('Üye ol')}</button></div>
 <form class="form" id="hesapform">${alan('h-ad','Kullanıcı adı','maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false"',kip==='yeni'?'Blogda ve katılırsan ligde bu ad görünür. Gerçek adını kullanma.':'')}
 ${kip==='kurtar'?alan('h-kod','Kurtarma kodu','maxlength="30" autocomplete="off" autocapitalize="none" spellcheck="false"'):''}
 ${sifreAlan('h-sifre',kip==='kurtar'?'Yeni şifre':'Şifre',(kip==='giris'?'current':'new')+'-password',kip==='giris'?'':'En az 10 karakter. Başka sitede kullanmadığın bir şifre seç.')}
 ${kip==='giris'?'':sifreAlan('h-sifre2','Şifre tekrar','new-password')}
 ${kip==='yeni'?alan('h-yil','Doğum yılın',`type="number" inputmode="numeric" min="1920" max="${y}"`,'Yalnız yaş sınırı için tutulur, kimse görmez.'):''}
 ${kip==='yeni'?`<div class="onbilgi"><b>${t('Kısa ön bilgi')}</b><p>${t('Kullanıcı adını, doğum yılını ve şifrenin geri çevrilemeyen özetini tutarız. Hesabını açmak ve yaş sınırını uygulamak için gerekir. Bilgiler Almanya’daki bir sunucuda durur. Hesabını silince hemen silinir.')}</p><p>${t('18 yaşından küçüksen üye olmadan önce velinle konuş.')}</p></div>${onay('h-okudum','Aydınlatma metnini okudum.','gizlilik','Aydınlatma metni')}${onay('h-kosul','Kullanım koşullarını kabul ediyorum.','kosullar','Kullanım koşulları')}`:''}
 <button class="dugme">${t({giris:'Giriş yap',yeni:'Üye ol',kurtar:'Şifreyi yenile'}[kip])}</button>${kip==='giris'?`<button type="button" class="yazidugme" data-kip="kurtar">${t('Şifremi unuttum')}</button>`:''}<p class="durum" role="status" id="h-durum"></p></form></div>`;
 yerine(k);if(sifreYaz){$('h-sifre').oninput=()=>{sifreYaz=false;$('h-durum').textContent=''};$('h-durum').textContent=t('Yazdıkların duruyor. Güvenliğin için yalnız şifreni yeniden yaz.')}
 $('hesapform').onsubmit=e=>gonder(e,async()=>{
  const a=$('h-ad').value.trim(),s=$('h-sifre').value;
  if(kip!=='giris'&&s!==$('h-sifre2').value){$('h-sifre2').focus();throw Error(HATA.sifre_farkli)}
  gir(await(kip==='giris'?cagir('giris',{p_ad:a,p_sifre:s}):kip==='yeni'?cagir('uye_ol',{p_ad:a,p_sifre:s,p_yil:+$('h-yil').value}):cagir('sifre_yenile',{p_ad:a,p_kurtarma:$('h-kod').value.replace(/[^0-9a-f]/gi,''),p_sifre:s})))});
};
const gonder=async(e,f)=>{e.preventDefault();const b=e.target.querySelector('.dugme'),d=$('h-durum');b.disabled=true;d.textContent=t('Bekle.');try{await f()}catch(x){b.disabled=false;hata(d,x)}};
$('hesapalan').onclick=e=>{const b=e.target.closest('button');if(!b)return;
 if('goz'in b.dataset){const i=$(b.dataset.goz),ac=i.type==='password';i.type=ac?'text':'password';b.setAttribute('aria-pressed',ac);b.setAttribute('aria-label',t(ac?'Şifreyi gizle':'Şifreyi göster'));return}
 if('kip'in b.dataset){sifreYaz=false;kip=b.dataset.kip;ciz()}
 else if('kod'in b.dataset){kod='';kodSakla();ciz();don()}
 else if('cik'in b.dataset){const j=jeton;unut();ciz();window.DEPO.uye('cikis',{p_jeton:j}).catch(()=>{})}};
const girisIste=(d,k='giris')=>{donus=d;kip=k;location.hash='hesap';ciz();$('h-durum').textContent=t('Devam etmek için giriş yap ya da üye ol.')};

// Blog. Yazıların hepsi textContent ile basılır, kullanıcı metni hiçbir yerde HTML olmaz
const e_=(ad,s,sinif)=>{const x=document.createElement(ad);if(s)x.textContent=s;if(sinif)x.className=sinif;return x};
const gun=z=>new Date(z).toLocaleDateString(yerel[dil()],{day:'numeric',month:'long',year:'numeric'});
const blogCiz=()=>{
 topla();
 const l=$('bloglist'),f=$('blogyaz');
 f.innerHTML=ben?`<form class="form" id="yaziform"><h2>${t('Yazını yaz')}</h2><label for="y-baslik">${t('Başlık')}<input id="y-baslik" maxlength="90" minlength="3" required></label><label for="y-konu">${t('Konu')}<select id="y-konu">${['Konser anısı','Şarkı ve klip','Üyeler','Diğer'].map(k=>`<option value="${k}">${t(k)}</option>`).join('')}</select></label><label for="y-metin">${t('Yazın')}<textarea id="y-metin" maxlength="5000" minlength="40" required></textarea></label><fieldset class="kimlik"><legend>${t('Yazının üstünde ne yazsın?')}</legend><label><input type="radio" name="y-kim" value="0" checked><span>${t('Kullanıcı adım')}</span></label><label><input type="radio" name="y-kim" value="1"><span>${t('Anonim')}</span></label></fieldset><p>${t('Anonim yazıda adını ziyaretçiler görmez, yalnız site yönetimi görebilir. Yazılar onaylanınca yayına girer.')}</p><button class="dugme">${t('Onaya gönder')}</button><p class="durum" role="status" id="y-durum"></p></form>`:`<div class="form"><h2>${t('Sen de yaz')}</h2><p>${t('Yazıları herkes okuyabilir, yalnız üyeler yazabilir. Üyelik ücretsiz, e-posta istemiyoruz.')}</p><button type="button" class="dugme" data-gir>${t('Giriş yap ya da üye ol')}</button></div>`;
 const s=f.querySelector('form');if(s)yerine(f);if(s)s.onsubmit=async e=>{e.preventDefault();const b=s.querySelector('.dugme'),d=$('y-durum');b.disabled=true;d.textContent=t('Gönderiliyor.');
  try{await cagir('yazi_yaz',{p_jeton:jeton,p_baslik:$('y-baslik').value,p_metin:$('y-metin').value,p_konu:$('y-konu').value,p_anonim:s.querySelector('[name=y-kim]:checked').value==='1'});sakla('blog-yazdi',1);for(const i of['y-baslik','y-metin'])$(i).value='';await blogYukle();$('y-durum').textContent=t('Yazın onaya gönderildi. Aşağıda yalnız sen görüyorsun.');rozetBak()}
  catch(x){b.disabled=false;if($('y-durum'))hata($('y-durum'),x)}};
 listeCiz();
};
const listeCiz=()=>{
 const l=$('bloglist');
 if(!yazilar){l.replaceChildren(e_('p',t(yazilar===null?'Yazılar yükleniyor.':'Yazılar şu an açılamıyor. Biraz sonra tekrar dene.')));return}
 if(!yazilar.length){l.replaceChildren(e_('p',t('Henüz yazı yok. İlk yazıyı sen yazabilirsin.')));return}
 l.replaceChildren(...yazilar.map(y=>{
  const a=e_('article','',acik===y.id?'acik':''),b=e_('h3'),u=e_('p','','kunye'),m=e_('p',acik===y.id||y.metin.length<=220?y.metin:y.metin.slice(0,200).trimEnd()+'…','govde'),d=e_('div','','islem');
  b.textContent=y.baslik;{const c=y.ad&&window.LIGAD?.sinif(y.ad);if(c){const s=e_('span');s.innerHTML=window.LIGAD.adYaz(y.ad,c);u.append(t(y.konu)+' · ',s,' · '+gun(y.zaman))}else u.textContent=[t(y.konu),y.ad||t('Anonim'),gun(y.zaman)].join(' · ')}
  if(!y.onay)a.append(e_('span',t('Onay bekliyor'),'bekler'));
  a.append(b,u,m);
  if(y.metin.length>220){const o=e_('button',t(acik===y.id?'Kapat':'Devamını oku'));o.type='button';o.onclick=()=>{acik=acik===y.id?null:y.id;listeCiz()};d.append(o)}
  if(y.benim){const s=e_('button',t('Sil'));s.type='button';let emin=false;s.onclick=async()=>{if(!emin){emin=true;s.textContent=t('Silmek için tekrar tıkla');return}s.disabled=true;try{await window.DEPO.uye('yazi_sil',{p_jeton:jeton,p_id:y.id});blogYukle()}catch{s.disabled=false}};d.append(s)}
  if(d.children.length)a.append(d);return a}));
};
const blogYukle=async()=>{try{yazilar=await cagir('yazilar',{p_jeton:jeton||null})}catch{yazilar=yazilar||undefined}blogCiz()};
$('blogyaz').addEventListener('click',e=>{if(e.target.closest('[data-gir]'))girisIste('blog')});

// Ben de geliyorum
const gelCiz=()=>{for(const b of document.querySelectorAll('[data-gel]')){const g=b.dataset.gel,v=!!gelen?.benim.includes(g),n=gelen?.say[g]||0;b.setAttribute('aria-pressed',v);b.disabled=!gelen;b.querySelector('span').textContent=t(v?'Geliyorum':'Ben de geliyorum');document.querySelector(`[data-gelen="${g}"]`).textContent=n?adet(n,'hayran geliyor'):''}
 if(gelen?.benim.length){sakla('katil',1);rozetBak()}};
const gelYukle=async()=>{try{gelen=await cagir('gelenler',{p_jeton:jeton||null})}catch{}gelCiz()};
$('bilet').addEventListener('click',async e=>{const b=e.target.closest('[data-gel]');if(!b||!gelen)return;if(!ben){girisIste('biletler');return}
 const g=b.dataset.gel,v=!gelen.benim.includes(g);b.disabled=true;$('gdurum').textContent='';try{await cagir('gel',{p_jeton:jeton,p_konser:g,p_var:v});await gelYukle()}catch(x){hata($('gdurum'),x);gelCiz()}});

(async()=>{if(jeton)try{ben=await window.DEPO.uye('ben',{p_jeton:jeton});if(!ben){jeton='';sakla('uye-jeton','')}else try{kod=sessionStorage.getItem('kurtarma-goster')||''}catch{}}catch{}if(!jeton)kodSakla();ustYaz();haberVer();ciz();blogYukle();gelYukle()})();
// Şampiyonun adı çerçeveye girer ya da çıkar. Doldurulan form bozulmasın diye hesap sayfası yalnız girişliyken yenilenir
document.addEventListener('ligdegisti',()=>{if(ben&&!kod&&!document.activeElement?.closest?.('#hesapalan'))ciz();if(yazilar)listeCiz()});
return{ciz:()=>{ustYaz();ciz();blogCiz();gelCiz()},uye:()=>ben,cagir:(ad,v)=>cagir(ad,{p_jeton:jeton,...v}),girisIste,neden};
};
