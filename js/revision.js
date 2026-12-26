/* ===== La révision du jour, module France 1 =====
   Toutes les questions des exercices France 1, mélangées, rangées dans cinq boîtes. Juste : la question monte d'une boîte et
   revient plus tard (1, 3, 7, 14 puis 30 jours). Fausse : elle retombe en boîte 1, repasse à la fin de la séance et revient demain.
   Les réponses données dans les exercices ordinaires comptent aussi (window.noteReponse, appelée par mcPanel).
   Rien à tenir à jour : une question ajoutée dans AL_* (js/app.js) ou FR1 (js/exercices-france1.js) entre toute seule. Son identité
   vient de son texte : la reformuler la remet à neuf.
   Mémoire de ce navigateur, clé « oeno-jour-v1 » (« oeno-revision-v1 » est à la liste de révision de l'initiation, js/app.js) : i = question -> [boîte, jour où elle revient, erreurs], j = jour -> [réponses, justes, séance finie]. */
(function(){
const host=document.getElementById("x-jour");
if(!host||!window.FR1||!window.YEAR)return;
const MOD=1; /* module couvert par ces questions */

/* ---------- les questions ---------- */
const NIV=["AOP Régionale","AOP Sous-régionale","AOP Communale","AOP 1er Cru","AOP Grand Cru","IGP","Vin de France"];
const VIN=["Pressurage direct","Rouge classique","Saignée","Macération carbonique","Méthode traditionnelle","Ancestrale","VDN","Vin naturellement doux"];
const RG=[{k:"al",id:"alsace",n:"Alsace",qcm:AL_QCM,cep:AL_CEP,qual:AL_QUAL,lbl:AL_LBL,sub:["Haut-Rhin","Bas-Rhin","Toute l'Alsace (AOP régionale)"],
  acc:AL_ACC.map(x=>[x[0],x[1],x[2].map(c=>AL_PLATS[c]),x[3].map(c=>AL_PLATS[c]),x[4]])}].concat(window.FR1);
const quatre=(ok,l)=>{const o=shuf([ok].concat(shuf(l.filter(x=>x!==ok)).slice(0,3)));return{opts:o,a:o.indexOf(ok)};};
const Q=[];
RG.forEach(R=>{
  const add=(t,cle,f)=>Q.push({id:idQ(R.k,t,cle),r:R,t,f});
  R.qcm.forEach(x=>add("qcm",x[0],()=>Object.assign(qFromQCM(x),{cat:R.n+" · QCM"})));
  R.cep.forEach(x=>add("cep",x.c,()=>Object.assign(quatre(x.c,R.cep.map(y=>y.c)),{cat:R.n+" · quel cépage ?",q:shuf(x.k.slice()).slice(0,3).join(" · "),ex:x.c+" : "+x.k.join(", ")+"."})));
  R.qual.forEach(x=>add("qual",x[0],()=>{const o=shuf([x[1]].concat(x[2]));return{cat:R.n+" · fiche de dégustation",q:x[0]+" ?",opts:o,a:o.indexOf(x[1]),ex:x[3],two:o.length===2};}));
  R.acc.forEach(x=>add("acc",x[0],()=>Object.assign(quatre(pick(x[2]),shuf(x[3].slice())),{cat:R.n+" · accord",q:x[0]+" ("+x[1]+") : quel plat de la liste ?",ex:x[4]})));
  const apps=[...new Set(R.lbl.map(L=>L.app))];
  R.lbl.forEach(L=>{
    const lu=L.l.filter(y=>!y[2]).map(y=>y[0]).join(" · "),et="« "+lu+" »"+(L.l.some(y=>y[2])?", le reste est effacé":""),cat=R.n+" · étiquette";
    const def=" "+L.app+" : "+L.niv+", "+L.sub+", "+L.vin.toLowerCase()+".";
    add("niv",lu,()=>Object.assign(quatre(L.niv,NIV),{cat,q:et+" : quel niveau ?",ex:(L.xniv||"")+def}));
    add("vin",lu,()=>Object.assign(quatre(L.vin,VIN),{cat,q:et+" : quelle vinification ?",ex:def.trim()}));
    if(R.sub.length>2)add("sub",lu,()=>Object.assign(quatre(L.sub,R.sub),{cat,q:et+" : quelle sous-région ?",ex:def.trim(),two:false}));
    if(!lu.includes(L.app)&&apps.length>2)add("app",lu,()=>Object.assign(quatre(L.app,apps),{cat,q:et+" : quelle appellation ?",ex:(L.xniv||"")+def}));
  });
});
const PAR=new Map(Q.map(q=>[q.id,q]));

/* ---------- mémoire ---------- */
const KEY="oeno-jour-v1";let S={i:{},j:{},n:20};
/* le premier jour, les deux partageaient la même clé : on reprend ce qui s'y trouve encore */
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}};
try{const x=JSON.parse(localStorage.getItem(KEY)||localStorage.getItem("oeno-revision-v1")||"null");if(x&&x.i&&x.j){S={i:x.i,j:x.j,n:x.n||20};save();}}catch(e){}
const jour=d=>Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5),J=()=>jour(new Date());
const exam=(window.AGENDA||[]).filter(a=>a.m===MOD).map(a=>{const p=a.d.split("-").map(Number);return jour(new Date(p[0],p[1]-1,p[2]));}).sort((a,b)=>a-b);
const prochain=()=>exam.find(d=>d>=J());
const DELAI=[0,1,3,7,14,30];
/* à l'approche de l'examen, rien ne se reporte au-delà : au plus la moitié du temps qui reste */
const delai=b=>{const e=prochain();return e==null?DELAI[b]:Math.min(DELAI[b],Math.max(1,Math.ceil((e-J())/2)));};
window.noteReponse=(id,ok)=>{
  if(!PAR.has(id))return;const t=J(),e=S.i[id]?S.i[id].slice():null,d=S.j[t]||(S.j[t]=[0,0,0]);d[0]++;if(ok)d[1]++;
  if(!ok)S.i[id]=[1,t+delai(1),(e?e[2]:0)+1];
  else if(!e)S.i[id]=[2,t+delai(2),0];                       /* juste du premier coup : déjà connue */
  else if(e[1]<=t){const b=Math.min(5,e[0]+1);S.i[id]=[b,t+delai(b),e[2]];} /* juste avant l'heure : rien ne change */
  save();window.dispatchEvent(new Event("revision"));
};

