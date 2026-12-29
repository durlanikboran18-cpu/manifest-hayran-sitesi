// Sitenin arka plan temaları. Tema seçilmemişse hiçbir şey değişmez, site gece temasında kalır.
// Önizleme: adresin sonuna ?tema=gunbatimi, ?tema=konser ya da ?tema=gunduz eklenir. Yeni tema: buraya bir satır, tema.css içine aynı adla renkler.
{
// zemin: tuvallerin boyandığı koyu renk; kara, kara2: hayran haritasında ve turne haritasında karalar; ust: tarayıcı çubuğunun rengi; gok: tünellerin gökyüzü (ufuktan yukarı üç renk), yer, güneş (disk: yuvarlağı görünsün mü)
const TEMALAR={
 gunbatimi:{zemin:'#260f4a',kara:'#43195f',kara2:'#43195f',ust:'#2b1256',gok:['#e8604f','#8a2873','#25104c'],yer:['#5a1c5e','#1c0b3a'],gunes:'#ffc070',disk:1},
 konser:{zemin:'#17114f',kara:'#33288a',kara2:'#33288a',ust:'#17114f',gok:['#9a62ee','#4630ae','#17114f'],yer:['#3a2a9c','#120d42'],gunes:'#8f9dff',disk:0},
 gunduz:{zemin:'#2f2069',kara:'#553a9a',kara2:'#553a9a',perde:'#ffd3e0',ust:'#ffeee6',gok:['#ee93ac','#9a68cf','#4540a8'],yer:['#83459a','#2f2069'],gunes:'#fff0c4',disk:1}};
const ad=new URLSearchParams(location.search).get('tema'),T=Object.hasOwn(TEMALAR,ad||'')?TEMALAR[ad]:null;
if(T){document.documentElement.dataset.tema=ad;document.querySelector('meta[name=theme-color]').content=T.ust}
const uc=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
// WebGL tünellerinin arkasına gökyüzü çizer. Dönen işlev her karede temizlemeden sonra çağrılır: ufuk (-1..1), oran (en/boy)
const gokyuzu=gl=>{
 if(!T)return()=>{};
 const p=gl.createProgram();
 for(const[tur,k]of[[gl.VERTEX_SHADER,`out vec2 n;void main(){n=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;gl_Position=vec4(n,0.,1.);}`],
  [gl.FRAGMENT_SHADER,`in vec2 n;uniform float ufuk,oran,disk;uniform vec3 a,b,c,d,e,g;out vec4 o;
void main(){float y=n.y-ufuk;vec2 m=vec2(n.x*oran,y-.05);float r=length(m);vec3 k;
 if(y>0.){k=mix(mix(a,b,smoothstep(0.,.3,y)),c,smoothstep(.25,1.,y));k+=g*.3*exp(-r*4.5);k=mix(k,g,smoothstep(.17,.165,r)*.85*disk);}
 else{k=mix(d,e,smoothstep(0.,-.7,y));k+=g*.42*exp(y*4.)*exp(-abs(m.x)*(5.+y*2.));}
 o=vec4(k,1.);}`]]){const s=gl.createShader(tur);gl.shaderSource(s,'#version 300 es\nprecision highp float;\n'+k);gl.compileShader(s);gl.attachShader(p,s)}
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return()=>{};
 const u=a=>gl.getUniformLocation(p,a),uu=u('ufuk'),uo=u('oran'),bos=gl.createVertexArray();
 gl.useProgram(p);gl.uniform1f(u('disk'),T.disk);[...T.gok,...T.yer,T.gunes].forEach((r,i)=>gl.uniform3fv(u('abcdeg'[i]),uc(r)));
 return(ufuk,oran)=>{const karisim=gl.isEnabled(gl.BLEND);gl.disable(gl.BLEND);gl.useProgram(p);gl.bindVertexArray(bos);gl.uniform1f(uu,ufuk);gl.uniform1f(uo,oran);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(karisim)gl.enable(gl.BLEND)}};
window.TEMA={ad:T?ad:'',zemin:T?.zemin||'#070508',perde:T?.perde||T?.zemin||'#070508',kara:T?.kara||'#150d18',kara2:T?.kara2||'#1d1224',gokyuzu};
}
