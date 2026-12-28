// Yüklenmeden önce videonun içindeki konum ve cihaz bilgisini siler. Görüntü ve ses verisine dokunmaz, yeniden sıkıştırma yapmaz:
// MP4/MOV dosyası kutulardan oluşur; bilgi kutuları aynı boyda boş kutuya çevrilir, böylece görüntünün dosyadaki yeri bile değişmez.
window.VIDEOTEMIZ=async dosya=>{
const HATA=()=>Error('video_tanınmadı'),TUT=new Set(['ftyp','moov','mdat','moof','mfra','sidx','styp','ssix','prft','emsg','pdin']);
const oku=async(a,n)=>new DataView(await dosya.slice(a,a+n).arrayBuffer());
const ad=(d,i)=>String.fromCharCode(d.getUint8(i),d.getUint8(i+1),d.getUint8(i+2),d.getUint8(i+3));
const yamalar=[]; // [başlangıç, boy, içerik ya da null (sıfır)]
const boy=dosya.size;let moov=null,parcali=false,mdat=false;
for(let a=0;a<boy;){
 if(boy-a<8){yamalar.push([a,boy-a,null]);break}
 const d=await oku(a,16),t=ad(d,4);let n=d.getUint32(0),b=8;
 if(n===1){if(d.byteLength<16)throw HATA();n=Number(d.getBigUint64(8));b=16}else if(n===0)n=boy-a;
 if(n<b||a+n>boy)throw HATA();
 if(!mdat&&!moov&&a===0&&!['ftyp','wide','moov','mdat','free','skip'].includes(t))throw HATA();
 if(t==='moov'){if(moov||n>2e8)throw HATA();moov={a,b,d:await oku(a,n)}}
 else if(t==='mdat')mdat=true;
 else if(t==='moof')parcali=true;
 else if(!TUT.has(t)){yamalar.push([a+4,4,new TextEncoder().encode('free')]);if(n>b)yamalar.push([a+b,n-b,null])}
 a+=n}
if(!moov||!mdat)throw HATA();
const m=moov.d,bay=new Uint8Array(m.buffer);
const cocuk=(i,son)=>{const l=[];while(i+8<=son){let n=m.getUint32(i),b=8;if(n===1){n=Number(m.getBigUint64(i+8));b=16}else if(n===0)n=son-i;if(n<b||i+n>son)break;l.push({t:ad(m,i+4),i,b:i+b,son:i+n});i+=n}return l};
const bosalt=k=>{bay.set([102,114,101,101],k.i+4);bay.fill(0,k.b,k.son)};
const bul=(k,...yol)=>{for(const t of yol){k=k&&cocuk(k.b,k.son).find(c=>c.t===t)}return k};
// Görüntü ve ses dışındaki kayıtlar (iPhone ve aksiyon kameraları konumu saniye saniye buraya yazar): içerikleri de sıfırlanır
const izSil=k=>{
 const s=bul(k,'mdia','minf','stbl');
 if(s){
  const z=bul(s,'stsz'),c=bul(s,'stsc'),o=bul(s,'stco')||bul(s,'co64');
  if(parcali||!z||!c||!o)throw HATA();
  const sabit=m.getUint32(z.b+4),adet=m.getUint32(z.b+8),cn=m.getUint32(c.b+4),on=m.getUint32(o.b+4);let orn=0,g=0;
  for(let i=0;i<on&&orn<adet;i++){
   while(g+1<cn&&m.getUint32(c.b+8+(g+1)*12)<=i+1)g++;
   const kac=m.getUint32(c.b+8+g*12+4),bas=o.t==='stco'?m.getUint32(o.b+8+i*4):Number(m.getBigUint64(o.b+8+i*8));let n=0;
   for(let j=0;j<kac&&orn<adet;j++,orn++)n+=sabit||m.getUint32(z.b+12+orn*4);
   if(n&&bas+n<=boy)yamalar.push([bas,n,null])}
 }
 bosalt(k)};
let sure=null,goruntu=false;
for(const k of cocuk(moov.b,m.byteLength)){
 if(k.t==='mvhd'){const y=m.getUint8(k.b)===1,o=m.getUint32(k.b+(y?20:12)),u=y?Number(m.getBigUint64(k.b+24)):m.getUint32(k.b+16);if(o&&u)sure=Math.min(86400,Math.round(u/o))}
 else if(k.t==='trak'){
  const h=bul(k,'mdia','hdlr'),tip=h&&ad(m,h.b+8);
  if(['vide','soun','tmcd','auxv'].includes(tip)){goruntu||=tip==='vide';for(const c of cocuk(k.b,k.son))if(['udta','meta','uuid'].includes(c.t))bosalt(c)}
  else izSil(k)}
 else if(!['mvex','iods','cmov','rmra'].includes(k.t))bosalt(k)}
if(!goruntu)throw HATA();
yamalar.push([moov.a,bay.length,bay]);
// Dosya diskten okunur, belleğe yalnız değişen yerler alınır
yamalar.sort((a,b)=>a[0]-b[0]);
const SIFIR=new Blob([new Uint8Array(1<<20)]),sifir=n=>{const l=[];for(;n>0;n-=1<<20)l.push(SIFIR.slice(0,Math.min(n,1<<20)));return l};
const l=[];let i=0;
for(const[a,n,v]of yamalar){if(a<i)throw HATA();if(a>i)l.push(dosya.slice(i,a));l.push(...v?[v]:sifir(n));i=a+n}
if(i<boy)l.push(dosya.slice(i));
const temiz=new Blob(l);if(temiz.size!==boy)throw HATA();
const ilk=await oku(0,12),mov=ad(ilk,4)!=='ftyp'||ad(ilk,8)==='qt  ';
return{veri:temiz,sure,tur:mov?'video/quicktime':'video/mp4'};
};
