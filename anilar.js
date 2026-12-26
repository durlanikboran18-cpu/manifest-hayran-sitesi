// Konser defteri: üyeler gittikleri konserleri işaretler, beş ışıkla puanlar, kendine not bırakır; yılın sonunda paylaşılacak kart çıkar.
// Notu yalnız sahibi görür. Herkese giden bilgi konser başına kişi sayısı, en az üç puan varsa bir de ortalamadır.
Object.assign(window.DIL||={},{
"Konser defteri":["Concert diary","Konzerttagebuch","Carnet de concerts"],
"Gittiğin konserleri işaretle, geceyi puanla, kendine bir not bırak. Yıl kartın kendiliğinden dolar.":["Mark the concerts you went to, rate the night and leave yourself a note. Your year card fills up as you go.","Markiere deine Konzerte, bewerte den Abend und schreib dir eine Notiz. Deine Jahreskarte füllt sich von selbst.","Marque les concerts où tu étais, note la soirée et laisse-toi un mot. Ta carte de l’année se remplit toute seule."],
"Gittiğin geceler":["Your nights","Deine Abende","Tes soirées"],
"Hangi konserlerdeydin?":["Which concerts were you at?","Bei welchen Konzerten warst du?","À quels concerts étais-tu ?"],
"Defter üyelere açık. Üyelik ücretsiz, e-posta istemiyoruz. Notlarını senden başka hiçbir üye ya da ziyaretçi göremez.":["The diary is for members. Membership is free and we don’t ask for an email. No other member or visitor can see your notes.","Das Tagebuch ist für Mitglieder. Die Mitgliedschaft ist kostenlos, ohne E-Mail. Kein anderes Mitglied und kein Besucher sieht deine Notizen.","Le carnet est réservé aux membres. C’est gratuit et sans e-mail. Aucun autre membre ni visiteur ne voit tes notes."],
"Defterimi aç":["Open my diary","Mein Tagebuch öffnen","Ouvrir mon carnet"],
"Örnek yıl kartı":["Sample year card","Beispiel einer Jahreskarte","Exemple de carte de l’année"],
"Defterin açılıyor.":["Opening your diary.","Dein Tagebuch wird geöffnet.","Ton carnet s’ouvre."],
"Defter şu an açılamıyor.":["The diary can’t be opened right now.","Das Tagebuch lässt sich gerade nicht öffnen.","Le carnet ne s’ouvre pas pour le moment."],
"Tekrar dene":["Try again","Erneut versuchen","Réessayer"],
"Henüz işaretlediğin konser yok. Aşağıdan ilkini seç.":["You haven’t marked a concert yet. Pick your first one below.","Du hast noch kein Konzert markiert. Wähl unten dein erstes.","Tu n’as encore marqué aucun concert. Choisis le premier ci-dessous."],
"{0} kartımı yap":["Make my {0} card","Meine Karte für {0}","Ma carte {0}"],
"Oradaydım":["I was there","Ich war dabei","J’y étais"],
"Düzenle":["Edit","Bearbeiten","Modifier"],
"Gece nasıldı?":["How was the night?","Wie war der Abend?","C’était comment ?"],
"{0} ışık":["{0} lights","{0} Lichter","{0} lumières"],"1 ışık":["1 light","1 Licht","1 lumière"],
"Kendine not":["Note to self","Notiz an dich","Note pour toi"],
"O geceden aklında ne kaldı?":["What do you remember from that night?","Was ist dir von dem Abend geblieben?","Que retiens-tu de cette soirée ?"],
"Notu yalnız sen görürsün. Yıl kartında da yer almaz.":["Only you see the note. It isn’t on the year card either.","Nur du siehst die Notiz. Auch auf der Jahreskarte steht sie nicht.","Toi seul vois cette note. Elle n’apparaît pas non plus sur la carte."],
"Notu kaydet":["Save note","Notiz speichern","Enregistrer la note"],
"Kaydedildi.":["Saved.","Gespeichert.","Enregistré."],
"Orada değildim":["I wasn’t there","Ich war nicht dabei","Je n’y étais pas"],
"Puan ve not silinir, tekrar tıkla":["Deletes rating and note, tap again","Löscht Bewertung und Notiz, nochmal tippen","Efface la note et le mot, touche encore"],
"Bu anıyı blogda paylaş":["Share this memory on the blog","Diese Erinnerung im Blog teilen","Partager ce souvenir sur le blog"],
"1 hayran oradaydı":["1 fan was there","1 Fan war dabei","1 fan y était"],"{0} hayran oradaydı":["{0} fans were there","{0} Fans waren dabei","{0} fans y étaient"],
"ortalama {0} / 5":["average {0} / 5","Durchschnitt {0} / 5","moyenne {0} / 5"],
"1 konser":["1 concert","1 Konzert","1 concert"],"{0} konser":["{0} concerts","{0} Konzerte","{0} concerts"],
"konser":["concerts","Konzerte","concerts"],"şehir":["cities","Städte","villes"],"ülke":["countries","Länder","pays"],
"tek konser":["concert","Konzert","concert"],"tek şehir":["city","Stadt","ville"],"tek ülke":["country","Land","pays"],
"Benim manifest yılım":["My manifest year","Mein manifest-Jahr","Mon année manifest"],
"ve {0} konser daha":["and {0} more","und {0} weitere","et {0} de plus"],
"Bu konser deftere eklenemedi.":["This concert couldn’t be added.","Dieses Konzert konnte nicht eingetragen werden.","Ce concert n’a pas pu être ajouté."],
"Gittiğin konserleri yaz":["Log your concerts","Trag deine Konzerte ein","Note tes concerts"],
"Bunlardan birinde miydin?":["Were you at one of these?","Warst du bei einem davon?","Tu étais à l’un d’eux ?"],
"Konser defterini aç":["Open the concert diary","Konzerttagebuch öffnen","Ouvrir le carnet de concerts"],
"Konser defterim":["My concert diary","Mein Konzerttagebuch","Mon carnet de concerts"],
"İlk sayfa":["First page","Erste Seite","Première page"],
"Konser defterine gittiğin bir konseri ekle.":["Add a concert you went to to your diary.","Trag ein besuchtes Konzert in dein Tagebuch ein.","Ajoute à ton carnet un concert où tu étais."],
"Konser defteri: işaretlediğin konserler, verdiğin puan ve yazdığın not. Yalnız üyelerde ve bu bölümü çalıştırmak için tutulur. Hukuki sebep: üyelik sözleşmesi (KVKK m. 5/2-c). Notlarını diğer üyeler ve ziyaretçiler göremez, konser başına yalnız kişi sayısı ve ortalama puan gösterilir. Notlar ayrıca şifrelenmez, veritabanını yöneten kişi teknik olarak görebilir. Tek tek silebilirsin, hesabını sildiğinde hepsi hemen silinir.":["Concert diary: the concerts you mark, your ratings and your notes. Kept only for members, to run this section. Legal basis: the membership contract (KVKK art. 5/2-c, GDPR art. 6(1)(b)). Other members and visitors can’t see your notes; only the number of people and the average rating are shown per concert. Notes are not separately encrypted, so whoever manages the database could technically see them. You can delete entries one by one, and deleting your account deletes them all immediately.","Konzerttagebuch: deine markierten Konzerte, Bewertungen und Notizen. Nur bei Mitgliedern und nur, damit dieser Bereich funktioniert. Rechtsgrundlage: Mitgliedschaftsvertrag (KVKK Art. 5/2-c, DSGVO Art. 6 Abs. 1 lit. b). Andere Mitglieder und Besucher sehen deine Notizen nicht, pro Konzert erscheinen nur Personenzahl und Durchschnitt. Notizen werden nicht zusätzlich verschlüsselt, wer die Datenbank verwaltet, könnte sie technisch sehen. Du kannst Einträge einzeln löschen; mit deinem Konto werden alle sofort gelöscht.","Carnet de concerts : les concerts que tu marques, tes évaluations et tes notes. Conservé uniquement pour les membres, pour faire fonctionner cette rubrique. Base légale : le contrat d’adhésion (KVKK art. 5/2-c, RGPD art. 6(1)(b)). Les autres membres et les visiteurs ne voient pas tes notes ; seuls le nombre de personnes et la moyenne sont affichés par concert. Les notes ne sont pas chiffrées séparément, la personne qui gère la base pourrait techniquement les voir. Tu peux les supprimer une à une, et supprimer ton compte les efface toutes aussitôt."],
"Hesabın, yazıların, konser işaretlerin ve konser defterin hemen ve kalıcı olarak silinir.":["Your account, posts, concert marks and concert diary are deleted immediately and for good.","Dein Konto, deine Beiträge, Konzertmarkierungen und dein Konzerttagebuch werden sofort und endgültig gelöscht.","Ton compte, tes articles, tes concerts et ton carnet sont supprimés tout de suite et définitivement."]
});
window.ANILAR=({$,t,yerel,dil,adet,aralik,konserler,neon,uyelik,paylas,sakla,rozetBak})=>{
const kok=$('anilaralan');
let kayit=null,say={},durum='bos',acik='',mesaj='',hazir=!sakla('uye-jeton'),tur=0;
const taslak={},ekle=(ad,sinif,yazi)=>{const e=document.createElement(ad);if(sinif)e.className=sinif;if(yazi)e.textContent=yazi;return e};
const yillar=[...new Set(konserler.map(k=>k[0].slice(0,4)))];
const renk=k=>neon[konserler.indexOf(k)%neon.length];
const isik=n=>`<span class="an-isik" role="img" aria-label="${adet(n,'ışık')}">${[1,2,3,4,5].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</span>`;
const acikMi=()=>location.hash==='#anilar';

// Bir konserin bileti. Not kullanıcı metnidir, HTML'e karışmaz
const bilet=k=>{
 const g=k[0],v=kayit[g],s=say[g],li=ekle('li',v?'var':'');
 li.dataset.k=g;li.style.setProperty('--c',renk(k));
 li.innerHTML=`<time datetime="${g}">${aralik(k)}</time><div class="an-yer"><h3>${t(k[2])}</h3><p>${t(k[4])}, ${t(k[3])}</p>${s?`<p class="an-say">${[adet(s.n,'hayran oradaydı'),s.ort?t('ortalama {0} / 5',Number(s.ort).toLocaleString(yerel[dil()],{maximumFractionDigits:1})):''].filter(Boolean).join(', ')}</p>`:''}</div><div class="an-sag">${v?(v.puan?isik(v.puan):'')+(acik===g?'':`<button type="button" class="dugme ikinci kucuk" data-duzen>${t('Düzenle')}</button>`):`<button type="button" class="dugme kucuk" data-bura>${t('Oradaydım')}</button>`}</div>`;
 if(v&&acik!==g&&v.nota)li.append(ekle('p','an-not',v.nota));
 if(v&&acik===g){
  const f=ekle('form','form an-form');
  f.innerHTML=`<fieldset><legend>${t('Gece nasıldı?')}</legend><div class="an-puan">${[1,2,3,4,5].map(i=>`<label><input type="radio" name="an-p" value="${i}" ${v.puan===i?'checked':''} aria-label="${adet(i,'ışık')}"><i></i></label>`).join('')}</div></fieldset><label for="an-n">${t('Kendine not')}<textarea id="an-n" maxlength="500" placeholder="${t('O geceden aklında ne kaldı?')}"></textarea><small>${t('Notu yalnız sen görürsün. Yıl kartında da yer almaz.')}</small></label><div class="islem"><button class="dugme">${t('Notu kaydet')}</button><button type="button" data-kapat>${t('Kapat')}</button><button type="button" data-yok>${t('Orada değildim')}</button></div><a href="#blog">${t('Bu anıyı blogda paylaş')}</a>`;
  f.querySelector('textarea').value=taslak[g]??v.nota??'';li.append(f)}
 if(acik===g||mesaj.g===g){const d=ekle('p','durum');d.setAttribute('role','status');d.textContent=mesaj.g===g?t(mesaj.y):'';li.append(d)}
 return li;
};
const yenile=(g,odak)=>{const e=kok.querySelector(`[data-k="${g}"]`),y=bilet(konserler.find(k=>k[0]===g));if(!e)return;e.replaceWith(y);if(odak)y.querySelector(odak)?.focus({preventScroll:true})};
const ozetCiz=()=>{
 const o=kok.querySelector('.an-ozet');if(!o)return;
 const l=yillar.map(y=>[y,konserler.filter(k=>k[0].startsWith(y)&&kayit[k[0]]).length]).filter(x=>x[1]);
 o.innerHTML=l.length?l.map(([y,n],i)=>`<div style="--c:${neon[i*2%neon.length]}"><b>${y}</b><span>${adet(n,'konser')}</span><button type="button" class="dugme" data-kart="${y}">${t('{0} kartımı yap',y)}</button></div>`).join(''):`<p>${t('Henüz işaretlediğin konser yok. Aşağıdan ilkini seç.')}</p>`;
};
const ciz=()=>{
 if(!uyelik)return;
 if(!hazir||(uyelik.uye()&&durum!=='tamam')){
  kok.innerHTML=durum==='hata'?`<p>${t('Defter şu an açılamıyor.')}</p><button type="button" class="dugme" style="margin-top:18px" data-yeniden>${t('Tekrar dene')}</button>`:`<p role="status">${t('Defterin açılıyor.')}</p>`;return}
 if(!uyelik.uye()){
  kok.innerHTML=`<div class="an-davet"><div><h2>${t('Hangi konserlerdeydin?')}</h2><p>${t('Defter üyelere açık. Üyelik ücretsiz, e-posta istemiyoruz. Notlarını senden başka hiçbir üye ya da ziyaretçi göremez.')}</p><button type="button" class="dugme" data-gir>${t('Defterimi aç')}</button></div><figure><figcaption>${t('Örnek yıl kartı')}</figcaption></figure></div>`;
  if(acikMi())ornek();return}
 kok.innerHTML=`<h2>${t('Gittiğin geceler')}</h2><div class="an-ozet"></div>${yillar.map(y=>`<h2 class="an-yil">${y}</h2><ul class="an-liste" data-y="${y}"></ul>`).join('')}`;
 for(const u of kok.querySelectorAll('.an-liste'))u.append(...konserler.filter(k=>k[0].startsWith(u.dataset.y)).map(bilet));
 ozetCiz();
};
const yukle=async()=>{
 const no=++tur;durum='yukleniyor';ciz();
 try{const r=await uyelik.cagir('anilar',{});if(no!==tur)return;kayit=Object.fromEntries(r.benim.map(b=>[b.konser,{puan:b.puan,nota:b.nota}]));say=r.say;durum='tamam';if(r.benim.length){sakla('defter',1);rozetBak()}}
 catch{if(no!==tur)return;durum='hata'}
 ciz();
};
const ac=()=>{if(!uyelik||!hazir||!acikMi())return;if(uyelik.uye()&&(durum==='bos'||durum==='hata'))yukle();else if(!uyelik.uye())ciz()};
const kaydet=async(g,yeni,odak)=>{
 const no=tur;
 try{await uyelik.cagir('ani_yaz',{p_konser:g,p_puan:yeni.puan||null,p_nota:yeni.nota||''});if(no!==tur)return;
  if(!kayit[g])(say[g]??={n:0}).n++;kayit[g]=yeni;mesaj={g,y:'Kaydedildi.'};sakla('defter',1);rozetBak()}
 catch(x){if(no!==tur)return;mesaj={g,y:uyelik.neden(x)}}
 yenile(g,odak);ozetCiz();
};
kok.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;const g=b.closest('[data-k]')?.dataset.k,d=b.dataset;
 if('gir'in d)uyelik.girisIste('anilar');
 else if('yeniden'in d)yukle();
 else if('kart'in d){b.disabled=true;try{await kart(d.kart)}finally{b.disabled=false}}
 else if('bura'in d){b.disabled=true;const o=acik;acik=g;mesaj='';if(o)yenile(o);await kaydet(g,{puan:null,nota:''},'.an-puan input')}
 else if('duzen'in d){const o=acik;acik=g;mesaj='';if(o)yenile(o);yenile(g,'.an-puan input:checked,.an-puan input')}
 else if('kapat'in d){acik='';mesaj='';delete taslak[g];yenile(g,'[data-duzen]')}
 else if('yok'in d){
  const v=kayit[g];if((v.puan||v.nota||taslak[g])&&!('emin'in d)){d.emin='';b.textContent=t('Puan ve not silinir, tekrar tıkla');return}
  b.disabled=true;const no=tur;
  try{await uyelik.cagir('ani_sil',{p_konser:g});if(no!==tur)return;delete kayit[g];delete taslak[g];if(!--say[g].n)delete say[g];acik='';mesaj=''}catch(x){if(no!==tur)return;mesaj={g,y:uyelik.neden(x)}}
  yenile(g,'[data-bura]');ozetCiz()}
});
kok.addEventListener('input',e=>{if(e.target.id==='an-n')taslak[e.target.closest('[data-k]').dataset.k]=e.target.value});
kok.addEventListener('change',e=>{if(e.target.name!=='an-p')return;const g=e.target.closest('[data-k]').dataset.k;kaydet(g,{...kayit[g],puan:+e.target.value},'.an-puan input:checked')});
kok.addEventListener('submit',async e=>{e.preventDefault();const g=e.target.closest('[data-k]').dataset.k,n=e.target.querySelector('textarea').value.trim();e.target.querySelector('.dugme').disabled=true;await kaydet(g,{...kayit[g],nota:n},'.islem .dugme');if(kayit?.[g]?.nota===n)delete taslak[g]});

