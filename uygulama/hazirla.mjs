// Sitenin dosyalarını uygulamanın içine (www/) kopyalar ve yalnız uygulamada olan parçaları ekler.
// Site değişince bir şey yazmak gerekmez: `npm run esitle` yeniden çalıştırılır.
// `--deneme`: ekran görüntüsü ve kendi kendine denetim betiğini de ekler; mağaza sürümünde kullanılmaz.
import{readFileSync,writeFileSync,readdirSync,rmSync,mkdirSync,cpSync}from'node:fs';
import{dirname,join}from'node:path';
import{fileURLToPath}from'node:url';
const BURA=dirname(fileURLToPath(import.meta.url)),SITE=join(BURA,'..'),WWW=join(BURA,'www'),deneme=process.argv.includes('--deneme');
const ADRES='https://durlanikboran18-cpu.github.io/manifest-hayran-sitesi/';

rmSync(WWW,{recursive:true,force:true});mkdirSync(WWW);
// Uygulamada işi olmayanlar: yönetim, bilet demosu, internetsiz açılış betikleri, video ara sayfası
const haric=/^(yonetim|demo-bilet|jsqr|site-sw|isik-sw|video)/;
for(const d of readdirSync(SITE))if(/\.(js|css)$/.test(d)&&!haric.test(d))cpSync(join(SITE,d),join(WWW,d));
for(const k of['fonts','photos','simge','takvim'])cpSync(join(SITE,k),join(WWW,k),{recursive:true});
// Yatay açılışın yalnız hafif sürümü alınır, uygulama 11 MB küçülür. acilis.js bulamadığı sürümü kendisi atlar.
cpSync(join(SITE,'acilis'),join(WWW,'acilis'),{recursive:true,filter:y=>!/yatay-(av1|hevc)\.mp4$/.test(y)});
for(const d of['uygulama.js','uygulama.css','uygulama-dil.js',...deneme?['deneme.js']:[]])cpSync(join(BURA,'ek',d),join(WWW,d));
cpSync(join(BURA,'node_modules/@capacitor/core/dist/capacitor.js'),join(WWW,'capacitor.js'));

// Aranan yer sitede değiştiyse sessizce geçmek yerine durur
const degistir=(h,ara,koy)=>{if(h.split(ara).length!==2)throw Error('index.html ya da isik.html içinde tam bir kez bulunmalıydı: '+ara);return h.replace(ara,()=>koy)};