/* ---------- la séance ---------- */
const vues=RG.filter(R=>document.querySelector('#degustations .block[data-r="'+R.id+'"] article.wine')).map(R=>R.k);
function dues(){const t=J();return Q.filter(q=>S.i[q.id]&&S.i[q.id][1]<=t).sort((a,b)=>S.i[a.id][0]-S.i[b.id][0]||S.i[a.id][1]-S.i[b.id][1]);}
/* nouvelles questions : les régions déjà goûtées en classe d'abord ; les autres dès qu'il reste moins de cinq semaines avant l'examen.
   On alterne régions et types, pour que chaque épreuve et chaque région avancent ensemble. */
const RESERVE=35;
function neuves(){
  const e=prochain(),toutes=e==null||e-J()<=RESERVE,f=new Map();
  Q.filter(q=>!S.i[q.id]).forEach(q=>{const c=(toutes||vues.includes(q.r.k)?"0":"1")+"|"+q.r.k+"|"+(/qcm|qual|cep|acc/.test(q.t)?q.t:"etq");if(!f.has(c))f.set(c,[]);f.get(c).push(q);});
  const out=[];["0","1"].forEach(p=>{const g=shuf([...f].filter(x=>x[0][0]===p).map(x=>shuf(x[1])));while(g.some(l=>l.length))g.forEach(l=>{if(l.length)out.push(l.pop());});});
  return out;
}
/* combien de nouvelles aujourd'hui : de quoi avoir tout vu une semaine avant l'examen, entre 30 et 60 % de la séance */
function prevu(n){
  const d=dues().length,w=Q.filter(q=>!S.i[q.id]).length,e=prochain(),rythme=e==null?0:Math.ceil(w/Math.max(1,e-J()-7));
  const nv=Math.min(w,Math.max(n-d,Math.min(Math.ceil(n*.6),Math.max(Math.ceil(n*.3),rythme))));
  return{d:Math.min(d,n-nv),nv};
}
function composer(n){const p=prevu(n);return shuf(dues().slice(0,p.d).concat(neuves().slice(0,p.nv)));}
const faite=()=>!!(S.j[J()]&&S.j[J()][2]);
function serie(){let t=J(),n=0;if(!faite())t--;while(S.j[t]&&S.j[t][2]){n++;t--;}return n;}
const plur=(n,m)=>n+" "+m+(n>1?"s":"");

