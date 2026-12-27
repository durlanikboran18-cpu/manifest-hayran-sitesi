// video.html?v=<YouTube numarası>&start=..&end=.. : yalnız YouTube videosu açar, başka adres kabul etmez
{
const g=new URLSearchParams(location.search),v=g.get('v')||'';
if(/^[\w-]{11}$/.test(v)){
 const p=new URLSearchParams({rel:0,playsinline:1});
 for(const k of['autoplay','start','end'])if(/^\d{1,5}$/.test(g.get(k)||''))p.set(k,g.get(k));
 const f=document.createElement('iframe');
 f.src=`https://www.youtube-nocookie.com/embed/${v}?${p}`;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.title='YouTube';
 document.body.append(f);
}
}
