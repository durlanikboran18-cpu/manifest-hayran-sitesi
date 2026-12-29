// video.html?v=<YouTube numarası>&start=..&end=.. : yalnız YouTube videosu açar, başka adres kabul etmez
{
const g=new URLSearchParams(location.search),v=g.get('v')||'',YT='https://www.youtube-nocookie.com';
if(/^[\w-]{11}$/.test(v)){
 const p=new URLSearchParams({rel:0,playsinline:1});
 for(const k of['autoplay','start','end'])if(/^\d{1,5}$/.test(g.get(k)||''))p.set(k,g.get(k));
 const kumanda=g.get('enablejsapi')==='1';
 if(kumanda){p.set('enablejsapi',1);p.set('origin',location.origin)}
 const f=document.createElement('iframe');
 f.src=`${YT}/embed/${v}?${p}`;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.title='YouTube';
 document.body.append(f);
 // Dans stüdyosu: uygulamanın oynatıcı komutları YouTube'a, oynatıcının durumu uygulamaya aktarılır. Başka komut geçmez
 if(kumanda&&parent!==self){
  const IZIN=['playVideo','pauseVideo','seekTo','setPlaybackRate','addEventListener'];
  addEventListener('message',e=>{
   if(typeof e.data!=='string')return;
   if(e.source===f.contentWindow&&e.origin===YT)parent.postMessage(e.data,'*');
   else if(e.source===parent){let m;try{m=JSON.parse(e.data)}catch{return}
    if(m?.event==='listening'||m?.event==='command'&&IZIN.includes(m.func))f.contentWindow.postMessage(e.data,YT)}});
 }
}
}