// Konserler hatırlatmalar için siteden okunur
const js=readFileSync(join(SITE,'site.js'),'utf8'),m=/^const konser=(\[[\s\S]*?\n?.*\}\]);$/m.exec(js);
if(!m)throw Error('site.js içinde konser listesi bulunamadı');
const konser=Function('return '+m[1])().map(({gun,sehir,salon,saat})=>({gun,sehir,salon,saat}));
// Haber bildirimlerini telefon kendi sorar; sorulacak yer sitenin veritabanı bağlantısıyla aynıdır
const depo=readFileSync(join(SITE,'depo.js'),'utf8'),vt=/ADRES='(https:[^']+)',ANAHTAR='([^']+)'/.exec(depo);
if(!vt)throw Error('depo.js içinde veritabanı adresi bulunamadı');
writeFileSync(join(WWW,'uygulama-veri.js'),`window.UYGULAMA_VERI=${JSON.stringify({adres:ADRES,konser,...deneme?{dal:process.env.GITHUB_REF_NAME||'mobil-uygulama'}:{},haber:{adres:vt[1]+'/rest/v1/rpc/manifest_bildirim_son',anahtar:vt[2]}})};\n`);
// Denemede "Haber ver" sayfası, veritabanı hazır olmasa da açılır
if(deneme&&/bildirimAnahtari:''/.test(depo))writeFileSync(join(WWW,'depo.js'),depo.replace("bildirimAnahtari:''","bildirimAnahtari:'deneme'"));

const BAS='<script src="capacitor.js"></script>\n<script src="uygulama-veri.js"></script>\n<script src="uygulama.js"></script>\n<link rel="stylesheet" href="uygulama.css">\n';
const ZIL='<svg width="22" height="22" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19c2-2 2-4 2-8a6 6 0 0 1 12 0c0 4 0 6 2 8zM10.500 22.500h5"/></svg>';
const KAPAT='<svg width="20" height="20" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M4 4l12 12M16 4 4 16"/></svg>';
const anahtar=(id,ad,alt)=>`<label class="uy-satir"><span><b>${ad}</b><small>${alt}</small></span><input type="checkbox" role="switch" data-uy="${id}"></label>`;
const PENCERE=`<dialog id="uy" aria-label="Hatırlatmalar"><button type="button" class="kapat" id="uy-kapat" aria-label="Kapat">${KAPAT}</button><h2>Hatırlatmalar</h2>
<p>Bildirimleri telefonun kurar. Seçimlerin sunucuya gitmez.</p>
<fieldset><legend>Hangi konserlere gidiyorsun?</legend><p>Konserden bir gün önce ve konser sabahı haber veririz.</p><div class="uy-sehir" id="uy-sehir"></div></fieldset>
${anahtar('hafta','Haftanın şarkısı','Pazartesi öğlen yeni oylama başlayınca')}${anahtar('kart','Günlük kart','Her akşam, o günün kartını açman için')}
<p class="durum" id="uy-durum" role="status"></p>
<div id="uy-gizli" hidden><h3>Gizlediğin kişiler</h3><p>Yazdıkları sana görünmüyor.</p><button type="button" class="dugme ikinci kucuk" id="uy-goster">Hepsini yeniden göster</button></div></dialog>`;

let h=readFileSync(join(SITE,'index.html'),'utf8');
h=degistir(h,'frame-src https://www.youtube-nocookie.com',`frame-src https://www.youtube-nocookie.com ${new URL(ADRES).origin}`);
h=degistir(h,'<link rel="manifest" href="site.webmanifest">\n','');
h=degistir(h,'<script src="akici.js"></script>\n',BAS+'<script src="akici.js"></script>\n');
h=degistir(h,'<script src="isik-dil.js"></script>\n','<script src="isik-dil.js"></script>\n<script src="uygulama-dil.js"></script>\n');
h=degistir(h,'<ul class="izgara">',`<button type="button" class="uy-menu" data-uy-ac>${ZIL}<span><b>Hatırlatmalar</b><small>Konser, oylama ve günlük kart</small></span></button><ul class="izgara">`);
h=degistir(h,'<a class="pill" href="#rehber"',`<button type="button" class="pill uy-pill" data-uy-ac>${ZIL}<span>Konseri hatırlat</span></button>\n<a class="pill" href="#rehber"`);
h=degistir(h,'<div><ul class="mesajlar" id="mesajlar"></ul>','<div><p class="uy-kural">Hakaret, taciz ve kişisel bilgi yasak. <a href="#kosullar">Kullanım koşulları</a></p><ul class="mesajlar" id="mesajlar"></ul>');
// Aydınlatma metnine uygulamaya özgü bölüm
h=h.replace(/(<main id="gizlilik"[\s\S]*?<div class="metinsayfa">)/,(_,b)=>b+'<h2>Uygulamada</h2><p>Hatırlatmaları telefonun kurar. Seçtiğin şehirler ve gizlediğin kişiler yalnız telefonunda durur, bize gelmez.</p><p>“Haber ver” sayfasında bildirimleri açarsan telefonun arada bir son haberlerin listesine bakar. Hangi haberleri seçtiğin yalnız telefonunda durur, bize gelmez.</p><p>Mikrofon yalnız ışık çubuğunda “sese uy” seçiliyken çalışır. Ses kaydedilmez ve telefonundan çıkmaz.</p><p>Uygulama reklam göstermez, seni başka uygulamalarda izlemez.</p>');
// Tarayıcı bildirimlerinin saklama metni uygulama için geçerli değil: burada teslim adresi yoktur
h=h.replace(/<p data-bildirim>[^<]*<\/p>/g,'');
if(!h.includes('<h2>Uygulamada</h2>'))throw Error('gizlilik sayfası bulunamadı');
h=degistir(h,'<div id="toast"',PENCERE+'\n<div id="toast"');
if(deneme)h=degistir(h,'<script src="site.js"></script>\n','<script src="site.js"></script>\n<script src="deneme.js"></script>\n');
writeFileSync(join(WWW,'index.html'),h);

let i=readFileSync(join(SITE,'isik.html'),'utf8');
i=degistir(i,'<link rel="manifest" href="isik.webmanifest">\n','');
i=degistir(i,'<link rel="stylesheet" href="isik.css">\n','<link rel="stylesheet" href="isik.css">\n'+BAS);
if(deneme)i=degistir(i,'<script src="isik.js"></script>\n','<script src="isik.js"></script>\n<script src="deneme.js"></script>\n');
writeFileSync(join(WWW,'isik.html'),i);
console.log(`www hazır, ${konser.length} konser${deneme?', deneme betiğiyle':''}`);
