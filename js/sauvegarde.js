/* ===== Garder une copie, ou passer sur un autre appareil =====
   Tout ce que le site retient est dans ce navigateur. Un petit fichier texte l'emporte : à garder, ou à ouvrir sur l'autre appareil.
   Reprendre un fichier remplace ce qui est ici, après confirmation ; l'état d'avant reste sous « oeno-avant » pour revenir en arrière. */
(function(){
  const dash=document.getElementById("dash");if(!dash)return;
  const CLES=["oeno-jour-v1","oeno-blanc-v1","oeno-fiches-v1","oeno-suivi-v1","oeno-revision-v1"];
  const lire=()=>{const d={};CLES.forEach(k=>{try{const x=JSON.parse(localStorage.getItem(k)||"null");if(x&&typeof x==="object")d[k]=x;}catch(e){}});return d;};
  const n=(x,m)=>x+" "+m+(x>1?"s":"");
  const resume=d=>{
    const j=d["oeno-jour-v1"],b=d["oeno-blanc-v1"],f=d["oeno-fiches-v1"],c=[d["oeno-suivi-v1"],d["oeno-revision-v1"]].reduce((t,o)=>t+Object.values(o||{}).filter(v=>v===true).length,0);
    const l=[[Object.values(j&&j.j||{}).reduce((t,x)=>t+(x[0]||0),0),"réponse"],[(b&&b.hist||[]).length,"examen blanc"],[(f&&f.vins||[]).length,"fiche"],[c,"case cochée"]].filter(x=>x[0]);
    return l.map(x=>x[1]==="examen blanc"&&x[0]>1?x[0]+" examens blancs":x[1]==="case cochée"&&x[0]>1?x[0]+" cases cochées":n(x[0],x[1])).join(", ")||"rien pour l'instant";
  };
  const ecrire=d=>CLES.forEach(k=>{if(d[k])localStorage.setItem(k,JSON.stringify(d[k]));else localStorage.removeItem(k);});
  const s=document.createElement("section");s.id="ac-copie";dash.append(s);
  let attente=null;
  function rendre(mot){
    let avant=null;try{avant=JSON.parse(localStorage.getItem("oeno-avant")||"null");}catch(e){}
    s.innerHTML='<header class="sec-head"><p class="kicker">Tout est dans ce navigateur</p><h2>Garder une copie</h2><p class="sub">Un petit fichier garde tes révisions, tes examens blancs, tes fiches et tes cases. Il sert aussi à passer du téléphone à l\'ordinateur.</p></header>'+
      '<p>Ici : <b data-ici></b>.</p>'+
      (attente?'<div class="retenir"><p>Le fichier du '+attente.le+' contient : <b>'+attente.r+'</b>. Il remplacera ce qui est ici.</p><p class="ac-actions"><button type="button" class="btn" data-oui>Remplacer</button><button type="button" class="btn ghost" data-non>Laisser comme c\'est</button></p></div>':
      '<p class="ac-actions"><button type="button" class="btn" data-garder>Enregistrer le fichier</button><label class="btn ghost ac-fichier">Reprendre un fichier<input type="file" accept=".txt,.json,text/plain,application/json"></label></p>')+
      '<p class="more-hint" role="status">'+(mot||"")+(avant&&!attente?' <button type="button" class="fi-lien" data-avant>Revenir à l\'état d\'avant la dernière reprise</button>':'')+'</p>';
    s.querySelector("[data-ici]").textContent=resume(lire());
  }
  const jour=d=>d.toLocaleDateString("fr-BE",{day:"numeric",month:"long",year:"numeric"});
  async function garder(){
    const d=new Date(),nom="oenologie-"+d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")+".txt";
    const f=new File([JSON.stringify({site:"revisions-oenologie",le:d.toISOString(),d:lire()})],nom,{type:"text/plain"});
    if(matchMedia("(pointer:coarse)").matches&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:"Révisions d'œnologie"});return;}catch(e){if(e.name==="AbortError")return;}}
    const a=document.createElement("a");a.href=URL.createObjectURL(f);a.download=nom;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
    rendre("Fichier « "+nom+" » enregistré.");
  }
  s.addEventListener("click",e=>{
    const b=e.target.closest("button");if(!b)return;
    try{
      if("garder" in b.dataset)garder();
      else if("non" in b.dataset){attente=null;rendre();}
      else if("oui" in b.dataset){localStorage.setItem("oeno-avant",JSON.stringify(lire()));ecrire(attente.d);location.reload();}
      else if("avant" in b.dataset){const x=JSON.parse(localStorage.getItem("oeno-avant"));ecrire(x);localStorage.removeItem("oeno-avant");location.reload();}
    }catch(err){attente=null;rendre("Ce navigateur ne permet pas de garder des données.");}
  });
  s.addEventListener("change",async e=>{
    const f=e.target.files&&e.target.files[0];if(!f)return;
    try{
      const x=JSON.parse(await f.text());if(x.site!=="revisions-oenologie"||!x.d||typeof x.d!=="object")throw 0;
      const d={};CLES.forEach(k=>{if(x.d[k]&&typeof x.d[k]==="object")d[k]=x.d[k];});
      attente={d,r:resume(d),le:jour(new Date(x.le))};rendre();s.querySelector("[data-oui]").focus();
    }catch(err){attente=null;rendre("Ce fichier ne vient pas de ce site.");}
  });
  ["revision","oeno-fiches"].forEach(v=>window.addEventListener(v,()=>{const i=s.querySelector("[data-ici]");if(i)i.textContent=resume(lire());}));
  rendre();
})();
