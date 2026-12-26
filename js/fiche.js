/* ===== Remplir une fiche, pendant le cours =====
   Une fiche par vin, dans l'ordre du papier : les rubriques et les mots viennent de window.FICHE_ANNEE (js/app.js), à
   toucher plutôt qu'à écrire. Deux couches : mon analyse, puis la correction du prof ; l'écart entre les deux montre ce
   que l'on juge toujours trop haut ou trop bas. Les conseils reprennent la carte « Rester cohérent » (#f-coherence).
   Gardé dans ce navigateur, clé « oeno-fiches-v1 » :
   {cur, vins:[{id, d (jour), c (blanc, rosé, rouge), r (région), app, dom, cuv, mil, cep, alc, lieu, gr et gc (deviné à
   l'aveugle), moi:{rubrique:[mots]}, prof:{…}, ar (mes arômes), cor (ceux de la correction), plat, note}]}. */
(function(){
  const box=document.getElementById("ma-fiche"),F=window.FICHE_ANNEE;if(!box||!F)return;
  const E=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const CLE="oeno-fiches-v1",REG=window.REGIONS||[],nomReg=id=>(REG.find(r=>r.id===id)||{n:""}).n;
  const maj=s=>s.charAt(0).toUpperCase()+s.slice(1);

  /* ---- les rubriques ---- */
  const FAC=new Set(["Limpidité","Gaz carbonique"]),ORD=new Set(["Intensité de la robe","Viscosité","Intensité aromatique","Sucrosité","Acidité","Alcool","Tanins","Corps","Persistance","Stade d'évolution","Potentiel de garde","Typicité"]);
  const MAX={"Familles aromatiques":99,"Limpidité":1,"Gaz carbonique":1,"Impression personnelle":1};
  const PARTIES=F.map(([part,l])=>({part,l:l.filter(x=>!/^(Arômes|Accord)/.test(x[0])).map(([n,mots])=>{
    const c=n.match(/^Couleur · (.+)$/),nom=c?"Couleur":n.replace(" (rouge)","");
    return {n:nom,part,pour:c?[c[1]]:nom==="Sucrosité"?["blanc","rosé"]:nom==="Tanins"?["rouge"]:null,mots:mots.split(" – "),ord:ORD.has(nom),max:MAX[nom]||2};
  })}));
  const rubs=v=>PARTIES.flatMap(p=>p.l).filter(r=>!r.pour||r.pour.includes(v.c));
  /* définitions du cours (VOCAB, js/app.js) */
  const DEF={};
  if(typeof VOCAB!=="undefined")VOCAB.forEach(g=>{const n={"Viscosité (les larmes)":"Viscosité","Catégorie aromatique dominante":"Catégorie dominante","Persistance en bouche":"Persistance"}[g.name]||g.name;g.items.forEach(x=>{DEF[n+"|"+x[0].toLowerCase()]=x[1];});});
  const def=(n,m)=>DEF[n+"|"+m]||DEF[n+"|"+m.replace("mais avec","avec")]||(/^(puissant|riche)$/.test(m)?DEF[n+"|puissant ou riche"]:m==="raffiné"?DEF[n+"|grand vin raffiné"]:"")||"";
  /* les arômes de chaque famille (tableau du nez, plus haut dans la page) */
  const FAM={};
  document.querySelectorAll("#f-olfactif .tbl tbody tr").forEach(tr=>{
    const t=tr.querySelector("th").textContent,f=[[/^Fruits/,"fruitée"],[/^Floral/,"florale"],[/^Végétal/,"végétale"],[/^Minéral/,"minérale"],[/^Épices/,"épicée"],[/^Empyr/,"empyreumatique"],[/^Bois/,"boisée"],[/^Animal/,"animale"],[/^Alim/,"alimentaire"],[/^Balsam/,"balsamique"]].find(x=>x[0].test(t));
    if(f)FAM[f[1]]=(FAM[f[1]]||[]).concat(tr.lastElementChild.textContent.split(/,\s*/).map(x=>x.trim().toLowerCase()));
  });

  /* ---- la mémoire ---- */
  let S={cur:"",vins:[]},couche="moi",propre=false,garde=true;
  try{const x=JSON.parse(localStorage.getItem(CLE)||"null");if(x&&Array.isArray(x.vins))S=x;}catch(e){}
  const save=()=>{try{localStorage.setItem(CLE,JSON.stringify(S));garde=true;}catch(e){garde=false;}window.dispatchEvent(new Event("oeno-fiches"));};
  const jourDe=t=>{const d=t?new Date(t):new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");};
  const dit=j=>{const p=j.split("-").map(Number);return new Date(p[0],p[1]-1,p[2]).toLocaleDateString("fr-BE",{weekday:"long",day:"numeric",month:"long"});};
  const cur=()=>S.vins.find(v=>v.id===S.cur),soir=j=>S.vins.filter(v=>v.d===j);
  const nouveau=(c)=>{const j=jourDe(),av=soir(j).pop();const v={id:Date.now().toString(36)+S.vins.length,d:j,c:c||(av?av.c:"blanc"),r:av?av.r:"",moi:{},prof:{}};S.vins.push(v);S.cur=v.id;couche="moi";propre=false;save();return v;};

  /* ---- lire une fiche ---- */
  const finale=(v,n)=>(v.prof[n]&&v.prof[n].length?v.prof[n]:v.moi[n])||[];   /* la correction l'emporte sur mon analyse */
  const texte=(r,m)=>r.ord&&m.length===2?m.join(" à "):m.join(", ");
  const nom=v=>[v.dom,v.cuv&&"« "+v.cuv+" »"].filter(Boolean).join(", ")||v.app||"";
  const court=v=>{const n=v.dom||v.app||"";return n.length>19?n.slice(0,18).trim()+"…":n;};
  const titre=v=>[nom(v)||maj(v.c)+" sans nom",v.mil].filter(Boolean).join(" ");
  const manque=v=>{
    const l=rubs(v).filter(r=>!FAC.has(r.n)&&!finale(v,r.n).length).map(r=>r.n.toLowerCase());
    if(!(v.ar||v.cor))l.splice(Math.max(0,l.findIndex(x=>/^sucrosité|^acidité/.test(x))),0,"arômes");
    if(!v.plat)l.push("accord mets-vin");
    [["r","région"],["app","appellation"],["dom","domaine"],["cep","cépage"]].forEach(x=>{if(!v[x[0]])l.push(x[1]);});
    return l;
  };

  /* ---- les conseils : la carte « Rester cohérent », en questions ----
     Une hésitation (« frais à nerveux ») suffit dès qu'un des deux mots convient. */
  function conseils(v,lire){
    const g=n=>lire(v,n),l=[],ajoute=(r,t)=>l.push({r,t}),tous=(n,m)=>g(n).length>0&&g(n).every(x=>m.includes(x)),un=(n,m)=>g(n).some(x=>m.includes(x)),dit=n=>g(n).length>0;
    if(tous("Intensité aromatique",["moyennement aromatique","très aromatique"])&&tous("Bouquet",["fermé","discret"]))ajoute("Bouquet","Un nez moyennement ou très aromatique va avec un bouquet <b>ouvert</b> (prof).");
    if(tous("Intensité aromatique",["faiblement aromatique"])&&tous("Bouquet",["marqué par l'élevage"]))ajoute("Bouquet","Un nez faible n'est pas « marqué par l'élevage » : le bois s'y sentirait.");
    const C={"léger":["décharné","mince"],"modéré":["mince","rond","ferme"],"généreux":["rond","ferme"],"corsé":["volumineux"],"capiteux":["volumineux","musclé"]};
    const blancTrop=v.c==="blanc"&&tous("Corps",["ferme","volumineux","musclé"]);
    if(blancTrop&&!un("Alcool",["corsé","capiteux"]))ajoute("Corps","Un blanc n'est ni ferme, ni volumineux, ni musclé (prof).");
    else if(dit("Alcool")&&dit("Corps")&&!g("Alcool").some(a=>g("Corps").some(c=>C[a].includes(c)))){const a=g("Alcool")[g("Alcool").length-1];ajoute("Corps","Alcool « "+a+" » va d'habitude avec un corps <b>"+C[a].join("</b> ou <b>")+"</b>.");}
    if(tous("Tanins",["présent","astringent"])&&tous("Corps",["décharné","mince","rond"]))ajoute("Corps","Des tanins présents donnent un corps <b>ferme</b>.");
    if(tous("Tanins",["fondu"])&&tous("Corps",["ferme"]))ajoute("Corps","« Ferme » vient des tanins et de l'acidité : avec des tanins fondus, plutôt <b>rond</b>.");
    if(tous("Viscosité",["grasse"])&&tous("Alcool",["léger","modéré"]))ajoute("Alcool","Des larmes grasses vont avec un alcool <b>généreux</b> ou plus.");
    if(tous("Viscosité",["faible"])&&tous("Alcool",["généreux","corsé","capiteux"]))ajoute("Alcool","Des larmes faibles vont avec un alcool <b>léger</b> ou <b>modéré</b>.");
    const q="Prédominance de l'équilibre";
    if(tous(q,["alcool"])&&tous("Alcool",["léger","modéré"]))ajoute("Prédominance de l'équilibre","Si l'alcool domine, il est <b>généreux</b> ou plus.");
    if(tous(q,["tanins"])&&tous("Tanins",["fondu","savoureux"]))ajoute("Prédominance de l'équilibre","Si les tanins dominent, ils sont <b>présents</b> ou <b>astringents</b>.");
    if(tous(q,["acidité"])&&tous("Acidité",["souple","frais"]))ajoute("Prédominance de l'équilibre","Si l'acidité domine, elle est <b>nerveuse</b> ou <b>verte</b>.");
    if(tous(q,["sucrosité"])&&tous("Sucrosité",["extra sec","sec"]))ajoute("Prédominance de l'équilibre","Si la sucrosité domine, le vin est au moins <b>demi-sec</b>.");
    if(tous("Couleur",["orange","brique"])&&v.c==="rouge"&&tous("Stade d'évolution",["s'ouvre","fermé"]))ajoute("Stade d'évolution","Une robe orange ou brique est celle d'un vin <b>évolué</b>.");
    if(tous("Couleur",["reflet violacé"])&&tous("Stade d'évolution",["passé"]))ajoute("Stade d'évolution","Une robe violacée est celle d'un vin <b>jeune</b>.");
    if(tous("Couleur",["ambré"])&&tous("Sucrosité",["extra sec","sec"])&&tous("Stade d'évolution",["s'ouvre","fermé","épanoui"]))ajoute("Stade d'évolution","Un blanc ambré est <b>liquoreux</b> ou <b>très évolué</b>.");
    const st=(b,s,t)=>{if(tous("Bouquet",b)&&dit("Stade d'évolution")&&!un("Stade d'évolution",s))ajoute("Stade d'évolution",t);};
    st(["fermé"],["fermé"],"Bouquet fermé : le stade est <b>fermé</b> aussi.");
    st(["ouvert"],["épanoui","s'ouvre","fragile"],"Bouquet ouvert : le vin <b>s'ouvre</b> ou il est <b>épanoui</b>.");
    st(["oxydé"],["passé"],"Bouquet oxydé : le vin est <b>passé</b>.");
    const G={"passé":["trop évolué"],"fragile":["à boire rapidement","à boire dans l'année"],"épanoui":["à boire dans l'année","à boire dans 2/3 ans"],"s'ouvre":["à boire dans 2/3 ans","attendre 4/5 ans"],"fermé":["attendre 4/5 ans"]};
    if(dit("Stade d'évolution")&&dit("Potentiel de garde")&&!g("Stade d'évolution").some(s=>g("Potentiel de garde").some(p=>G[s].includes(p)))){const s=g("Stade d'évolution")[0];ajoute("Potentiel de garde","Un vin « "+s+" » : <b>"+G[s].join("</b> ou <b>")+"</b>.");}
    return l;
  }

  /* ---- mes écarts avec le prof ---- */
  const moyenne=(r,m)=>m.reduce((s,x)=>s+r.mots.indexOf(x),0)/m.length;
  function ecarts(){
    const l=[];let n=0;
    PARTIES.flatMap(p=>p.l).filter(r=>["Intensité de la robe","Intensité aromatique","Sucrosité","Acidité","Alcool","Tanins","Corps","Persistance"].includes(r.n)).forEach(r=>{
      let t=0,plus=0,moins=0;
      S.vins.forEach(v=>{const a=v.moi[r.n],b=v.prof[r.n];if(!a||!a.length||!b||!b.length)return;t++;const d=moyenne(r,a)-moyenne(r,b);if(d>0)plus++;else if(d<0)moins++;});
      n=Math.max(n,t);if(t)l.push({n:r.n,t,plus,moins,juste:t-plus-moins});
    });
    const dev=S.vins.filter(v=>v.gr&&v.r),bon=dev.filter(v=>v.gr===v.r).length;
    return {n,l,dev:dev.length,bon};
  }

  /* ---- ce que l'on emporte ---- */
  const etiquette=v=>[maj(v.c),nomReg(v.r),v.app,v.dom,v.cuv&&"« "+v.cuv+" »",v.mil,v.cep,v.alc,v.lieu].filter(Boolean).join(" · ");
  function lignes(v){
    const out=[["","Étiquette",etiquette(v)]];
    PARTIES.forEach(p=>{
      p.l.filter(r=>!r.pour||r.pour.includes(v.c)).forEach(r=>{const f=finale(v,r.n);if(f.length||!FAC.has(r.n))out.push([p.part,r.n,texte(r,f),v.prof[r.n]&&v.prof[r.n].length&&v.moi[r.n]&&v.moi[r.n].length&&texte(r,v.prof[r.n])!==texte(r,v.moi[r.n])?texte(r,v.moi[r.n]):""]);});
      if(p.part==="Analyse olfactive"){out.push([p.part,"Mes arômes",v.ar||""]);out.push([p.part,"Arômes de la correction",v.cor||""]);}
    });
    out.push(["Évaluation du vin","Accord mets-vin",v.plat||""]);if(v.note)out.push(["Évaluation du vin","Note",v.note]);
    return out;
  }
  const enTexte=v=>titre(v)+"\n"+lignes(v).filter(x=>x[2]).map(x=>x[1]+" : "+x[2]+(x[3]?" (j'avais mis : "+x[3]+")":"")).join("\n");
  const pourClaude=j=>"Mes fiches de dégustation du "+dit(j)+", remplies pendant le cours avec le site.\n\n"+
    "À faire dans le dépôt revisions-oenologie : un <article class=\"wine dg\"> par vin dans #degustations, sur le modèle des fiches déjà là, dans le bloc de la région. Vérifier chaque vin en ligne. "+
    "N'invente rien : ce qui manque ici reste absent, et ce qui paraît faux est à me demander. « J'avais mis » est mon analyse ; l'autre valeur est la correction du prof.\n\n"+
    soir(j).map((v,k)=>(k+1)+" · "+enTexte(v)).join("\n\n");

  /* ---- l'écran ---- */
  const puce=(m,on,moi,data)=>'<button type="button" aria-pressed="'+on+'"'+(moi?' class="fi-moi"':'')+' '+data+'="'+E(m)+'">'+E(m)+'</button>';
  function rangee(v,r){
    const sel=v[couche][r.n]||[],moi=couche==="prof"?v.moi[r.n]||[]:[];
    const d=sel.length&&sel.length<3?sel.map(m=>def(r.n,m)&&(sel.length>1?"<b>"+E(maj(m))+"</b> : ":"")+E(def(r.n,m))).filter(Boolean).join(" "):"";
    let h='<div class="fi-r" data-rub="'+E(r.n)+'"><p class="fi-n"><b>'+E(r.n)+'</b>'+(FAC.has(r.n)?' <small>s\'il y en a</small>':r.n==="Familles aromatiques"?' <small>autant qu\'il en faut</small>':'')+
      (r.mots.some(m=>def(r.n,m))?'<button type="button" class="fi-aide" data-aide aria-label="Définitions : '+E(r.n)+'">?</button>':'')+'</p><p class="fi-mots">'+r.mots.map(m=>puce(m,sel.includes(m),moi.includes(m),"data-m")).join("")+'</p>'+(d?'<p class="fi-def">'+d+'</p>':'')+'<p class="fi-alerte" data-alerte></p>';
    if(r.n==="Familles aromatiques"){
      const ch=couche==="prof"?"cor":"ar",mis=liste(v[ch]);
      h+=(couche==="prof"&&v.ar?'<p class="fi-def"><b>Mes arômes</b> : '+E(v.ar)+'</p>':'')+
        '<label class="fi-champ">'+(couche==="prof"?"Les arômes de la correction":"Mes arômes")+'<textarea data-c="'+ch+'" rows="2" placeholder="'+(couche==="prof"?"Ce que le prof a senti":"Avec mes mots, ou en touchant ci-dessous")+'">'+E(v[ch]||"")+'</textarea></label>'+
        sel.filter(f=>FAM[f]).map(f=>'<p class="fi-ar"><small>'+E(f)+'</small> '+FAM[f].map(a=>puce(a,mis.includes(a),false,"data-ar")).join("")+'</p>').join("");
    }
    return h+'</div>';
  }
  const liste=t=>String(t||"").split(/\s*,\s*/).map(x=>x.trim().toLowerCase()).filter(Boolean);
  const champ=(v,k,l,plus)=>'<label class="fi-champ">'+l+'<input type="text" data-c="'+k+'" value="'+E(v[k]||"")+'" autocomplete="off" '+(plus||"")+'></label>';
  const choixReg=(v,k,l)=>'<label class="fi-champ">'+l+'<select data-c="'+k+'"><option value="">?</option>'+REG.map(r=>'<option value="'+r.id+'"'+(v[k]===r.id?' selected':'')+'>'+E(r.n)+'</option>').join("")+'</select></label>';

  /* ce qui vaut pour cette fiche : pas de tanins restés d'une fiche passée de rouge à blanc */
  const mesConseils=v=>{const ici=new Set(rubs(v).map(r=>r.n));return conseils(v,(x,n)=>ici.has(n)?finale(x,n):[]);};
  function bilan(v){
    const m=manque(v),c=mesConseils(v);
    return (c.length?'<div class="fi-conseils"><p class="label">À relire</p><ul>'+c.map(x=>'<li>'+x.t+'</li>').join("")+'</ul><p class="muted"><a href="#f-coherence">Les règles de cohérence</a> : des repères, pas des interdits.</p></div>':'')+
      '<p class="fi-manque">'+(m.length?'<b>Il manque</b> '+E(m.slice(0,6).join(", "))+(m.length>6?" et "+(m.length-6)+" autres rubriques":"")+'.':'<b class="ok">Fiche complète.</b> Elle peut être recopiée sur le papier du cours.')+'</p>'+
      (garde?'':'<p class="fi-manque"><b class="warn">Ce navigateur ne garde rien</b> : copie tes fiches avant de quitter la page.</p>');
  }
  function auPropre(v){
    let p="";
    return '<div class="fi-propre"><h3>'+E(titre(v))+'</h3>'+lignes(v).map(x=>{const t=x[0]!==p&&x[0]?'<p class="kicker">'+E(x[0])+'</p>':'';p=x[0]||p;
      return t+'<p><span>'+E(x[1])+'</span> '+(x[2]?'<b>'+E(x[2])+'</b>':'<i class="muted">à remplir</i>')+(x[3]?' <small class="muted">tu avais mis : '+E(x[3])+'</small>':'')+'</p>';}).join("")+'</div>';
  }
  function mesEcarts(){
    const e=ecarts();if(e.n<3&&e.dev<3)return "";
    const l=e.l.filter(x=>x.t>=3),bi=l.filter(x=>Math.max(x.plus,x.moins)>=2&&Math.max(x.plus,x.moins)>2*Math.min(x.plus,x.moins));
    const ok=l.filter(x=>x.juste===x.t||(x.juste/x.t>=.8&&!bi.includes(x)));
    return '<div class="retenir"><p class="label">Le prof et toi</p>'+
      (e.dev>=3?'<p>À l\'aveugle, tu as trouvé la région <b>'+e.bon+' fois sur '+e.dev+'</b>.</p>':'')+
      bi.map(x=>'<p><b>'+E(x.n)+'</b> : tu mets souvent '+(x.plus>x.moins?"plus haut":"plus bas")+' que le prof ('+Math.max(x.plus,x.moins)+' vins sur '+x.t+').</p>').join("")+
      (ok.length?'<p>Tu tombes juste presque toujours : '+E(ok.map(x=>x.n.toLowerCase()).join(", "))+'.</p>':'')+'</div>';
  }
  const TETE='<header class="sec-head"><p class="kicker">Pendant le cours</p><h2>Remplir une fiche</h2><p class="sub">Un vin, une fiche, dans l\'ordre du papier : tu touches les mots, tu vérifies la cohérence, puis tu recopies. Tout reste dans ce navigateur.</p></header>';
  function rendre(){
    const v=cur();
    if(!v){box.innerHTML=TETE+'<p class="prose">Le premier vin de la soirée est :</p><p class="fi-mots fi-debut">'+["blanc","rosé","rouge"].map(c=>'<button type="button" data-creer="'+c+'">'+maj(c)+'</button>').join("")+'</p>';return;}
    const ce=soir(v.d),jours=[...new Set(S.vins.map(x=>x.d))].sort().reverse(),autres=jours.filter(j=>j!==v.d),auj=v.d===jourDe();
    let h=TETE+'<p class="fi-vins" role="group" aria-label="Vins du '+E(dit(v.d))+'">'+ce.map((x,k)=>'<button type="button" data-vin="'+x.id+'" aria-pressed="'+(x===v)+'"><i style="--c:'+({blanc:"#EDD67E","rosé":"#F1B3BC",rouge:"#7A1530"}[x.c])+'"></i>'+(k+1)+(court(x)?' · '+E(court(x)):'')+'</button>').join("")+'</p>'+(auj?'':'<p class="muted">Fiches du '+E(dit(v.d))+'.</p>')+
      '<p class="fi-mots fi-couleur">'+["blanc","rosé","rouge"].map(c=>'<button type="button" data-couleur="'+c+'" aria-pressed="'+(v.c===c)+'">'+maj(c)+'</button>').join("")+'</p>'+
      '<p class="fi-couches" role="group" aria-label="Qui parle"><button type="button" data-couche="moi" aria-pressed="'+(couche==="moi")+'">Mon analyse</button><button type="button" data-couche="prof" aria-pressed="'+(couche==="prof")+'">Correction du prof</button></p>'+
      (couche==="prof"?'<p class="muted fi-mode">Tes choix sont en pointillés. Touche ce que le prof corrige, puis <button type="button" class="fi-lien" data-pareil>le reste est bon</button>.</p>':'');
    PARTIES.forEach((p,k)=>{
      h+='<div class="fi-part"><h3><span class="kicker">'+(k+1)+'</span> '+E(p.part)+'</h3>'+p.l.filter(r=>!r.pour||r.pour.includes(v.c)).map(r=>rangee(v,r)).join("");
      if(p.part==="Analyse gustative"&&couche==="moi")h+='<div class="fi-devine"><p class="label">À l\'aveugle, avant de voir l\'étiquette</p><div class="fi-grille">'+choixReg(v,"gr","Je dis, la région")+champ(v,"gc","Je dis, le cépage")+'</div><p class="fi-verdict">'+verdict(v)+'</p></div>';
      if(p.part==="Évaluation du vin")h+=champ(v,"plat","Accord mets-vin",'list="fi-plats"')+'<datalist id="fi-plats">'+((window.YEAR&&YEAR.modules[0]&&YEAR.modules[0].mets)||[]).map(x=>'<option value="'+E(x)+'">').join("")+'</datalist><label class="fi-champ">Note libre<textarea data-c="note" rows="2">'+E(v.note||"")+'</textarea></label>';
      h+='</div>';
    });
    h+='<div class="fi-part"><h3><span class="kicker">5</span> L\'étiquette</h3><div class="fi-grille">'+choixReg(v,"r","Région")+champ(v,"app","Appellation")+champ(v,"dom","Domaine")+champ(v,"cuv","Cuvée")+champ(v,"mil","Millésime",'inputmode="numeric"')+champ(v,"cep","Cépages")+champ(v,"alc","Alcool",'placeholder="13 %"')+champ(v,"lieu","Prix et lieu d\'achat")+'</div></div>'+
      '<div class="fi-bilan" aria-live="polite">'+bilan(v)+'</div>'+
      '<p class="fi-actions"><button type="button" class="btn" data-suivant>'+(auj?"Vin suivant":"Nouvelle soirée")+'</button><button type="button" class="btn ghost" data-propre>'+(propre?"Refermer":"Voir au propre")+'</button><button type="button" class="btn ghost" data-copier>Copier cette fiche</button><button type="button" class="btn ghost" data-claude>Copier pour Claude'+(ce.length>1?" ("+ce.length+" vins)":"")+'</button><button type="button" class="fi-lien" data-retirer>Retirer ce vin</button></p><p class="fi-dit" role="status"></p>'+
      '<div class="fi-lu">'+(propre?auPropre(v):'')+'</div>'+mesEcarts()+
      (autres.length?'<p class="label">Les autres soirées</p><p class="fi-vins">'+autres.map(j=>'<button type="button" data-vin="'+soir(j)[0].id+'">'+E(dit(j))+' · '+soir(j).length+' vin'+(soir(j).length>1?"s":"")+'</button>').join("")+'</p>':'');
    box.innerHTML=h;alertes(v);
  }
  const verdict=v=>!v.gr||!v.r?"":v.gr===v.r?'<b class="ok">Région trouvée.</b>':'C\'était '+E(nomReg(v.r))+'.';
  /* le conseil s'affiche tout de suite sous la rubrique, et tous ensemble en bas de la fiche */
  const alertes=v=>{const c=mesConseils(v);box.querySelectorAll("[data-alerte]").forEach(p=>{const t=c.filter(x=>x.r===p.closest("[data-rub]").dataset.rub).map(x=>x.t).join(" ");if(p.innerHTML!==t)p.innerHTML=t;});};
  const refaire=v=>{alertes(v);const b=box.querySelector(".fi-bilan");if(b)b.innerHTML=bilan(v);const l=box.querySelector(".fi-lu");if(l)l.innerHTML=propre?auPropre(v):"";const d=box.querySelector(".fi-verdict");if(d)d.innerHTML=verdict(v);};
  const dire=t=>{const p=box.querySelector(".fi-dit");if(p){p.textContent=t;clearTimeout(dire.t);dire.t=setTimeout(()=>{p.textContent="";},5000);}};
  const copier=(t,ok)=>{const f=()=>{const a=document.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0";document.body.append(a);a.select();let r=false;try{r=document.execCommand("copy");}catch(e){}a.remove();dire(r?ok:"La copie n'a pas marché sur ce navigateur.");};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(()=>dire(ok),f);else f();};
  /* un mot touché : retiré s'il y était ; sur une échelle, deux mots voisins valent une hésitation (« frais à nerveux »), sinon on remplace */
  function toucher(r,sel,m){
    if(sel.includes(m))return sel.filter(x=>x!==m);
    if(r.max>2)return r.mots.filter(x=>x===m||sel.includes(x));
    if(r.max===1)return [m];
    if(r.ord)return sel.length===1&&Math.abs(r.mots.indexOf(sel[0])-r.mots.indexOf(m))===1?r.mots.filter(x=>x===m||x===sel[0]):[m];
    return sel.length<2?sel.concat(m):[m];
  }

  box.addEventListener("click",e=>{
    const b=e.target.closest("button");if(!b)return;const d=b.dataset;let v=cur();
    if(d.creer){nouveau(d.creer);rendre();return;}
    if("suivant" in d){nouveau();rendre();box.scrollIntoView();return;}
    if(d.vin){S.cur=d.vin;couche="moi";propre=false;save();rendre();box.scrollIntoView();return;}
    if(!v)return;
    const li=b.closest("[data-rub]"),r=li&&rubs(v).find(x=>x.n===li.dataset.rub);
    const redessine=()=>{const t=document.createElement("div");t.innerHTML=rangee(v,r);li.replaceWith(t.firstChild);refaire(v);};
    if(d.m){v[couche][r.n]=toucher(r,v[couche][r.n]||[],d.m);save();redessine();const n=box.querySelector('[data-rub="'+r.n+'"] [data-m="'+d.m+'"]');if(n)n.focus({preventScroll:true});}
    else if(d.ar){const ch=couche==="prof"?"cor":"ar",l=liste(v[ch]);v[ch]=(l.includes(d.ar)?String(v[ch]).split(/\s*,\s*/).filter(x=>x.trim().toLowerCase()!==d.ar):String(v[ch]||"").split(/\s*,\s*/).filter(Boolean).concat(d.ar)).join(", ");save();redessine();}
    else if("aide" in d){const p=li.querySelector(".fi-defs");if(p)p.remove();else li.querySelector(".fi-mots").insertAdjacentHTML("afterend",'<ul class="fi-defs">'+r.mots.filter(m=>def(r.n,m)).map(m=>'<li><b>'+E(maj(m))+'</b> : '+E(def(r.n,m))+'</li>').join("")+'</ul>');}
    else if(d.couleur){v.c=d.couleur;["moi","prof"].forEach(k=>{delete v[k].Couleur;});save();rendre();}
    else if(d.couche){couche=d.couche;const y=scrollY;rendre();scrollTo(0,y);}
    else if("pareil" in d){rubs(v).forEach(x=>{if(!(v.prof[x.n]||[]).length&&(v.moi[x.n]||[]).length)v.prof[x.n]=v.moi[x.n].slice();});save();rendre();dire("Le reste de ton analyse est validé.");}
    else if("propre" in d){propre=!propre;b.textContent=propre?"Refermer":"Voir au propre";refaire(v);}
    else if("copier" in d)copier(enTexte(v),"Fiche copiée.");
    else if("claude" in d)copier(pourClaude(v.d),"Copié : à coller dans une conversation avec Claude.");
    else if("retirer" in d){
      if(!("sur" in d)){d.sur="";b.textContent="Toucher encore pour retirer";return;}
      const k=S.vins.indexOf(v);S.vins.splice(k,1);const reste=soir(v.d);S.cur=(reste[reste.length-1]||S.vins[S.vins.length-1]||{id:""}).id;save();rendre();
      box.querySelector(".sec-head").insertAdjacentHTML("afterend",'<p class="fi-manque">Vin retiré. <button type="button" class="fi-lien" data-remettre>Le remettre</button></p>');
      box.querySelector("[data-remettre]").onclick=ev=>{ev.stopPropagation();S.vins.splice(k,0,v);S.cur=v.id;save();rendre();};
    }
  });
  const ecrire=e=>{const k=e.target.dataset&&e.target.dataset.c,v=cur();if(!k||!v)return;v[k]=e.target.value.trim();save();refaire(v);
    if(k==="ar"||k==="cor"){const l=liste(v[k]);box.querySelectorAll("[data-ar]").forEach(b=>b.setAttribute("aria-pressed",l.includes(b.dataset.ar)));}
    if(k==="dom"||k==="app"){const b=box.querySelector('[data-vin="'+v.id+'"]');if(b)b.lastChild.textContent=(soir(v.d).indexOf(v)+1)+(court(v)?" · "+court(v):"");}};
  box.addEventListener("input",ecrire);
  addEventListener("storage",e=>{if(e.key===CLE&&!box.contains(document.activeElement)){try{const x=JSON.parse(e.newValue||"null");if(x&&Array.isArray(x.vins)){S=x;rendre();}}catch(err){}}});
  if(S.vins.length&&!cur())S.cur=S.vins[S.vins.length-1].id;
  rendre();

  /* ---- ce que disent les fiches déjà recopiées (sous la fiche express de l'examen) ---- */
  (function(){
    const h=document.getElementById("fx-freq");if(!h)return;
    const Q=[["Nez",[["faible",/faiblement/],["moyen",/moyennement/],["très aromatique",/très aromatique/]],"Nez"],["Douceur, un blanc",[["sec",/(^|· |à )sec\b/],["demi-sec",/demi-sec/],["moelleux",/moelleux/],["liquoreux",/liquoreux/]],"Bouche","blanc"],
      ["Tanin, un rouge",[["fondu",/fondus?/],["savoureux",/savoureux/],["présent",/présents?/],["astringent",/astringents?/]],"Bouche","rouge"],["Acidité",[["souple",/souple/],["frais",/\bfrais/],["nerveux",/nerveux/],["vert",/\bvert\b/]],"Bouche"],["Corps",[["mince",/mince/],["rond",/\brond\b/],["ferme",/ferme(?! et)/],["volumineux",/volumineux/]],"Bouche"]];
    const vins=[...document.querySelectorAll("#degustations article.wine")].map(a=>{const o={rouge:/^\s*Rouge/i.test((a.querySelector(".dg-meta")||{textContent:""}).textContent)};a.querySelectorAll("dt").forEach(t=>{o[t.textContent.trim()]=t.nextElementSibling.textContent.toLowerCase();});return o;});
    const top=[];
    const l=Q.map(([n,mots,dt,c])=>{
      const t=vins.filter(v=>v[dt]&&(!c||(c==="rouge")===v.rouge)&&mots.some(m=>m[1].test(dt==="Bouche"&&n!=="Douceur, un blanc"&&n!=="Tanin, un rouge"?v[dt].replace(/tanins[^·]*/g,""):v[dt])));
      const k=mots.map(m=>[m[0],t.filter(v=>m[1].test(n==="Acidité"||n==="Corps"?v[dt].replace(/tanins[^·]*/g,""):v[dt])).length]);
      if(!t.length)return "";const best=k.slice().sort((a,b)=>b[1]-a[1])[0];top.push(best[0]);
      return '<div class="scale-row"><span class="sr-l">'+E(n)+'</span><span class="sr-v">'+k.map(x=>'<span class="fq'+(x===best||x[0]===best[0]?" fq-1":"")+'" style="--p:'+Math.round(100*x[1]/t.length)+'%">'+E(x[0])+' <b>'+x[1]+'</b></span>').join("")+'<small class="muted">sur '+t.length+'</small></span></div>';
    }).join("");
    if(l)h.innerHTML='<h3>Dans tes fiches, le mot qui revient</h3>'+l+'<p class="more-hint">Une hésitation (« frais à nerveux ») compte pour les deux mots. Dans le doute, le plus fréquent d\'abord : <b>'+E(top.join(", "))+'</b>. Les vins doux (SGN, VDN) font exception.</p>';
  })();

  window.FICHES={conseils,finale,manque,rubs,toucher,ecarts,pourClaude,enTexte,titre,complete:r=>S.vins.filter(v=>v.r===r&&!manque(v).length),get S(){return S;}};
})();