// Yıl kartı, 1080×1920. Yalnız konser, yer ve puan yazar; ad ve not yazmaz
const tuval=async(yil,liste)=>{
 await Promise.race([Promise.all(['800 90px Unbounded','600 40px Unbounded','600 30px Figtree'].map(f=>document.fonts.load(f,'AğŞç10/?'))).catch(()=>{}),new Promise(o=>setTimeout(o,1500))]);
 const c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d');
 x.fillStyle='#070508';x.fillRect(0,0,1080,1920);
 // Sahne ışıkları yukarıdan iner
 for(let i=0;i<6;i++){const m=90+i*180,g=x.createLinearGradient(0,0,0,1250);g.addColorStop(0,neon[i]+'80');g.addColorStop(1,neon[i]+'00');x.fillStyle=g;x.beginPath();x.moveTo(m-10,0);x.lineTo(m+10,0);x.lineTo(540+(m-540)*.35+190,1250);x.lineTo(540+(m-540)*.35-190,1250);x.fill()}
 const yaz=(s,X,y,boy,en,r='#fff',kalin=800,tip='Unbounded')=>{let b=boy;do x.font=`${kalin} ${b}px ${tip},sans-serif`;while(x.measureText(s).width>en&&(b-=2)>18);x.fillStyle=r;x.fillText(s,X,y)};
 x.textAlign='center';
 yaz(t('Benim manifest yılım'),540,150,58,940);
 x.save();x.shadowColor='#ff4f9e';x.shadowBlur=70;yaz(yil,540,430,300,960,'#ff76b3');x.shadowBlur=22;yaz(yil,540,430,300,960,'#fff');x.restore();
 const s=[[liste.length,'konser'],[new Set(liste.map(k=>k.k[2])).size,'şehir'],[new Set(liste.map(k=>k.k[3])).size,'ülke']];
 s.forEach(([n,ad],i)=>{const X=210+i*330;yaz(String(n),X,600,104,300,neon[[0,2,4][i]]);yaz(t(n===1?'tek '+ad:ad),X,652,34,300,'#fff',600)});
 // Biletler: sığmıyorsa en yüksek puanlılar kalır, sıra yine tarihe göre
 const cok=liste.length>7,sec=new Set([...liste].sort((a,b)=>(b.puan||0)-(a.puan||0)).slice(0,cok?6:7)),l=liste.filter(k=>sec.has(k)).reverse();
 const adim=128,ust=720+(7-Math.max(l.length+cok,3))*adim/2*.8;
 l.forEach(({k,puan},i)=>{
  const y=ust+i*adim,r=renk(k);
  x.save();x.beginPath();x.roundRect(80,y,920,110,20);x.moveTo(326,y);x.arc(312,y,14,0,Math.PI,false);x.moveTo(326,y+110);x.arc(312,y+110,14,0,Math.PI,true);x.clip('evenodd');
  x.fillStyle='#1b1420';x.fillRect(80,y,920,110);x.fillStyle=r;x.fillRect(80,y,232,110);x.restore();
  x.strokeStyle='#ffffff40';x.lineWidth=3;x.setLineDash([7,8]);x.beginPath();x.moveTo(312,y+20);x.lineTo(312,y+92);x.stroke();x.setLineDash([]);
  yaz(aralik(k),196,y+66,30,204,'#170410');
  x.textAlign='left';yaz(t(k[2]),344,y+52,38,puan?420:620);yaz(t(k[4]),344,y+89,27,puan?420:620,'#e6d8e0',600,'Figtree');x.textAlign='center';
  if(puan)for(let j=0;j<5;j++){x.save();x.translate(818+j*34,y+55);x.rotate(.2);if(j<puan){x.shadowColor=r;x.shadowBlur=18}x.fillStyle=j<puan?r:'#4a3d52';x.beginPath();x.roundRect(-6,-32,12,42,6);x.fill();x.shadowBlur=0;x.fillStyle=j<puan?'#fff':'#4a3d52';x.fillRect(-4,14,8,18);x.restore()}
 });
 if(cok)yaz(t('ve {0} konser daha',liste.length-l.length),540,ust+l.length*adim+58,38,900,'#fff0a3',600);
 // Seyirciler ve ellerindeki ışıklar
 for(let i=0;i<13;i++){const m=i*92-12,y=1742+i*29%31;if(i%2){x.save();x.translate(m+34,y-24);x.rotate((i%4-2)*.14+.1);x.shadowColor=neon[i%6];x.shadowBlur=26;x.fillStyle=neon[i%6];x.beginPath();x.roundRect(-7,-62,14,58,7);x.fill();x.restore()}x.fillStyle='#2b1a33';x.beginPath();x.arc(m,y,30,0,7);x.fill();x.beginPath();x.ellipse(m,y+92,50,58,0,0,7);x.fill()}
 x.fillStyle='#2b1a33';x.fillRect(0,1822,1080,98);
 yaz('durlanikboran18-cpu.github.io/manifest-hayran-sitesi',540,1862,30,980,'#fff',600,'Figtree');yaz(t('Hayran sitesi, resmî değil'),540,1900,24,980,'#e6d8e0',600,'Figtree');
 return c;
};
const kart=async y=>paylas({tuval:await tuval(y,konserler.filter(k=>k[0].startsWith(y)&&kayit[k[0]]).map(k=>({k,puan:kayit[k[0]].puan}))),ad:'manifest-yilim-'+y});
const ornek=async()=>{
 const p={'2026-10-16':5,'2026-08-28':4,'2026-07-10':5,'2026-05-15':5,'2026-05-03':3},c=await tuval('2026',konserler.filter(k=>p[k[0]]).map(k=>({k,puan:p[k[0]]}))),f=kok.querySelector('figure');
 if(!f)return;f.querySelector('canvas')?.remove();c.setAttribute('role','img');c.setAttribute('aria-label',t('Örnek yıl kartı'));f.prepend(c)};

document.addEventListener('uyedegisti',()=>{hazir=true;tur++;kayit=null;say={};durum='bos';acik='';mesaj='';for(const g in taslak)delete taslak[g];ciz();ac()});
addEventListener('hashchange',ac);ac();
return{ciz};
};