/* ---------- affichage ---------- */
const box=document.createElement("div");box.className="rj";host.appendChild(box);
let M=null,L=[],i=0,rates=[],bis=0;
function barres(){
  return '<div class="rj-b">'+RG.map(R=>{const l=Q.filter(q=>q.r===R),su=l.filter(q=>S.i[q.id]&&S.i[q.id][0]>=3).length,en=l.filter(q=>S.i[q.id]).length;
    return '<div><p><a href="#r-'+R.id+'">'+esc(R.n)+'</a><span>'+su+' sues sur '+l.length+'</span></p><div class="rj-p" role="img" aria-label="'+su+' sues, '+en+' déjà vues, sur '+l.length+'"><i class="en" style="--p:'+en/l.length+'"></i><i style="--p:'+su/l.length+'"></i></div></div>';}).join("")+'</div>';
}
function debut(){
  const p=prevu(S.n),e=prochain(),s=serie();
  box.innerHTML='<p class="ex-prompt">'+(faite()?'<b>La séance d\'aujourd\'hui est faite.</b> En voici une autre si l\'envie est là : ':'Aujourd\'hui : ')+(p.d?plur(p.d,"question")+" à revoir":"")+(p.d&&p.nv?" et ":"")+(p.nv?plur(p.nv,"nouvelle"):"")+(p.d+p.nv?'.':'rien à revoir.')+' Une erreur revient demain, une réponse juste attend de plus en plus longtemps.</p>'+
    '<fieldset class="bl-seg rj-n"><legend class="lab">Combien ?</legend><div>'+[10,20,30].map(n=>'<label><input type="radio" name="rjn" value="'+n+'"'+(S.n===n?" checked":"")+'><span>'+n+' · '+Math.round(n*15/60)+' min</span></label>').join("")+'</div></fieldset>'+
    '<div class="ex-foot"><p class="bl-note">'+(s?plur(s,"jour")+" de suite. ":"")+(e!=null?"Examen dans "+plur(e-J(),"jour")+".":"")+'</p><button type="button" class="btn" data-rj="go"'+(p.d+p.nv?"":" disabled")+'>'+(faite()?"Une autre série":"Commencer")+'</button></div>'+
    '<div><p class="mini">Où vous en êtes</p>'+barres()+'<p class="bl-note rj-l">« Sue » : juste au moins deux fois, à plusieurs jours d\'écart. La bande claire montre ce qui a déjà été vu.</p></div>';
}
function lancer(){
  L=composer(S.n);i=0;rates=[];bis=0;box.innerHTML='<div id="x-jourq"></div>';
  M=mcPanel("jourq",{controls:'<span class="kicker cnt"></span>',next:suivante,done:fin,onAnswer:(q,ok,k)=>{
    if(q.id&&!ok)rates.push({q,k,o:q.src});M.f(".progress-bar i").style.setProperty("--p",i/L.length);
    M.f(".q-next").textContent=i<L.length?"Question suivante":!bis&&rates.length?"Reprendre les erreurs":"Terminer";}});
  M.show();
}
function suivante(){
  if(i===L.length&&!bis&&rates.length){bis=L.length;L=L.concat(rates.map(x=>x.o));} /* les erreurs repassent une fois, sans compter */
  if(i>=L.length)return null;
  const o=L[i++],q=o.f();q.src=o;if(!bis||i<=bis)q.id=o.id;else q.cat="Encore une fois · "+q.cat;
  M.f(".cnt").textContent=(bis&&i>bis?"Reprise "+(i-bis)+" / "+(L.length-bis):"Question "+i+" / "+(bis||L.length));
  M.f(".progress-bar").hidden=false;
  return q;
}
function fin(){
  const n=bis||L.length,g=n-rates.length,t=J();S.j[t]=S.j[t]||[0,0,0];S.j[t][2]=1;save();window.dispatchEvent(new Event("revision"));
  const demain=Q.filter(q=>S.i[q.id]&&S.i[q.id][1]<=t+1).length;
  box.innerHTML='<div class="summary"><p class="big">'+g+' / '+n+'</p><p>Du premier coup. '+(demain?plur(demain,"question")+" à revoir demain.":"Rien à revoir demain, sauf de nouvelles questions.")+(serie()>1?" "+serie()+" jours de suite.":"")+'</p>'+
    (rates.length?'<p class="mini">À retenir</p><ol>'+rates.map(x=>'<li>'+esc(x.q.q)+'<span>Votre réponse : '+esc(x.q.opts[x.k])+' · Bonne réponse : <b>'+esc(x.q.opts[x.q.a])+'</b></span></li>').join("")+'</ol>':'')+
    '<div class="ex-actions"><button type="button" class="btn" data-rj="debut">Voir où j\'en suis</button></div></div>';
  host.scrollIntoView({block:"start"});
}
box.addEventListener("click",e=>{const b=e.target.closest("[data-rj]");if(!b)return;if(b.dataset.rj==="go")lancer();else debut();host.scrollIntoView({block:"start"});});
box.addEventListener("change",e=>{if(e.target.name==="rjn"){S.n=+e.target.value;save();debut();}});
EX.jour=debut;
relireAuRetour(KEY,()=>S,x=>{if(!x.i||!x.j)return;S={i:x.i,j:x.j,n:x.n||20};if(box.firstChild&&!box.querySelector(".mc"))debut();window.dispatchEvent(new Event("revision"));});
/* revenir sur l'exercice un autre jour : l'écran de départ se remet à jour */
let ouvert=J();document.addEventListener("visibilitychange",()=>{if(!document.hidden&&J()!==ouvert){ouvert=J();if(box.firstChild&&!box.querySelector(".mc"))debut();window.dispatchEvent(new Event("revision"));}});

/* ---------- la carte de l'accueil (js/accueil.js lui laisse la place) ---------- */
window.REVISION={actif:()=>prochain()!=null,carte(){
  const p=prevu(S.n),s=serie(),su=Q.filter(q=>S.i[q.id]&&S.i[q.id][0]>=3).length;
  return '<div class="panel rj-c"><div><h3>'+(faite()?"Révision du jour : faite":"Révision du jour")+'</h3><p>'+(faite()?"À demain, ou une autre série maintenant.":[p.d?p.d+" à revoir":"",p.nv?plur(p.nv,"nouvelle"):""].filter(Boolean).join(", ")+" : environ "+Math.max(1,Math.round((p.d+p.nv)*15/60))+" minutes.")+
    '</p><p class="bl-note">'+su+' questions sues sur '+Q.length+(s?' · '+plur(s,"jour")+' de suite':'')+'</p></div><a class="btn'+(faite()?" ghost":"")+'" href="#x-jour">'+(faite()?"Encore":"Commencer")+'</a></div>';
},Q,get S(){return S;},prevu,composer,jour:J,delai};
})();
