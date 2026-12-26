/* ===== Examen blanc du module France 1 =====
   Le format donné par le prof (voir « Les épreuves de l'examen » sur l'accueil), avec un chrono et une copie corrigée :
     · Étiquettes : cinq étiquettes, /20 chacune (région 3, niveau 4, vinification 4, cépages 4, question 5) ;
     · Dégustation à l'aveugle : cinq vins, /20 chacun (région 5, cépage 5, cinq cases de la fiche express à 2 points) ;
     · Accords : un plat de la liste officielle pour chacun de ces cinq vins, /20 chacun.
   Les étiquettes viennent d'AL_LBL (js/app.js) et de FR1 (js/exercices-france1.js) ; les vins sont dans VINS, ci-dessous.

   Ajouter un vin goûté en classe : une entrée dans VINS.
     id   identifiant unique, jamais réutilisé
     r    région : al, bo, rh, pr, la
     n    le vin · d  d'où viennent les cases · f  bloc des vins dégustés (facultatif)
     t    b (blanc), g (rosé) ou r (rouge) · c  couleur « r,v,b » du verre dessiné
     o z b  œil, nez, bouche : ce que l'on perçoit, SANS les mots des cases (« on lit au travers », pas « pâle »)
     h    indice écrit pour cet examen blanc, pas une phrase du prof (facultatif)
     v    cases justes : rob, nez, dt (douceur d'un blanc ou d'un rosé, tanin d'un rouge), aci, cor ; plusieurs valeurs = toutes acceptées
     cp   cépages acceptés, le prédominant d'abord · st  style, pour juger un autre plat défendable
     pl   plats justes (clés de PLATS) · pc  1 si l'accord vient du cours, 0 s'il est déduit · x  commentaire de la correction

   La copie en cours, les notes et les tirages déjà vus restent dans ce navigateur, clé « oeno-blanc-v1 ». */
(function(){
const host=document.getElementById("x-blanc");
if(!host||!window.FR1||!window.YEAR)return;

/* ---------- données : régions, listes de choix ---------- */
const REG=[["al","Alsace","alsace"],["bo","Bourgogne et Beaujolais","bourgogne"],["rh","Vallée du Rhône","rhone"],["pr","Provence et Corse","provence"],["la","Languedoc-Roussillon","languedoc"]];
const nomReg=k=>(REG.find(r=>r[0]===k)||["",""])[1];
const LBL={al:AL_LBL},SUB={al:["Haut-Rhin","Bas-Rhin","Toute l'Alsace (AOP régionale)"]};
FR1.forEach(R=>{LBL[R.k]=R.lbl;SUB[R.k]=R.sub;});
const NIV=["AOP Régionale","AOP Sous-régionale","AOP Communale","AOP 1er Cru","AOP Grand Cru","IGP","Vin de France"];
const VIN=["Pressurage direct","Rouge classique","Saignée","Macération carbonique","Méthode traditionnelle","Ancestrale","VDN","Vin naturellement doux"];
/* une étiquette sans région annoncée : l'adresse évite une réponse impossible à trouver */
const ADRESSE={"al:3":"Domaine à Wettolsheim, Haut-Rhin","rh:1":"Domaine à Chavanay, Loire","pr:1":"Domaine au Castellet, Var"};
/* autres écritures acceptées pour une appellation */
const AUTRES={"bo:3":["Rully"],"bo:9":["Pouilly-Fuissé"],"rh:5":["Côtes du Rhône-Villages"],"la:7":["La Livinière"]};
const canon=g=>/^Muscat /.test(g)?"Muscat":g==="Grenache noir"?"Grenache":g;
const tri=a=>[...new Set(a)].sort((x,y)=>x.localeCompare(y,"fr"));

const CASES=[
 ["rob","Intensité de la robe",["Pâle","Moyenne","Profonde"]],
 ["nez","Intensité du nez",["Faible","Moyen","Très aromatique"]],
 ["dt","Douceur",["Sec","Demi-sec","Moelleux","Liquoreux"]],
 ["aci","Acidité",["Souple","Frais","Nerveux","Vert"]],
 ["cor","Corps",["Mince","Rond","Ferme","Volumineux"]]
];
const TANIN=["Fondu","Savoureux","Présent","Astringent"];

/* clé, début du plat dans la liste officielle, styles de vin qui restent défendables :
   bv blanc vif · ba blanc ample · bx blanc aromatique ou riche · li liquoreux · ef effervescent · ro rosé
   rl rouge léger · rs rouge structuré · rp rouge puissant */
const PLATS={
 saumon:["Dos de saumon","bv ba"],lotte:["Lotte","ba bx bv"],croq:["Croquettes","ef bv ba ro"],escargots:["Escargots","bv ba"],
 boeuf:["Côte de bœuf","rs rp"],veau:["Mignon de veau","rl rs ba"],caille:["Salade de caille","rl rs"],huitres:["Huîtres","bv ef"],
 magret:["Magret","rs rp rl"],melon:["Carpaccio de melon","bx bv ro"],canard:["Canard","rs rl rp"],taureau:["Gardianne","rp rs"],
 courgette:["Fleur de courgette","bv ba ro"],daube:["Daube","rp rs"],tartveau:["Tartare de veau","rl ro"],dorade:["Dorade","bv ba"],
 navarin:["Navarin","rs rp"],brochettes:["Brochettes","rl rs rp ro"],truite:["Tartare de truite","bv"],lapereau:["Terrine de lapereau","ba bv rl ro"],
 coquelet:["Coquelet","ba bv"],stjacques:["Saint-Jacques","ba bv"],girolles:["Côte de veau","rl rs ba"],foie:["Foie gras","bx li"],
 volauvent:["Vol-au-vent","ba"],porc:["Carré de porc","rl rs ro"],tajine:["Tajine","bx rs rp"],asperges:["Asperges","bx bv"],
 daurade:["Tartare de daurade","bv"],joues:["Joues de porc","rs rp"],volaille:["Volaille de Bresse","ba bx rl"],pigeon:["Pigeonneau","rs rl rp"],gigot:["Gigot","rp rs bx"]
};
const METS=window.YEAR.modules[0].mets;
const plat=k=>METS.find(m=>m.startsWith(PLATS[k][0]))||PLATS[k][0];
const clePlat=t=>Object.keys(PLATS).find(k=>t&&t.startsWith(PLATS[k][0]));

/* ---------- les vins ---------- */
const VINS=[
/* Alsace */
{id:"al-riesling-sipp",r:"al",n:"Riesling Grand Cru Kirchberg de Ribeauvillé 2020, Louis Sipp",d:"Goûté le 09/11, sans fiche : cases d'après le cours",f:"d-alsace2",t:"b",c:"233,229,150",
 o:"Jaune très clair avec un éclat vert : on lit sans peine au travers.",z:"Citron, acacia et pierre, sans avoir à chercher.",
 b:"Aucun sucre. L'acidité picote la langue comme un zeste de citron et la salive coule à flots. Un vin équilibré et droit, très long.",
 v:{rob:["Pâle"],nez:["Moyen"],dt:["Sec"],aci:["Nerveux"],cor:["Rond","Ferme"]},cp:["Riesling"],st:"bv",pl:["saumon","stjacques","huitres","daurade"],pc:1,
 x:"Citron, minéral et acidité vive : le riesling. Le dossier des cépages le dit « souvent très ferme », mais le prof garde « ferme » pour les rouges : « rond » est le choix le plus sûr."},
{id:"al-riesling-beyer",r:"al",n:"Riesling « R de Beyer » Grand Cru Eichberg 2015, Léon Beyer",d:"Goûté le 09/11, sans fiche : cases d'après le cours",f:"d-alsace2",t:"b",c:"222,196,88",
 o:"Doré et brillant : la couleur est nette, mais on devine encore les doigts derrière le verre.",z:"Une odeur de pétrole, puis du citron confit et de la pierre ; tout vient facilement.",
 b:"Aucun sucre. Après dix ans de bouteille, la langue picote toujours et la salive afflue. Équilibré et droit.",
 v:{rob:["Moyenne"],nez:["Moyen","Très aromatique"],dt:["Sec"],aci:["Nerveux","Frais"],cor:["Rond","Ferme"]},cp:["Riesling"],st:"bv",pl:["saumon","stjacques"],pc:1,
 x:"La note de pétrole (hydrocarbures) signe un riesling qui a vieilli. L'acidité, elle, ne bouge pas : c'est ce qui le fait durer."},
{id:"al-muscat-kientzler",r:"al",n:"Muscat Grand Cru Kirchberg de Ribeauvillé 2023, Kientzler",d:"Goûté le 09/11, sans fiche : cases d'après le cours",f:"d-alsace2",t:"b",c:"238,238,180",
 o:"Presque incolore, un reflet vert.",z:"Le raisin croqué, la rose et la fleur d'oranger sautent au nez avant même d'approcher le verre.",
 b:"Surprise : pas une trace de sucre. La bouche croque comme un grain de raisin, on salive bien, avec une petite amertume à la fin. Rien ne dépasse.",
 v:{rob:["Pâle"],nez:["Très aromatique"],dt:["Sec"],aci:["Frais"],cor:["Rond","Mince"]},cp:["Muscat"],st:"bx",pl:["melon","asperges"],pc:1,
 x:"Le piège du muscat : le nez annonce du sucre, la bouche n'en a pas (moins de 1 g/L ici). Vinifié sans sucre, il vient d'Alsace ; au sud, c'est un vin doux naturel."},
{id:"al-gewurz",r:"al",n:"Alsace Gewurztraminer",d:"Vin type du cours",f:"d-alsace2",t:"b",c:"219,186,74",
 o:"Or soutenu à reflet vert ; on devine encore les doigts derrière le verre.",z:"Litchi, rose et poivre embaument dès qu'on sert.",
 b:"Un peu de sucre dès l'attaque, sans excès. La salive reste normale, rien ne désaltère. Le vin est large, il occupe toute la bouche.",
 v:{rob:["Moyenne"],nez:["Très aromatique"],dt:["Demi-sec"],aci:["Souple"],cor:["Volumineux","Rond"]},cp:["Gewurztraminer"],st:"bx",pl:["tajine","gigot"],pc:1,
 x:"Litchi et rose : le gewurztraminer, un des cépages les plus faciles à reconnaître. Ample, peu acide, souvent avec du sucre."},
{id:"al-pinotgris-agape",r:"al",n:"Pinot gris Grand Cru Osterberg 2023, Domaine Agapé",d:"Goûté le 09/11, sans fiche : cases d'après l'étiquette et le cours",f:"d-alsace2",t:"b",c:"226,203,110",
 o:"Couleur paille, franche ; on voit encore au travers.",z:"Fruits jaunes, confiture d'orange, miel, puis un peu de sous-bois. Les odeurs viennent toutes seules.",
 b:"Le sucre se sent tout de suite, sans dominer. Un vin riche et large, qui désaltère peu.",
 v:{rob:["Moyenne"],nez:["Moyen"],dt:["Demi-sec"],aci:["Souple","Frais"],cor:["Volumineux","Rond"]},cp:["Pinot gris"],st:"bx",pl:["foie","volaille"],pc:1,
 x:"Confiture d'orange, miel et sous-bois avec un reste de sucre : le pinot gris. L'étiquette annonçait 2 sur 4 sur l'échelle du sucre."},
{id:"al-sylvaner",r:"al",n:"Alsace Sylvaner",d:"Vin type du cours",t:"b",c:"236,235,165",
 o:"Très clair, reflets verts.",z:"Il faut y mettre tout le nez pour trouver un peu d'agrume et d'herbe coupée.",
 b:"Aucun sucre. On salive franchement, le vin désaltère et file, avec peu de matière.",
 v:{rob:["Pâle"],nez:["Faible"],dt:["Sec"],aci:["Frais","Nerveux"],cor:["Mince"]},cp:["Sylvaner"],st:"bv",pl:["truite"],pc:1,
 x:"Un nez discret et un corps léger : le sylvaner, le vin de soif d'Alsace. Le picpoul lui ressemble, mais il finit sur le sel."},
{id:"al-pinotnoir-cattin",r:"al",n:"Pinot noir « Cattin Sauvage » 2025, Joseph Cattin",d:"Goûté le 28/09, fiche corrigée en classe",f:"d-c4",t:"r",c:"130,22,44",
 o:"Rubis soutenu : les doigts disparaissent derrière le verre.",z:"Fraise, cerise et prune, avec un peu de lait et de fumée ; tout vient sans chercher.",
 b:"Les joues sèchent à peine. On salive un peu, l'alcool reste discret, l'ensemble est équilibré.",h:"C'est le seul rouge de la région.",
 v:{rob:["Profonde"],nez:["Moyen"],dt:["Savoureux","Fondu","Présent"],aci:["Frais","Souple"],cor:["Rond"]},cp:["Pinot noir"],st:"rl",pl:["pigeon","veau"],pc:0,
 x:"Le pinot noir est le seul cépage rouge d'Alsace. Fiche du 28/09 : tanins fondus à présents, souple à frais, rond. Le cours cite un sandre au pinot noir : dans la liste, une viande rosée."},
{id:"al-cremant-cattin",r:"al",n:"Crémant d'Alsace brut « Cattin Sauvage », Joseph Cattin",d:"Goûté le 05/10, fiche corrigée en classe",f:"d-c5",t:"b",c:"238,236,176",
 o:"Jaune très clair à reflet vert, avec un cordon de bulles fines.",z:"Brioche, beurre et pain grillé, puis pomme et pêche, sans forcer.",
 b:"Aucune sensation de sucre. Les bulles et l'acidité font saliver. Un vin équilibré, plutôt léger.",
 v:{rob:["Pâle","Moyenne"],nez:["Moyen"],dt:["Sec"],aci:["Frais"],cor:["Rond","Mince"]},cp:["Pinot blanc"],st:"ef",pl:["croq"],pc:1,
 x:"Brioche et beurre : l'élevage sur lies de la méthode traditionnelle. Le crémant d'Alsace vient surtout du pinot blanc."},
{id:"al-sgn-hugel",r:"al",n:"Pinot gris Sélection de grains nobles 1999, Hugel",d:"Goûté le 09/11, sans fiche : cases d'après l'étiquette et le cours",f:"d-alsace2",t:"b",c:"200,130,40",
 o:"Or ambré, des larmes épaisses ; on devine encore les doigts derrière le verre.",z:"Abricot sec, miel, confiture d'orange et champignon montent dès l'ouverture.",
 b:"Le sucre nappe la bouche comme une liqueur, mais on salive encore. Aucune chaleur d'alcool. Le vin remplit toute la bouche.",h:"9,5 % d'alcool : on n'a rien ajouté pour arrêter la fermentation.",
 v:{rob:["Moyenne","Profonde"],nez:["Très aromatique","Moyen"],dt:["Liquoreux"],aci:["Frais"],cor:["Volumineux"]},cp:["Pinot gris"],st:"li",pl:["foie"],pc:0,
 x:"153 g/L de sucre et 9,5 % d'alcool : un vin naturellement doux de pourriture noble, pas un VDN muté à 15 %. Le cours cite le pain perdu ou le kougelhopf : dans la liste, seul le foie gras convient."},

/* Bourgogne et Beaujolais */
{id:"bo-saintbris",r:"bo",n:"Saint-Bris « Exogyra Virgula » 2023, Domaine Goisot",d:"Goûté le 16/11, fiche corrigée en classe",f:"d-bourgogne1",t:"b",c:"232,226,140",
 o:"Jaune clair et net.",z:"Buis, pamplemousse, une pointe de « pipi de chat », puis craie et iode. Rien à chercher.",
 b:"Aucun sucre, on salive bien. L'ensemble est équilibré, avec du sel à la fin.",
 v:{rob:["Pâle","Moyenne"],nez:["Moyen"],dt:["Sec"],aci:["Frais"],cor:["Rond"]},cp:["Sauvignon"],st:"bv",pl:["daurade"],pc:1,
 x:"Pamplemousse, buis, pipi de chat : le sauvignon, selon le repère du prof. Dans le module, sa seule grande adresse est Saint-Bris, l'unique AOC de Bourgogne pour ce cépage."},
{id:"bo-petitchablis",r:"bo",n:"Petit Chablis 2022, Domaine de l'Enclos",d:"Goûté le 16/11, fiche corrigée en classe",f:"d-bourgogne1",t:"b",c:"231,224,136",
 o:"Jaune clair et net.",z:"Pomme rôtie bien mûre, bourgeon, groseille à maquereau, un peu de pierre. Ça vient facilement.",
 b:"Aucun sucre. L'acidité mène la danse, picote et revient à la fin : on salive énormément. Le reste est équilibré, un peu droit en finale.",
 v:{rob:["Pâle","Moyenne"],nez:["Moyen"],dt:["Sec"],aci:["Nerveux","Frais"],cor:["Rond","Ferme"]},cp:["Chardonnay"],st:"bv",pl:["croq"],pc:1,
 x:"Le bas de la pyramide de Chablis : vif, à boire dans l'année. Fiche du 16/11 : frais à nerveux, rond et ferme en finale à cause de l'acidité."},
{id:"bo-chablis",r:"bo",n:"Chablis « Per Aspera » 2024, Charly Nicolle",d:"Goûté le 16/11, fiche corrigée en classe",f:"d-bourgogne1",t:"b",c:"234,229,142",
 o:"Jaune clair, peut-être un reflet vert.",z:"Agrumes et pomme pas mûre, puis yaourt et beurre. Les parfums se livrent sans difficulté.",
 b:"Aucun sucre, on salive bien, rien ne dépasse.",h:"Le sol est plein de petites huîtres fossiles.",
 v:{rob:["Pâle","Moyenne"],nez:["Moyen"],dt:["Sec"],aci:["Frais"],cor:["Rond"]},cp:["Chardonnay"],st:"bv",pl:["huitres"],pc:1,
 x:"« Un Chablis bien typé » : agrumes, lacté, minéral. Les huîtres fossiles, c'est le kimméridgien. Accord du cours : huîtres au naturel."},
{id:"bo-chablis1er",r:"bo",n:"Chablis 1er Cru « Mont de Milieu » 2023, Charly Nicolle",d:"Goûté le 16/11, fiche corrigée en classe",f:"d-bourgogne1",t:"b",c:"230,222,130",
 o:"Jaune clair et net.",z:"Un beau citron, de l'iode et de la craie, un peu de bois et de yaourt. On trouve tout de suite.",
 b:"Aucun sucre, on salive bien. Plus d'ampleur qu'un simple village et une légère amertume, mais l'ensemble reste équilibré.",
 v:{rob:["Pâle","Moyenne"],nez:["Moyen"],dt:["Sec"],aci:["Frais"],cor:["Rond"]},cp:["Chardonnay"],st:"ba",pl:["stjacques"],pc:1,
 x:"« Chardonnay, on sent le citron » : le repère du prof. Le 1er cru a plus de fond que le Chablis du même domaine, et se garde mieux."},
{id:"bo-chitry",r:"bo",n:"Bourgogne Chitry « Olympe » 2020, Olivier Morin",d:"Goûté le 16/11, fiche corrigée en classe",f:"d-bourgogne1",t:"b",c:"229,219,124",
 o:"Jaune clair et net.",z:"Noisette, pomme, champignon et clou de girofle : l'élevage se sent, sans qu'on ait à chercher.",
 b:"Aucun sucre, on salive bien. Équilibré et long.",
 v:{rob:["Pâle","Moyenne"],nez:["Moyen"],dt:["Sec"],aci:["Frais"],cor:["Rond"]},cp:["Chardonnay"],st:"ba",pl:["volauvent"],pc:0,
 x:"Noisette, beurre et épices : un chardonnay élevé en fût. Chitry est une dénomination de l'AOC Bourgogne, près de Chablis. Accord déduit du Rully blanc, lui aussi légèrement boisé."},
{id:"bo-bouzeron",r:"bo",n:"Bouzeron 2024, Chapuis & Chapuis",d:"Goûté le 30/11, fiche corrigée en classe",f:"d-bourgogne3",t:"b",c:"235,230,150",
 o:"Jaune clair et net, quelques perles de gaz sur le disque.",z:"Pomme, fleurs blanches, herbe coupée, un soupçon de beurre. Ça vient sans effort.",
 b:"Aucun sucre. L'acidité est bien là, un peu tendue, la salive afflue. Peu de matière, une finale brève.",
 v:{rob:["Pâle","Moyenne"],nez:["Moyen"],dt:["Sec"],aci:["Nerveux","Frais"],cor:["Mince","Rond"]},cp:["Aligoté"],st:"bv",pl:["escargots"],pc:1,
 x:"L'autre blanc de Bourgogne : plus vif et plus léger que le chardonnay. Bouzeron est sa seule appellation village. L'accord du cours : les escargots."},
{id:"bo-santenay",r:"bo",n:"Santenay blanc « Les Bras » 2022, Jean-Michel Guillon",d:"Goûté le 30/11, fiche corrigée en classe",f:"d-bourgogne3",t:"b",c:"226,212,116",
 o:"Jaune clair tirant sur la paille.",z:"Sésame et pain grillés, bois, un peu d'humus ; le fruit reste derrière. Les odeurs viennent facilement.",
 b:"Aucun sucre, on salive bien, rien ne dépasse.",
 v:{rob:["Pâle","Moyenne"],nez:["Moyen"],dt:["Sec"],aci:["Frais"],cor:["Rond"]},cp:["Chardonnay"],st:"ba",pl:["volauvent"],pc:0,
 x:"Le bois passe devant le fruit : un chardonnay de Côte de Beaune marqué par l'élevage. Accord déduit du Rully blanc."},
{id:"bo-meursault",r:"bo",n:"Meursault « Le Limozin » 2021, Fabien Coche",d:"Goûté le 30/11, fiche corrigée en classe",f:"d-bourgogne3",t:"b",c:"230,220,128",
 o:"Jaune clair et net.",z:"Une allumette craquée d'abord, puis beurre, vanille, fruits jaunes et fleurs blanches. Rien à chercher.",
 b:"Aucun sucre. Une belle tension, on salive bien ; équilibré, et ça dure très longtemps.",
 v:{rob:["Pâle","Moyenne"],nez:["Moyen"],dt:["Sec"],aci:["Frais"],cor:["Rond"]},cp:["Chardonnay"],st:"ba",pl:["volaille","volauvent"],pc:0,
 x:"L'allumette (réduction), le beurre et la vanille : un grand chardonnay élevé en fût. Accord déduit : une volaille en sauce, comme pour le Pouilly-Fuissé."},
{id:"bo-macon",r:"bo",n:"Mâcon-Verzé 2023, Nicolas Maillet",d:"Goûté le 07/12, fiche corrigée en classe",f:"d-bourgogne4",t:"b",c:"231,223,132",
 o:"Jaune clair et net.",z:"Citron, ananas, pomme, un peu de beurre et de pierre à fusil. Tout vient sans forcer.",
 b:"Aucun sucre, on salive bien. Un vin sur le fruit, équilibré.",
 v:{rob:["Pâle","Moyenne"],nez:["Moyen"],dt:["Sec"],aci:["Frais"],cor:["Rond"]},cp:["Chardonnay"],st:"ba",pl:["lapereau","coquelet"],pc:0,
 x:"Un chardonnay sur le fruit, première marche du Mâconnais. Le cours cite la terrine de poissons, absente de la liste : une terrine de lapereau ou une volaille s'en rapprochent."},
{id:"bo-saintveran",r:"bo",n:"Saint-Véran « En Crêches » 2021, Rijckaert",d:"Goûté le 07/12, fiche corrigée en classe",f:"d-bourgogne4",t:"b",c:"228,214,118",
 o:"Jaune clair, légèrement trouble.",z:"Tarte tatin, caramel et vanille, une pointe de citron. Les parfums viennent tout seuls.",
 b:"Aucun sucre. Le raisin était bien mûr, mais on salive encore bien. Rien ne dépasse.",
 v:{rob:["Pâle","Moyenne"],nez:["Moyen"],dt:["Sec"],aci:["Frais"],cor:["Rond"]},cp:["Chardonnay"],st:"ba",pl:["dorade","truite","saumon"],pc:0,
 x:"Tatin, caramel, vanille : un chardonnay de vieilles vignes, marqué par le fût. Le cours cite la truite au four : dans la liste, un poisson."},
{id:"bo-pouilly",r:"bo",n:"Pouilly-Fuissé 1er Cru « Les Perrières » 2020, J.A. Ferret",d:"Goûté le 07/12, fiche corrigée en classe",f:"d-bourgogne4",t:"b",c:"230,218,122",
 o:"Jaune clair et net.",z:"Dès qu'on approche, une forte odeur d'étable et d'œuf ; à l'aération, elle laisse place au caramel, au bois et aux agrumes.",
 b:"Aucun sucre. Belle tension, on salive bien ; équilibré, et ça dure.",
 v:{rob:["Pâle","Moyenne"],nez:["Très aromatique","Moyen"],dt:["Sec"],aci:["Frais"],cor:["Rond"]},cp:["Chardonnay"],st:"ba",pl:["volaille"],pc:1,
 x:"L'étable et l'œuf, c'est la réduction : le vin manque d'air, on le carafe. Très aromatique au début, puis il s'assagit. L'accord du cours : la volaille de Bresse."},
{id:"bo-givry",r:"bo",n:"Givry 1er Cru « Crausot » 2016, François Lumpp",d:"Goûté le 30/11, fiche corrigée en classe",f:"d-bourgogne3",t:"r",c:"104,20,30",
 o:"Grenat sombre : les doigts disparaissent derrière le verre.",z:"Framboise et cassis, clou de girofle, bois fumé, une touche végétale de vin âgé. Tout vient sans chercher.",
 b:"Les joues sèchent un peu, sans gêner. On salive bien, l'ensemble est équilibré.",
 v:{rob:["Profonde"],nez:["Moyen"],dt:["Savoureux"],aci:["Frais"],cor:["Rond"]},cp:["Pinot noir"],st:"rs",pl:["joues","girolles"],pc:0,
 x:"Fruits rouges, épices et fumé, avec du végétal d'évolution : un pinot noir de dix ans. Accord déduit du Mercurey, son voisin de la Côte chalonnaise."},
{id:"bo-rully",r:"bo",n:"Rully 1er Cru rouge « Chapitre » 2018, Dureuil-Janthial",d:"Goûté le 30/11, fiche corrigée en classe",f:"d-bourgogne3",t:"r",c:"92,16,26",
 o:"Grenat foncé, opaque au centre.",z:"Cannelle et vanille, fruits rouges et noirs, craie, feuilles mortes. Les odeurs viennent facilement.",
 b:"La bouche sèche nettement et la salive s'en va à la fin. L'acidité est là, le vin se tient droit sans perdre son équilibre.",
 v:{rob:["Profonde"],nez:["Moyen"],dt:["Présent"],aci:["Frais"],cor:["Rond","Ferme"]},cp:["Pinot noir"],st:"rs",pl:["joues","girolles"],pc:0,
 x:"Un pinot noir plus tannique que le Givry : bois, épices et sous-bois. Accord déduit du Mercurey, son voisin."},
{id:"bo-beaune",r:"bo",n:"Beaune « La Blanchisserie » 2023, Jeanson-Parigot",d:"Goûté le 30/11, fiche corrigée en classe",f:"d-bourgogne3",t:"r",c:"140,24,46",
 o:"Rubis soutenu : on ne voit plus les doigts.",z:"De beaux fruits rouges, de la pivoine, un peu de fumée et de bois. Rien à chercher.",
 b:"Les joues sèchent un peu, sans gêner. On salive bien. Beaucoup de finesse, rien ne dépasse.",
 v:{rob:["Profonde"],nez:["Moyen"],dt:["Savoureux"],aci:["Frais"],cor:["Rond"]},cp:["Pinot noir"],st:"rl",pl:["veau","girolles"],pc:0,
 x:"Le repère du prof : les rouges de Côte de Beaune sont plus fruités et moins puissants que ceux de Côte de Nuits. Accord déduit du Volnay, fin et soyeux lui aussi."},
{id:"bo-moulin",r:"bo",n:"Moulin-à-Vent « Les Thorins » 2024, Famille Guérin",d:"Goûté le 07/12, fiche corrigée en classe",f:"d-bourgogne4",t:"r",c:"146,26,50",
 o:"Rubis soutenu, un peu trouble.",z:"Groseille, fraise, rose fanée, tabac et poivre, sans avoir à chercher.",
 b:"La bouche ne sèche presque pas. On salive bien. Un vin léger, qui file, avec une finale brève.",
 v:{rob:["Profonde"],nez:["Moyen"],dt:["Fondu","Savoureux"],aci:["Frais"],cor:["Mince"]},cp:["Gamay"],st:"rl",pl:["caille"],pc:1,
 x:"La fraise et la rose fanée signent le gamay. D'habitude ce cru est structuré ; celui-ci, un vin nature de 2024, est léger et à boire vite."},
{id:"bo-morgon-lapierre",r:"bo",n:"Morgon 2022, Marcel Lapierre",d:"Goûté le 07/12, fiche corrigée en classe",f:"d-bourgogne4",t:"r",c:"98,16,34",
 o:"Grenat foncé, presque bordeaux.",z:"Cerise, fraise, pot-pourri et un peu de poivre ; les parfums viennent tout seuls.",
 b:"Les joues sèchent un peu, sans gêner. On salive bien, tout est à sa place.",
 v:{rob:["Profonde"],nez:["Moyen"],dt:["Savoureux"],aci:["Frais"],cor:["Rond"]},cp:["Gamay"],st:"rl",pl:["porc"],pc:1,
 x:"Le prof : la fraise est un marqueur du gamay (et du grenache). Sur l'étiquette, « (Rhône) » désigne le département : Villié-Morgon est dans le Beaujolais."},
{id:"bo-morgon-foillard",r:"bo",n:"Morgon « Corcelette » 2019, Jean Foillard",d:"Goûté le 07/12, fiche corrigée en classe",f:"d-bourgogne4",t:"r",c:"94,18,30",
 o:"Grenat foncé, on ne voit plus les doigts.",z:"Cerise à l'eau-de-vie, fruits rouges, épices, un bois bien intégré, une note de lait. Rien à chercher.",
 b:"La bouche ne sèche presque pas. On salive bien ; équilibré, avec une finale assez longue.",h:"Un vin nature, d'un cru posé sur du granite et du schiste.",
 v:{rob:["Profonde"],nez:["Moyen"],dt:["Fondu","Savoureux"],aci:["Frais"],cor:["Rond"]},cp:["Gamay"],st:"rl",pl:["porc"],pc:1,
 x:"Cerise à l'eau-de-vie et épices : un Morgon qui a pris de l'âge. Plus épicé que le Lapierre, avec des tanins encore plus discrets."},

/* Vallée du Rhône */
{id:"rh-colline",r:"rh",n:"Côtes du Rhône blanc « Colline » 2025, La Cabotte",d:"Goûté le 14/12, ma fiche",f:"d-rhone1",t:"b",c:"236,230,158",
 o:"Jaune clair, on lit au travers.",z:"Craie, silex et galet mouillé dominent sans qu'on les cherche ; le fruit est loin derrière.",
 b:"Aucun sucre, on salive bien. Rien ne dépasse, l'alcool ne chauffe pas.",h:"Quatre cépages à parts presque égales, deux du nord et deux du sud de la région.",
 v:{rob:["Pâle"],nez:["Moyen"],dt:["Sec"],aci:["Frais"],cor:["Rond"]},cp:["Grenache blanc","Clairette","Viognier","Roussanne"],st:"ba",pl:["courgette","coquelet"],pc:0,
 x:"Grenache blanc, clairette, viognier et roussanne, environ un quart chacun : les quatre sont acceptés. Accord déduit : un blanc simple et équilibré avec un légume farci ou une volaille aux herbes."},
{id:"rh-saintjoseph",r:"rh",n:"Saint-Joseph blanc 2024, Christophe Pichon",d:"Goûté le 14/12, ma fiche (incomplète) et le cours",f:"d-rhone1",t:"b",c:"229,217,126",
 o:"Jaune clair et net.",z:"Beurre, vanille et épices douces, avec de l'abricot. Ça vient facilement.",
 b:"Aucun sucre. Du gras et de l'ampleur, l'acidité se fait oublier ; une petite amertume pour finir, et l'équilibre est là.",
 v:{rob:["Pâle","Moyenne"],nez:["Moyen"],dt:["Sec"],aci:["Souple","Frais"],cor:["Rond"]},cp:["Marsanne"],st:"ba",pl:["veau"],pc:1,
 x:"Du gras, de l'abricot et une pointe d'amertume : la marsanne (90 % ici, avec 10 % de roussanne), le grand blanc du Rhône nord. Le viognier, lui, c'est Condrieu."},
{id:"rh-sablet",r:"rh",n:"Côtes du Rhône-Villages Sablet rosé 2024, Château Cohola",d:"Goûté le 14/12, ma fiche",f:"d-rhone1",t:"g",c:"232,120,120",
 o:"Un rose franc, bien plus coloré qu'un rosé de pressurage.",z:"De la fraise, nette, sans avoir à chercher.",
 b:"Aucun sucre, on salive bien, l'ensemble est équilibré.",
 v:{rob:["Moyenne","Pâle"],nez:["Moyen"],dt:["Sec"],aci:["Frais"],cor:["Rond"]},cp:["Grenache"],st:"ro",pl:["tartveau","courgette"],pc:0,
 x:"La fraise est le marqueur du grenache (80 % ici). Une robe franche fait penser à la saignée. Accord déduit : le cours cite le thon et le tartare de tomates pour le Tavel."},
{id:"rh-guigal",r:"rh",n:"Côtes du Rhône rouge 2023, E. Guigal",d:"Goûté le 14/12, fiche corrigée en partie",f:"d-rhone1",t:"r",c:"88,14,28",
 o:"Grenat foncé, opaque.",z:"Des fruits noirs cuits, presque en confiture, avec quelques épices. Tout vient sans chercher.",
 b:"Les joues sèchent un peu, sans gêner. L'alcool réchauffe la bouche et on salive peu. L'ensemble se tient.",
 v:{rob:["Profonde"],nez:["Moyen"],dt:["Savoureux"],aci:["Souple","Frais"],cor:["Rond","Volumineux"]},cp:["Syrah","Grenache"],st:"rs",pl:["navarin","brochettes","daube"],pc:0,
 x:"Le fruit noir compoté et l'alcool généreux (15 %) : le soleil du sud. La syrah domine (50 %), mais c'est le grenache qui apporte ce fruit cuit : les deux sont acceptés. Acidité et corps ne sont pas sur la fiche."},
{id:"rh-laudun",r:"rh",n:"Laudun « Sols & Sens » 2024, Vignerons des 4 Chemins",d:"Goûté le 14/12, ma fiche (incomplète) et l'étiquette",f:"d-rhone1",t:"r",c:"120,18,60",
 o:"Rubis soutenu à reflets violines : on ne voit plus les doigts.",z:"Des fruits rouges et un peu de réglisse, simples et directs.",
 b:"Un léger voile sur les joues, sans gêner. On salive normalement. Facile à boire, rien ne dépasse.",h:"Un cru tout récent : c'est son premier millésime.",
 v:{rob:["Profonde"],nez:["Moyen","Faible"],dt:["Savoureux","Fondu"],aci:["Souple","Frais"],cor:["Rond"]},cp:["Grenache"],st:"rl",pl:["brochettes","navarin"],pc:0,
 x:"Laudun est le 18e cru des Côtes du Rhône, et 2024 son premier millésime en cru. Grenache 70 %, syrah 30 %. La fiche ne donne que la robe et les arômes ; le reste vient de l'étiquette."},
{id:"rh-rabassiere",r:"rh",n:"Duché d'Uzès « La Rabassière » 2023, Collines du Bourdic",d:"Goûté le 14/12, ma fiche (incomplète)",f:"d-rhone1",t:"r",c:"70,10,40",
 o:"Presque noir, reflets violacés.",z:"Poivre, bois et une odeur animale, sauvage ; ça se trouve tout de suite.",
 b:"Les joues sèchent un peu, sans gêner. On salive bien. Un vin bien bâti, équilibré.",
 v:{rob:["Profonde"],nez:["Moyen","Très aromatique"],dt:["Savoureux","Présent"],aci:["Frais"],cor:["Rond","Ferme"]},cp:["Syrah"],st:"rs",pl:["taureau","gigot"],pc:0,
 x:"Le reflet violacé, le poivre et l'animal : la syrah (70 %). C'est elle qui mène, contrairement aux autres rouges du sud de la région. Accord déduit : la gardianne, un plat du Gard comme ce vin."},
{id:"rh-clerc",r:"rh",n:"Syrah 2024, IGP Collines Rhodaniennes, Martin Clerc",d:"Goûté le 28/09, fiche corrigée en classe",f:"d-c4",t:"r",c:"66,10,42",
 o:"Très foncé, reflets violacés.",z:"Il faut d'abord s'y attarder, puis viennent cassis, mûre, violette, poivre, goudron et jus de viande.",
 b:"Les joues sèchent, mais c'est agréable. On salive bien. Un vin qui se tient bien droit, sans perdre son équilibre.",
 v:{rob:["Profonde"],nez:["Faible","Moyen"],dt:["Savoureux","Présent"],aci:["Frais"],cor:["Rond","Ferme"]},cp:["Syrah"],st:"rs",pl:["pigeon","navarin"],pc:0,
 x:"Violette, poivre, goudron et jus de viande : une syrah du nord. Fiche du 28/09 : faiblement à moyennement aromatique, tanins savoureux à présents, rond à ferme."},
{id:"rh-janasse",r:"rh",n:"Côtes du Rhône rosé 2023, Domaine de la Janasse",d:"Goûté le 28/09, fiche corrigée en classe",f:"d-c4",t:"g",c:"236,138,104",
 o:"Rose tirant sur l'orange, des larmes grasses.",z:"Cerise, laurier, vanille et poivre, avec un peu de jasmin. Rien à chercher.",
 b:"Aucun sucre. L'alcool se sent un peu, la salive reste mesurée. L'ensemble est équilibré.",h:"14 % d'alcool, et un peu de bois : on est loin du rosé de piscine.",
 v:{rob:["Moyenne","Pâle"],nez:["Moyen"],dt:["Sec"],aci:["Souple","Frais"],cor:["Rond"]},cp:["Grenache"],st:"ro",pl:["brochettes","tartveau"],pc:0,
 x:"Un rosé de caractère : grenache 50 %, cinsault 30 %. Fiche du 28/09 : souple à frais, modéré à généreux, rond."},
{id:"rh-muscat",r:"rh",n:"Muscat de Beaumes-de-Venise, Domaine de Fenouillet",d:"Goûté le 21/09, fiche corrigée en classe",f:"d-c3",t:"b",c:"228,204,96",
 o:"Doré clair, des larmes épaisses.",z:"Rose, fleur d'oranger, litchi, abricot et raisin croqué, dès l'ouverture.",
 b:"Le sucre nappe la bouche comme une liqueur et l'alcool chauffe. La salive reste normale. Le vin occupe tout l'espace.",h:"15 % d'alcool : la fermentation a été arrêtée à l'eau-de-vie, au pied des Dentelles de Montmirail.",
 v:{rob:["Pâle","Moyenne"],nez:["Très aromatique"],dt:["Liquoreux"],aci:["Souple"],cor:["Volumineux"]},cp:["Muscat"],st:"li",pl:["foie"],pc:0,
 x:"Le raisin frais, la rose et la chaleur de l'alcool : un muscat muté, un vin doux naturel. Les Dentelles de Montmirail sont dans le Rhône sud. Le cours cite un dessert aux fruits : dans la liste, seul le foie gras convient."},

/* Provence et Corse */
{id:"pr-platanes",r:"pr",n:"Côtes de Provence rosé 2025, Château des Platanes",d:"Goûté le 28/09, fiche corrigée en classe",f:"d-c4",t:"g",c:"246,214,204",
 o:"Un rose si clair qu'il tire sur le gris : on lit au travers.",z:"Agrumes, pomme, groseille et une touche d'herbe. On trouve facilement.",
 b:"Aucun sucre, on salive bien, rien ne dépasse.",
 v:{rob:["Pâle"],nez:["Moyen"],dt:["Sec"],aci:["Frais"],cor:["Rond"]},cp:["Grenache","Cinsault","Syrah"],st:"ro",pl:["courgette","tartveau"],pc:0,
 x:"Un rosé de pressurage direct, à peine coloré : le style de la Provence, où 88,5 % des Côtes de Provence sont des rosés. Accord déduit : la cuisine légère du sud."},
{id:"pr-bandol",r:"pr",n:"Bandol rouge",d:"Vin type du cours, pas encore goûté",t:"r",c:"60,8,36",
 o:"Pourpre intense, opaque.",z:"Mûre, réglisse, torréfaction et jus de viande, sans avoir à chercher.",
 b:"La bouche sèche, la salive disparaît à la fin. L'acidité est là, sans piquer. Un vin austère et puissant, taillé pour la cave.",
 v:{rob:["Profonde"],nez:["Moyen","Très aromatique"],dt:["Présent"],aci:["Frais","Souple"],cor:["Ferme","Volumineux"]},cp:["Mourvèdre"],st:"rp",pl:["boeuf"],pc:1,
 x:"Fruits noirs, réglisse et jus de viande avec des tanins qui s'imposent : le mourvèdre, 50 à 95 % de l'assemblage à Bandol. Le cours cite le bœuf maturé."},
{id:"pr-cassis",r:"pr",n:"Cassis blanc",d:"Vin type du cours, pas encore goûté",t:"b",c:"234,228,150",
 o:"Jaune clair et net.",z:"Peu bavard : en insistant, amande, tilleul et un côté pierre.",
 b:"Aucun sucre, on salive bien. Un équilibre entre le gras et l'acidité, puis une légère amertume.",h:"Des vignes face à la mer, dans une région où presque tout le monde fait du rosé.",
 v:{rob:["Pâle","Moyenne"],nez:["Faible"],dt:["Sec"],aci:["Frais"],cor:["Rond"]},cp:["Marsanne","Clairette"],st:"bv",pl:["dorade"],pc:1,
 x:"Clairette et marsanne : Cassis est l'exception blanche de la Provence. Amande, tilleul et amertume finale viennent de la marsanne. Le cours cite un poisson grillé aux herbes : dans la liste, la dorade."},
{id:"pr-rolle",r:"pr",n:"Côtes de Provence blanc",d:"Vin type du cours, pas encore goûté",t:"b",c:"242,240,190",
 o:"Jaune à peine teinté : on lit au travers.",z:"Bonbon acidulé et fleurs, avec une pointe de sel ; ça vient sans effort.",
 b:"Aucun sucre, on salive bien. Un vin agréable et léger, qui manque un peu de matière.",
 v:{rob:["Pâle"],nez:["Moyen"],dt:["Sec"],aci:["Frais","Souple"],cor:["Mince","Rond"]},cp:["Rolle (vermentino)"],st:"bv",pl:["courgette"],pc:1,
 x:"Bonbon acidulé, floral, légèrement salin : le rolle, qui s'appelle vermentino en Corse. L'accord du cours : la fleur de courgette farcie."},
{id:"pr-patrimonio",r:"pr",n:"Patrimonio rouge",d:"Vin type du cours, pas encore goûté",t:"r",c:"132,22,40",
 o:"Rubis soutenu.",z:"Prune, fruits confits, tabac, épices douces et maquis, sans avoir à chercher.",
 b:"Les joues sèchent un peu, sans gêner. On salive bien. Une bonne charpente, le vin se tient droit.",h:"Son cépage a un cousin toscan bien connu.",
 v:{rob:["Profonde","Moyenne"],nez:["Moyen"],dt:["Savoureux","Présent"],aci:["Frais"],cor:["Ferme","Rond"]},cp:["Niellucciu"],st:"rs",pl:["navarin"],pc:1,
 x:"Le niellucciu est le sangiovese de Corse : prune, tabac, épices douces, tanins savoureux. Le cours cite l'agneau rôti : dans la liste, le navarin."},
{id:"pr-ajaccio",r:"pr",n:"Ajaccio rouge",d:"Vin type du cours, pas encore goûté",t:"r",c:"178,52,66",
 o:"Un rouge clair : on devine les doigts derrière le verre.",z:"Fruits rouges, poivre et herbes du maquis ; tout vient facilement.",
 b:"La bouche ne sèche presque pas. On salive normalement. Un vin coulant, où rien ne dépasse.",h:"Un vin d'île, plus léger que son voisin du nord.",
 v:{rob:["Moyenne","Pâle"],nez:["Moyen"],dt:["Fondu","Savoureux"],aci:["Souple","Frais"],cor:["Rond","Mince"]},cp:["Sciaccarellu"],st:"rl",pl:["tartveau"],pc:1,
 x:"Le sciaccarellu d'Ajaccio : coulant, fruité, épicé, moins tannique que le niellucciu de Patrimonio. Le cours ne décrit pas sa robe : claire est une habitude du cépage."},

/* Languedoc-Roussillon */
{id:"la-picpoul",r:"la",n:"Picpoul de Pinet",d:"Vin type du cours, pas encore goûté",t:"b",c:"240,238,180",
 o:"Jaune très clair : on lit au travers.",z:"Peu de choses : en insistant, fleurs blanches, agrumes, un peu d'artichaut.",
 b:"Aucun sucre. La langue picote comme avec du citron, la salive coule à flots, et ça finit sur le sel. Un vin qui file.",
 v:{rob:["Pâle"],nez:["Faible"],dt:["Sec"],aci:["Nerveux","Frais"],cor:["Mince","Rond"]},cp:["Picpoul"],st:"bv",pl:["huitres"],pc:1,
 x:"Nez discret, citron et finale saline : le picpoul, 100 % de l'AOP. Son accord est écrit sur sa carte d'identité : les huîtres de l'étang de Thau."},
{id:"la-picsaintloup",r:"la",n:"Pic Saint-Loup rouge",d:"Vin type du cours, pas encore goûté",t:"r",c:"72,10,44",
 o:"Pourpre violacé, opaque.",z:"De la crème de cassis, des épices et de la garrigue ; rien à chercher.",
 b:"Les joues sèchent un peu, sans gêner. On salive bien. Gourmand et équilibré.",
 v:{rob:["Profonde"],nez:["Moyen","Très aromatique"],dt:["Savoureux","Présent"],aci:["Frais","Souple"],cor:["Rond","Ferme"]},cp:["Syrah"],st:"rs",pl:["magret"],pc:1,
 x:"Le repère du dossier : en Languedoc, la syrah sent la crème de cassis. L'accord du cours joue sur ce fruit : le magret aux fruits rouges."},
{id:"la-faugeres",r:"la",n:"Faugères rouge",d:"Vin type du cours, pas encore goûté",t:"r",c:"84,12,34",
 o:"Grenat foncé, opaque.",z:"Fruits noirs, garrigue et pierre chaude ; ça vient sans effort.",
 b:"La bouche sèche finement. On salive bien. Un vin droit, un peu austère.",h:"Des vignes sur le schiste, à l'ouest de Montpellier.",
 v:{rob:["Profonde"],nez:["Moyen"],dt:["Savoureux","Présent"],aci:["Frais"],cor:["Ferme"]},cp:["Syrah","Grenache","Carignan"],st:"rs",pl:["boeuf"],pc:1,
 x:"Le schiste donne ces rouges droits et désaltérants. Syrah, grenache et carignan : les trois sont acceptés. Le cours cite la côte de bœuf sauce au poivre."},
{id:"la-fitou",r:"la",n:"Fitou rouge",d:"Vin type du cours, pas encore goûté",t:"r",c:"96,16,30",
 o:"Grenat foncé, on ne voit plus les doigts.",z:"Confiture de fraise, épices douces et une touche animale, sans avoir à chercher.",
 b:"Les joues sèchent un peu, sans gêner. On salive un peu, l'alcool réchauffe légèrement. L'ensemble se tient.",
 v:{rob:["Profonde"],nez:["Moyen"],dt:["Savoureux","Présent"],aci:["Frais","Souple"],cor:["Rond","Ferme"]},cp:["Carignan"],st:"rs",pl:["taureau","brochettes"],pc:0,
 x:"La fraise confiturée, parfois animale : le carignan, « entre la fraîcheur de la syrah et la chaleur du grenache ». Accord déduit des Côtes du Roussillon-Villages."},
{id:"la-maurysec",r:"la",n:"Maury sec",d:"Vin type du cours, pas encore goûté",t:"r",c:"90,12,40",
 o:"Pourpre foncé, opaque.",z:"Cerise à l'eau-de-vie, cannelle et chocolat ; tout vient sans chercher.",
 b:"Les joues sèchent un peu, sans gêner. L'alcool chauffe, on salive peu. Le vin remplit la bouche.",h:"Le village est surtout connu pour ses vins mutés.",
 v:{rob:["Profonde"],nez:["Moyen","Très aromatique"],dt:["Savoureux","Présent"],aci:["Souple","Frais"],cor:["Volumineux"]},cp:["Grenache"],st:"rp",pl:["navarin"],pc:1,
 x:"Fruits rouges à l'eau-de-vie, cannelle, chocolat et chaleur : le grenache noir, 60 à 80 % de l'assemblage. L'accord du cours : le navarin d'agneau."},
{id:"la-collioure",r:"la",n:"Collioure blanc",d:"Vin type du cours, pas encore goûté",t:"b",c:"228,212,120",
 o:"Jaune clair à peine doré.",z:"Fenouil, anis et abricot, sans avoir à chercher.",
 b:"Aucun sucre. De l'ampleur, un peu d'amertume et du sel à la fin ; la salive reste mesurée. Rien ne dépasse vraiment.",h:"Des terrasses de schiste au-dessus de la mer, près de la frontière.",
 v:{rob:["Pâle","Moyenne"],nez:["Moyen"],dt:["Sec"],aci:["Frais","Souple"],cor:["Rond"]},cp:["Grenache gris","Grenache blanc"],st:"ba",pl:["dorade"],pc:1,
 x:"Fenouil, anis, abricot et fins amers : le grenache gris. Collioure et Banyuls partagent les quatre mêmes communes. L'accord du cours : la dorade en croûte de sel."},
{id:"la-macabeu",r:"la",n:"IGP Côtes Catalanes blanc, macabeu",d:"Vin type du cours, pas encore goûté",t:"b",c:"224,202,104",
 o:"Couleur paille ; on voit encore au travers.",z:"Ananas, anis, miel et noix de coco ; ça se trouve tout seul.",
 b:"Aucun sucre, mais l'alcool chauffe un peu. On salive peu. L'ensemble reste équilibré.",
 v:{rob:["Moyenne"],nez:["Moyen"],dt:["Sec"],aci:["Souple"],cor:["Rond","Volumineux"]},cp:["Macabeu"],st:"ba",pl:["dorade","lotte"],pc:0,
 x:"Ananas, anis et noix de coco, riche en alcool et peu acide : le macabeu du Roussillon. Le cours cite les anchois et le poulpe grillé : dans la liste, un poisson."},
{id:"la-rivesaltes",r:"la",n:"Rivesaltes ambré",d:"Vin type du cours, pas encore goûté",t:"b",c:"190,108,30",
 o:"Vieil or, presque ambre ; on devine encore les doigts.",z:"Noix, caramel, curry et orange confite, dès qu'on sert.",
 b:"Le sucre nappe la bouche comme une liqueur et l'alcool chauffe. On salive peu. Le vin occupe tout.",h:"Deux ans d'élevage au contact de l'air.",
 v:{rob:["Moyenne","Profonde"],nez:["Très aromatique","Moyen"],dt:["Liquoreux"],aci:["Souple"],cor:["Volumineux"]},cp:["Grenache blanc","Grenache gris","Macabeu"],st:"li",pl:["foie"],pc:0,
 x:"Noix, curry et caramel : l'élevage oxydatif d'un VDN blanc. Un Rivesaltes ambré vient des grenaches blanc et gris et du macabeu. Le cours cite la tarte aux noix : dans la liste, seul le foie gras convient."}
];
/* ---------- les questions ouvertes : cinq idées attendues par étiquette, un point chacune ----------
   Clé « région:numéro de l'étiquette ». Chaque idée : ce qui s'affiche, puis ce qui la fait reconnaître dans la réponse
   (sans accents ni ponctuation) ; [liste, n] = au moins n des mots de la liste. La case reste modifiable à la correction. */
const NOBLES=[["riesling","pinot gris","muscat","gewurz"],3],SANSGC=/(aucun|pas de|sans|ni|jamais).{0,14}grand/;
const IDEES={
"al:0":[["le sommet de la hiérarchie",/sommet|plus haut|haut de la|superieur/],["51 grands crus",/\b51\b/],["4 % de la production",/\b4\b.{0,25}(production|vins)|production.{0,25}\b4\b/],["les cépages admis : riesling, gewurztraminer, pinot gris, muscat",NOBLES],["le millésime et le nom du cru sont obligatoires",/millesime/]],
"al:1":[["un assemblage",/assembl|melange/],["au moins 50 % de cépages nobles",/\b50\b|moitie/],["riesling, pinot gris, muscat, gewurztraminer",NOBLES],["le reste : sylvaner, pinot blanc, chasselas",/sylvaner|pinot blanc|chasselas/],["une mention de l'AOP Alsace, au niveau régional",/regional|(aop|aoc) alsace/]],
"al:2":[["méthode traditionnelle",/traditionnel/],["liqueur de tirage : sucre et levures",/tirage|levure/],["deuxième fermentation en bouteille",/(deuxieme|seconde|2e|2eme) fermentation|fermentation.{0,20}bouteille|prise de mousse/],["vieillissement sur lies, remuage, dégorgement",/\blies\b|remuage|degorge/],["liqueur d'expédition, qui fixe le dosage",/expedition|dosage/]],
"al:3":[["le seul cépage rouge d'Alsace",/(seul|unique).{0,25}rouge/],["environ 10 % du vignoble",/\b10\b/],["une robe pâle à moyenne",/pale|claire|peu colore/],["des petits fruits rouges, fraise ou cerise",/fruits? rouges?|fraise|cerise/],["des tanins fins",/tanins?|soyeux/]],
"al:4":[["une récolte en surmaturité, des semaines plus tard",/surmatur|surmuri|semaines|plus tard/],["seulement les quatre cépages nobles",NOBLES],["une richesse en sucre minimale (235 à 257 g/L)",/\b2(35|57)\b|richesse|sucre/],["un vin moelleux",/moelleux/],["avec munster, dessert exotique ou foie gras",/munster|foie gras|dessert/]],
"al:5":[["des tries successives",/\btri(e|es|s)?\b|grain par grain/],["la pourriture noble (botrytis)",/botrytis|pourriture/],["les quatre mêmes cépages que les VT",/(4|quatre) cepages|cepages nobles|memes? cepages/],["une très forte concentration en sucre (276 à 306 g/L)",/276|306|richesse|concentr/],["un vin liquoreux",/liquoreu/]],
"al:6":[["le sylvaner n'est normalement pas admis en grand cru",/pas (admis|autorise|permis)|normalement|interdit|exception/],["c'est le seul grand cru qui l'autorise",/seul|unique/],["Mittelbergheim, dans le Bas-Rhin",/mittelbergheim|bas rhin/],["en plus des quatre cépages nobles",/(4|quatre) cepages|cepages nobles|nobles/],["d'autres exceptions : Kirchberg de Barr, Hengst, Altenberg…",/kirchberg|hengst|vorbourg|altenberg|kaefferkopf/]],
"al:7":[["les grands crus sont en principe réservés à quatre cépages blancs",/reserve|principe|normalement|blancs?|nobles/],["celui-ci autorise le pinot noir",/(autoris|admi|admet|perm).{0,40}pinot noir|pinot noir.{0,40}(autoris|admi|perm)/],["depuis 2022",/\b2022\b/],["comme le Kirchberg de Barr et le Vorbourg",/kirchberg|vorbourg/],["à Wintzenheim, vinifié en rouge classique",/wintzenheim|rouge classique|maceration/]],
"al:8":[["deux assemblages",/assembl|melange/],["Edelzwicker : aucune proportion imposée",/(sans|aucune|pas de).{0,25}(proportion|regle|minimum|contrainte|pourcentage)|libre|simple/],["Gentil : au moins 50 %…",/\b50\b|moitie/],["… de riesling, pinot gris, muscat ou gewurztraminer",NOBLES],["tous deux en AOP Alsace",/(aop|aoc) alsace|regional/]],
"al:9":[["l'AOP Alsace, régionale",/(aop|aoc) alsace|regional/],["suivie d'une dénomination géographique",/denomination|geographique/],["une des trois AOP d'Alsace",/(3|trois) (aop|aoc|appellation)/],["réservée au savagnin rose",/savagnin/],["dans le Bas-Rhin ; autres exemples : Ottrot, Côtes de Barr…",/bas rhin|\bbarr\b|ottrot|rouffach|bergheim|vallee noble/]],
"al:10":[["le complantage",/complant/],["plusieurs cépages sur le même terrain",/(plusieurs|meme|differents).{0,40}(parcelle|terrain|vigne|cepages|varietes)/],["pressés ensemble",/ensemble|meme temps/],["l'assemblage est autorisé dans ce grand cru",/assembl/],["seuls le millésime et le nom du cru sont obligatoires",/millesime|obligatoire|facultati/]],
"bo:0":[["le sommet de la hiérarchie",/sommet|plus haut|haut de la|superieur/],["33 grands crus",/\b33\b/],["1 % de la production",/\b1\b.{0,25}production|production.{0,20}\b1\b/],["une AOP autonome : pas de nom de village",/autonome|propre (aop|aoc|appellation)|part entiere|nom (de la commune|du village|du climat)/],["un climat de Gevrey-Chambertin, en Côte de Nuits",/climat|gevrey|cote de nuits/]],
"bo:1":[["Gevrey-Chambertin : AOP communale",/communal|village/],["les vignes de toute la commune",/commune\b/],["Chambertin : un climat précis",/climat|parcelle|lieu dit/],["classé grand cru, avec sa propre AOP",/grand cru/],["la commune a pris le nom de son climat le plus célèbre",/ajout|accol|celebre|\b38\b/]],
"bo:2":[["quatre échelons",/\b4\b|quatre/],["tout en bas, Petit Chablis",/petit chablis/],["puis Chablis 1er cru, 40 climats",/premier/],["au sommet, le grand cru et ses 7 climats",/\b7\b|\bsept\b/],["chardonnay sur sol kimméridgien",/kimmeridg|huitres|chardonnay/]],
"bo:3":[["la commune, puis un climat classé, puis « 1er cru »",/climat/],["entre la communale et le grand cru",/entre|dessus|dessous/],["635 climats, 10 % de la production",/\b635\b|\b10\b/],["la Côte chalonnaise a des 1ers crus…",/chalonnaise/],["… mais aucun grand cru",SANSGC]],
"bo:4":[["une AOP communale",/communal|village/],["consacrée à l'aligoté",/aligote/],["à 100 %",/\b100\b|seul|unique/],["alors que ses voisins blancs sont en chardonnay",/chardonnay/],["ailleurs, l'aligoté reste en AOP régionale",/regional|bourgogne aligote/]],
"bo:5":[["non, le niveau ne change pas",/\bnon\b|reste|ne change/],["c'est une AOP communale",/communal|village/],["un simple lieu-dit peut figurer sur l'étiquette",/lieux? dits?/],["il faudrait la mention « 1er cru »",/premier/],["Meursault a des 1ers crus, mais pas de grand cru",SANSGC]],
"bo:6":[["trois AOP grands crus",/\b3\b|trois/],["Corton, surtout rouge",/rouge|pinot noir/],["Corton-Charlemagne, blanc de chardonnay",/blanc|chardonnay/],["Charlemagne, blanc, sur la même aire",/(^|[^n] )charlemagne/],["Corton peut être suivi d'un climat : Bressandes, Clos du Roi…",/bressandes|clos du roi|renardes|climat/]],
"bo:7":[["la macération carbonique",/carboni/],["des grappes entières, ni éraflées ni foulées",/entier|erafl|foul/],["en cuve fermée saturée de CO₂",/\bco ?2?\b|gaz|fermee/],["la fermentation démarre dans chaque baie",/(dans|interieur).{0,20}(baie|grain|raisin)|intracellul/],["des vins fruités, peu tanniques",/fruite|tanni|tanins?/]],
"bo:8":[["Bourgogne, seul ou avec une dénomination",/denomination|hautes cotes|chitry|cote d or|epineuil|bourgogne (seul|avec|aligote)/],["Bourgogne Aligoté",/aligote/],["Bourgogne Passe-tout-grains",/passe ?tout ?grains?/],["Coteaux bourguignons",/coteaux bourguignons/],["Mâcon ou Bourgogne mousseux",/\bmacon\b|mousseux/]],
"bo:9":[["le Mâconnais n'avait aucun 1er cru avant",/(aucun|avant|n avait|pas de|pas).{0,30}premier/],["ceux de Pouilly-Fuissé datent de 2020",/\b2020\b/],["suivis par Pouilly-Loché et Pouilly-Vinzelles",/loche|vinzelles/],["toujours aucun grand cru dans le Mâconnais",/(aucun|pas de|sans|ni|jamais).{0,14}grand/],["un chardonnay complexe et ample",/chardonnay/]],
"rh:0":[["un rouge de syrah",/syrah/],["avec du viognier",/viognier/],["jusqu'à 20 %",/\b20\b/],["en complantage",/complant|plantes? ensemble/],["un cépage blanc, qui apporte du floral",/\bblanc|flor/]],
"rh:1":[["le seul cépage de Condrieu",/seul|unique|\b100\b/],["et de Château-Grillet",/grillet/],["très aromatique : abricot, pêche, violette",/aromati|abricot|peche|violette/],["gras et riche, peu acide",/\bgras\b|riche|peu acide/],["aussi en complantage dans la Côte-Rôtie",/cote rotie|complant/]],
"rh:2":[["la marsanne",/marsanne/],["la roussanne",/roussanne/],["15 % au maximum",/\b15\b/],["avec la syrah",/syrah/],["même règle à Crozes-Hermitage, 10 % à Saint-Joseph",/crozes|joseph|\b10\b/]],
"rh:3":[["des cépages rouges et blancs",/\bblancs?\b/],["le grenache domine",/grenache/],["avec la syrah et le mourvèdre",/syrah|mourvedre|gsm/],["d'autres cités : cinsault, counoise, clairette…",[["cinsault","counoise","vaccarese","muscardin","terret","picpoul","picardan","roussanne","clairette","bourboulenc"],2]],["en rouge et en blanc, jamais en rosé",/\brose\b/]],
"rh:4":[["uniquement du rosé",/\brose\b/],["le seul cru du Rhône dans ce cas",/seul|unique/],["la macération lui donne sa couleur",/saignee|macer/],["un vin structuré, puissant, vineux",/structur|vineux|puissan/],["un rosé fait pour la table",/\btable\b|gastronom|thon|repas/]],
"rh:5":[["au-dessus du Côtes du Rhône régional",/regional|dessus|superieur/],["un des 21 noms géographiques",/\b21\b|geographique|nom (de|du) (village|commune)/],["au sud uniquement",/\bsud\b|meridional|vaucluse/],["juste sous les crus",/(sous|avant).{0,12}crus?|echelon/],["18 crus au sommet de la pyramide",/\b18\b|sommet|pyramide/]],
"rh:6":[["la fermentation est arrêtée en cours de route",/arret|interromp|stopp|bloqu/],["elle reprend en bouteille et fait les bulles",/bouteille/],["sans liqueur de tirage",/(sans|aucune?|pas de|ni).{0,20}(liqueur|ajout|levure)/],["au moins 75 % de muscat",/\b75\b|muscat/],["à ne pas confondre avec le Crémant de Die",/cremant|traditionnel/]],
"rh:7":[["un vin muté",/\bmut(e|er|es|age)\b/],["on ajoute de l'alcool neutre",/alcool|eau de vie/],["pendant la fermentation, qui s'arrête",/ferment/],["une partie du sucre du raisin reste",/sucre/],["différent d'un vin naturellement doux (surmaturité, botrytis)",/naturellement doux|surmatur|botrytis|rasteau/]],
"pr:0":[["un classement de 1955",/\b1955\b/],["il classe des domaines, pas des parcelles",/domaines?|propriete/],["réservé à l'AOP Côtes de Provence",/reserve|uniquement|seulement|seule? (aop|aoc)/],["23 au départ, 18 aujourd'hui",/\b18\b|\b23\b/],["jamais révisé",/jamais|revis/]],
"pr:1":[["dans le Var, face à la mer",/\bvar\b|\bmer\b|littoral/],["50 à 95 % de mourvèdre",/\b50\b|\b95\b|majorit/],["des rouges puissants et structurés",/puissan|structur|tanni|charpent/],["de garde",/\bgarde\b|vieilli/],["aussi en rosé et en blanc",/\brose\b|\bblanc/]],
"pr:2":[["connue pour ses blancs",/\bblancs?\b/],["au royaume du rosé",/\brose\b/],["clairette et marsanne",/clairette|marsanne/],["minéraux, floraux, un peu amers",/mineral|minerau|flora|amer/],["204 ha, le rouge y est anecdotique",/\b204\b|\brouge/]],
"pr:3":[["des cépages bien à elle",/a elle|propre|local|endemi|rares?/],["la folle noire",/folle/],["le braquet",/braquet/],["le rolle, ou vermentino, en blanc",/rolle|vermentin/],["un rouge épicé et corsé",/epice|\bcorse\b/]],
"pr:4":[["c'est le sangiovese italien",/sangiovese|toscan|italien/],["une robe rubis",/rubis/],["prune, fruits confits, tabac, épices",/prune|confit|tabac|epice/],["des tanins savoureux",/tanin|tanni|structur/],["à Ajaccio, c'est le sciaccarellu",/sciaccarell|ajaccio/]],
"pr:5":[["le mutage",/\bmut(e|er|es|age)\b/],["on ajoute de l'alcool neutre",/alcool|eau de vie/],["pendant la fermentation, qui s'arrête",/ferment/],["le sucre du raisin reste",/sucre/],["du muscat à petits grains, musqué et suave",/petits grains|musque|suave/]],
"la:0":[["l'ancien vin de pays",/vins? de pays/],["le niveau régional, au-dessus du département et de la zone",/regional|departement|\bzone\b/],["des règles plus souples que l'AOP",/souple|moins (strict|exigeant)|libre|plus large/],["raisins récoltés et vinifiés dans la zone",/recolt|vinifi/],["90 hl/ha au maximum",/\b90\b|rendement/]],
"la:1":[["le nom du cépage est dans celui de l'AOP",/cepage/],["100 % picpoul",/\b100\b|seul cepage|unique/],["d'habitude, le cépage n'est qu'une mention facultative",/facultati|habitude|general/],["même cas : la Clairette du Languedoc",/clairette/],["un vin vif et iodé, pour les huîtres de Thau",/\biode|citron|huitre|\bthau\b|salin/]],
"la:2":[["dans l'Aude",/\baude\b/],["une grande AOP, environ 8 000 ha",/8 ?000|grande|vaste/],["surtout du rouge",/surtout|majorit|principal/],["le carignan très présent",/carignan/],["un secteur a sa propre AOP : Corbières-Boutenac",/boutenac/]],
"la:3":[["Blanquette de Limoux : méthode traditionnelle…",/traditionnel/],["… avec beaucoup de mauzac",/mauzac/],["méthode ancestrale, 100 % mauzac",/ancestral/],["Crémant de Limoux",/cremant/],["crémant : surtout chardonnay et chenin",/chardonnay|chenin/]],
"la:4":[["la même zone",/memes? (zone|aire|territoire|terroir|vignoble|commune)/],["quatre communes : Collioure, Port-Vendres, Banyuls, Cerbère",/port vendres|cerbere|(4|quatre) (memes )?communes/],["Collioure est un vin sec",/\bsecs?\b/],["Banyuls est un VDN, muté",/\bvdn\b|doux naturel|\bmut(e|er|es|age)\b/],["Collioure se fait en trois couleurs",/(trois|3) couleurs|blanc|\brose\b/]],
"la:5":[["un VDN rouge",/\bvdn\b|doux naturel|\bmut(e|er|es|age)\b/],["élevé à l'abri de l'air",/abri|sans (air|oxygene)|reduct/],["mis en bouteille tôt, avec son millésime",/\btot\b|millesime|jeune/],["on garde le fruit : cerise, mûre, cacao",/fruit|cerise|mure|cassis|cacao/],["l'opposé : l'élevage oxydatif (tuilé, rancio, hors d'âge)",/oxyda|tuile|rancio|hors d age/]],
"la:6":[["ambré : un VDN de raisins blancs",/\bblancs?\b/],["un élevage oxydatif",/oxyda|oxygene|contact de l air/],["au moins 24 mois",/\b24\b|(deux|2) ans/],["hors d'âge : au moins 5 ans",/\b5\b|\bcinq\b/],["noix, fruits confits, caramel",/\bnoix\b|confit|caramel|curry|fruits secs/]],
"la:7":[["un secteur à l'intérieur du Minervois",/secteur|interieur|partie|delimit/],["rouge uniquement",/\brouge/],["concentré, charpenté, de garde",/concentr|charpent|\bgarde\b|puissan/],["le Minervois est plus large, à 94 % rouge",/\blarge|\b94\b|grand/],["même logique que Boutenac dans les Corbières",/boutenac|corbieres/]]
};
const CEP_LBL=tri([].concat(...REG.map(r=>LBL[r[0]].flatMap(L=>L.all.concat(L.cep)))).map(canon).concat(["Cabernet franc","Tannat","Sémillon","Malbec","Meunier","Rolle (vermentino)"]));
const CEP_VIN=tri([].concat(...VINS.map(w=>w.cp)).concat(["Roussanne","Bourboulenc","Mauzac","Folle noire","Auxerrois","Chenin","Merlot","Viognier","Clairette","Cinsault"]));

/* ---------- état ---------- */
const KEY="oeno-blanc-v1",DUREE={tout:180,theo:90,degu:90};
const MODES={tout:"Examen complet",theo:"Théorie seule",degu:"Dégustation et accords"};
let S={cur:null,hist:[],vus:{}};
try{const x=JSON.parse(localStorage.getItem(KEY)||"null");if(x&&typeof x==="object")S=Object.assign(S,x);}catch(e){}
if(!Array.isArray(S.hist))S.hist=[];if(!S.vus||typeof S.vus!=="object")S.vus={};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}};
const vin=id=>VINS.find(w=>w.id===id),etq=k=>{const p=k.split(":");return LBL[p[0]]&&LBL[p[0]][+p[1]];};
/* une copie enregistrée avec d'anciennes données ne doit pas bloquer la page */
if(S.cur&&!(S.cur.lbl.every(etq)&&S.cur.vin.every(vin)))S.cur=null;
const box=document.createElement("div");box.className="bl";host.appendChild(box);
let vue={p:"e",i:0},conf=false,tic=null,avant=0;

/* ---------- tirage : les moins vus d'abord, jamais deux fois le même cépage dans une série ---------- */
const goutees=()=>REG.filter(r=>document.querySelector('#degustations .block[data-r="'+r[2]+'"] article.wine')).map(r=>r[0]);
function regions(scope){
  const k=scope==="vues"?goutees():REG.map(r=>r[0]);const base=k.length?k:REG.map(r=>r[0]);
  const out=[];while(out.length<5)out.push(...shuf(base.slice()));
  return shuf(out.slice(0,5));
}
function tirer(regs,liste,cle,refus){
  const out=[],vus=x=>S.vus[cle(x)]||0;
  regs.forEach(r=>{
    const c=shuf(liste(r)).filter(x=>!out.includes(x)).sort((a,b)=>vus(a)-vus(b));
    out.push(c.find(x=>!refus(x,out))||c[0]);
  });
  out.forEach(x=>{S.vus[cle(x)]=vus(x)+1;});
  return out;
}
function nouveau(mode,scope){
  const lbl=mode==="degu"?[]:tirer(regions(scope),r=>LBL[r].map((_,i)=>r+":"+i),x=>"l "+x,(x,o)=>o.some(y=>etq(y).oq===etq(x).oq));
  const vins=mode==="theo"?[]:tirer(regions(scope),r=>VINS.filter(w=>w.r===r).map(w=>w.id),x=>"v "+x,(x,o)=>o.some(y=>vin(y).cp[0]===vin(x).cp[0]||(vin(y).st==="li"&&vin(x).st==="li")));
  S.cur={t:Date.now(),mode,scope,el:0,run:true,lbl,vin:vins,a:{e:lbl.map(()=>({c:["","","",""]})),d:vins.map(()=>({}))},fini:false};
  vue={p:lbl.length?"e":"d",i:0};conf=false;save();demarrer();rendre(true);
}

/* ---------- chrono : il s'arrête quand on quitte la page ou l'exercice ---------- */
const deux=n=>String(n).padStart(2,"0");
const duree=ms=>{const s=Math.max(0,Math.floor(ms/1000));return Math.floor(s/3600)+" h "+deux(Math.floor(s/60)%60)+" min";};
function reste(){return DUREE[S.cur.mode]*6e4-S.cur.el;}
function afficheTemps(){
  const t=box.querySelector(".bl-t");if(!t||!S.cur)return;
  const r=reste(),s=Math.floor(Math.abs(r)/1000);
  t.textContent=(r<0?"+ ":"")+Math.floor(s/3600)+":"+deux(Math.floor(s/60)%60)+":"+deux(s%60);
  t.classList.toggle("is-low",r<6e5);
  const l=box.querySelector(".bl-tl");if(l)l.textContent=r<0?"temps dépassé":"temps restant";
}
function demarrer(){avant=Date.now();clearInterval(tic);tic=setInterval(tick,1000);}
function tick(){
  if(!S.cur||S.cur.fini||!S.cur.run){clearInterval(tic);tic=null;return;}
  const n=Date.now(),dt=n-avant;avant=n;
  if(document.hidden||host.offsetParent===null){pause();return;}
  S.cur.el+=Math.min(dt,5000);afficheTemps();
  if(Math.floor(S.cur.el/5000)!==Math.floor((S.cur.el-dt)/5000))save();
}
function pause(){if(!S.cur||S.cur.fini)return;S.cur.run=false;clearInterval(tic);tic=null;save();rendre();}
document.addEventListener("visibilitychange",()=>{if(document.hidden&&S.cur&&S.cur.run&&!S.cur.fini)pause();});
window.addEventListener("pagehide",()=>{if(S.cur&&S.cur.run&&!S.cur.fini)save();}); /* en pause, tout est déjà gardé : un vieil onglet qu'on ferme n'écrase rien */
relireAuRetour(KEY,()=>S,x=>{if(S.cur&&S.cur.run)return;S=Object.assign({cur:null,hist:[],vus:{}},x);if(S.cur&&!(S.cur.lbl.every(etq)&&S.cur.vin.every(vin)))S.cur=null;if(box.firstChild)rendre();});

/* ---------- notation ---------- */
const net=s=>String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/œ/g,"oe").replace(/\b(1er|1re|premier)\b/g,"premier").replace(/\bst\b/g,"saint").replace(/[^a-z0-9]+/g," ").trim();
const MUETS=new Set("aop aoc igp vin vins appellation d de du des la le les l et en".split(" "));
const mots=s=>net(s).split(" ").filter(w=>w&&!MUETS.has(w));
function appJuste(k,rep){
  const L=etq(k),R=mots(rep);if(!R.length)return false;
  const imprime=new Set(L.l.flatMap(x=>mots(x[0])));
  return [L.app].concat(AUTRES[k]||[]).some(a=>{const A=mots(a);return A.every(w=>R.includes(w))&&R.every(w=>A.includes(w)||imprime.has(w));});
}
const demi=n=>Math.round(n*2)/2;
function cepages(L,c){
  const ok=[...new Set(L.all.map(canon))],mis=[...new Set((c||[]).filter(Boolean))],n=Math.min(4,ok.length);
  const bons=mis.filter(x=>ok.includes(x)),faux=mis.filter(x=>!ok.includes(x));
  return{pts:Math.max(0,demi(4*Math.min(n,bons.length)/n-faux.length)),bons,faux,ok,n};
}
/* question ouverte : les idées retrouvées dans la réponse */
function idees(k,rep){
  const n=net(rep);
  return IDEES[k].map(x=>{const c=x[1];if(!n)return false;return Array.isArray(c)?c[0].filter(w=>n.includes(w)).length>=c[1]:c.test(n);});
}
function noteE(j){
  const k=S.cur.lbl[j],L=etq(k),a=S.cur.a.e[j],r=k.split(":")[0],cp=cepages(L,a.c),q=a.qi||idees(k,a.q);
  const app=a.appok!=null?a.appok:appJuste(k,a.app);
  const l={reg:a.reg===r,sub:a.sub===L.sub,app,niv:a.niv===L.niv,vin:a.vin===L.vin};
  const qp=q.filter(Boolean).length;
  return{l,cp,q,qp,tot:(l.reg?1:0)+(l.sub?1:0)+(l.app?1:0)+(l.niv?4:0)+(l.vin?4:0)+cp.pts+qp};
}
function noteD(j){
  const w=vin(S.cur.vin[j]),a=S.cur.a.d[j],l={reg:a.reg===w.r,cep:w.cp.includes(a.cep)};let tot=(l.reg?5:0)+(l.cep?5:0);
  CASES.forEach(c=>{l[c[0]]=w.v[c[0]].includes(a[c[0]]);if(l[c[0]])tot+=2;});
  return{l,tot};
}
function noteA(j){
  const w=vin(S.cur.vin[j]),k=clePlat(S.cur.a.d[j].plat);
  if(!k)return 0;if(w.pl.includes(k))return 20;
  return PLATS[k][1].split(" ").includes(w.st)?10:0;
}
function bilan(){
  const s=a=>a.reduce((x,y)=>x+y,0),o={};
  if(S.cur.lbl.length)o.e=s(S.cur.lbl.map((_,j)=>noteE(j).tot));
  if(S.cur.vin.length){o.d=s(S.cur.vin.map((_,j)=>noteD(j).tot));o.a=s(S.cur.vin.map((_,j)=>noteA(j)));}
  const v=Object.values(o);o.m=demi(s(v)/v.length);o.r=demi(s(v.map(x=>Math.max(50,x)))/v.length);
  return o;
}
const f1=n=>String(n).replace(".",",");
const ou=l=>l.length<2?l.join(""):l.slice(0,-1).join(", ")+" ou "+l[l.length-1];

/* ---------- affichage : accueil de l'épreuve ---------- */
const NOMS=[["e","Étiquettes"],["d","Dégustation"],["a","Accords"]];
function rendre(haut){
  if(!S.cur)accueil();else if(S.cur.fini)correction();else if(!S.cur.run)enPause();else copie();
  if(haut)host.scrollIntoView({block:"start"});
}
function historique(){
  if(!S.hist.length)return "";
  return '<div class="bl-hist"><p class="mini">Mes examens blancs</p><div class="bl-tw"><table><thead><tr><th>Date</th><th>Étiq.</th><th>Dég.</th><th>Acc.</th><th>Moyenne</th></tr></thead><tbody>'+
    S.hist.slice(-8).reverse().map(h=>{const d=new Date(h.t);return '<tr><td>'+deux(d.getDate())+"/"+deux(d.getMonth()+1)+'</td>'+["e","d","a"].map(k=>'<td>'+(h[k]==null?"–":f1(h[k]))+'</td>').join("")+'<td><b>'+f1(h.m)+'</b></td></tr>';}).join("")+'</tbody></table></div></div>';
}
function accueil(){
  const g=goutees(),manque=REG.filter(r=>!g.includes(r[0]));
  box.innerHTML='<p class="ex-prompt">Cinq étiquettes, puis cinq vins à l\'aveugle, avec un plat pour chacun. À la place du verre, un texte décrit ce que l\'on voit, sent et goûte : à vous de le traduire dans les mots de la fiche. La correction arrive à la fin, comme le vrai jour.</p>'+
    '<div class="frow"><label class="lab" for="blMode">Épreuves</label><select id="blMode"><option value="tout">Examen complet · 3 h</option><option value="theo">Théorie seule, les étiquettes · 1 h 30</option><option value="degu">Dégustation et accords · 1 h 30</option></select></div>'+
    '<div class="frow"><label class="lab" for="blScope">Régions</label><select id="blScope"><option value="tout">Les cinq régions, comme à l\'examen</option>'+(manque.length&&g.length?'<option value="vues">Les régions déjà goûtées en classe</option>':'')+'</select></div>'+
    (manque.length?'<p class="bl-note">'+esc(manque.map(r=>r[1]).join(", "))+' : aucun vin de ces cours sur le site pour l\'instant, ce sont donc surtout des vins types.</p>':'')+
    '<div class="ex-foot"><p class="bl-note">Le chrono se met en pause si vous quittez la page. La copie reste dans ce navigateur.</p><button type="button" class="btn" data-go="start">Commencer</button></div>'+historique();
}
function enPause(){
  box.innerHTML='<div class="bl-pause"><p class="kicker">'+esc(MODES[S.cur.mode])+'</p><p class="q-def">En pause</p><p>Il reste '+(reste()>0?duree(reste()):"0 min, le temps est dépassé")+'. '+avancement()+'</p>'+
    '<div class="ex-actions"><button type="button" class="btn" data-go="resume">Reprendre</button><button type="button" class="btn ghost" data-go="'+(conf?"quitoui":"quit")+'">'+(conf?"Oui, effacer cette copie":"Abandonner")+'</button></div></div>';
}

/* ---------- affichage : la copie ---------- */
function pleinE(a){return[a.reg,a.sub,a.app,a.niv,a.vin,(a.c||[]).some(Boolean),(a.q||"").trim()].filter(Boolean).length/7;}
function pleinD(a){return[a.reg,a.cep,a.plat].concat(CASES.map(c=>a[c[0]])).filter(Boolean).length/8;}
const plein=(p,j)=>p==="e"?pleinE(S.cur.a.e[j]):pleinD(S.cur.a.d[j]);
function avancement(){
  const t=S.cur.lbl.map((_,j)=>plein("e",j)).concat(S.cur.vin.map((_,j)=>plein("d",j))),n=t.filter(x=>x===1).length;
  return "Réponses complètes : "+n+" sur "+t.length+".";
}
const opts=(l,v,vide)=>'<option value="">'+vide+'</option>'+l.map(x=>{const y=Array.isArray(x)?x:[x,x];return '<option value="'+esc(y[0])+'"'+(y[0]===v?" selected":"")+'>'+esc(y[1])+'</option>';}).join("");
const champ=(id,lab,pts,html)=>'<div class="frow"><label class="lab" for="'+id+'">'+lab+' <span class="pts">'+pts+'</span></label>'+html+'</div>';
function etiquette(k){
  const L=etq(k);
  return '<div class="lbl" aria-label="Étiquette">'+L.l.map(x=>'<span class="lbl-l lbl-'+x[1]+'">'+(x[2]?'<span class="lbl-m">effacé</span>':esc(x[0]))+'</span>').join("")+
    (ADRESSE[k]?'<span class="lbl-l lbl-men">'+esc(ADRESSE[k])+'</span>':'')+'<span class="lbl-l lbl-foot">75 cl · Mis en bouteille à la propriété</span></div>';
}
function verre(w){
  const a={"Pâle":.42,"Moyenne":.72,"Profonde":.97}[w.v.rob[0]];
  return '<span class="bl-verre" style="--c:'+w.c+';--a:'+a+'" aria-hidden="true"><b>France 1</b></span>';
}
function recit(w){
  return '<div class="bl-vin">'+verre(w)+'<dl><dt>Œil</dt><dd>'+esc(w.o)+'</dd><dt>Nez</dt><dd>'+esc(w.z)+'</dd><dt>Bouche</dt><dd>'+esc(w.b)+'</dd>'+(w.h?'<dt>Indice</dt><dd>'+esc(w.h)+'</dd>':'')+'</dl></div>';
}
function copie(){
  const p=vue.p,i=vue.i,E=S.cur.lbl.length,D=S.cur.vin.length;
  const pil=(q,j,t)=>{const f=plein(q,j);return '<button type="button" data-vue="'+q+j+'" class="'+(f===1?"is-full":f?"is-part":"")+'" aria-current="'+(p===q&&i===j)+'" aria-label="'+(q==="e"?"Étiquette ":"Vin ")+(j+1)+(f===1?", complet":f?", entamé":", vide")+'">'+t+'</button>';};
  let h='<div class="bl-bar"><p><span class="bl-t" role="timer"></span> <span class="bl-tl mini"></span></p><button type="button" class="btn ghost" data-go="pause">Pause</button></div>'+
    '<nav class="bl-pil" aria-label="Questions">'+(E?'<div><span class="mini">Étiquettes</span>'+S.cur.lbl.map((_,j)=>pil("e",j,j+1)).join("")+'</div>':'')+(D?'<div><span class="mini">Vins</span>'+S.cur.vin.map((_,j)=>pil("d",j,j+1)).join("")+'</div>':'')+'</nav>';
  if(p==="e"){
    const k=S.cur.lbl[i],L=etq(k),a=S.cur.a.e[i];
    h+='<p class="kicker bl-h">Étiquette '+(i+1)+' sur '+E+' · /20</p>'+etiquette(k)+'<div class="bl-form">'+
      champ("bl-reg","Région","/1",'<select id="bl-reg" data-f="reg">'+opts(REG,a.reg,"— région —")+'</select>')+
      champ("bl-sub","Sous-région, à défaut le département","/1",'<select id="bl-sub" data-f="sub"'+(a.reg?"":" disabled")+'>'+opts(a.reg?SUB[a.reg]:[],a.sub,a.reg?"— sous-région —":"— d'abord la région —")+'</select>')+
      champ("bl-app","Appellation","/1",'<input id="bl-app" data-f="app" type="text" autocomplete="off" autocapitalize="words" spellcheck="false" value="'+esc(a.app||"")+'">')+
      champ("bl-niv","Niveau hiérarchique","/4",'<select id="bl-niv" data-f="niv">'+opts(NIV,a.niv,"— niveau —")+'</select>')+
      champ("bl-vin","Vinification","/4",'<select id="bl-vin" data-f="vin">'+opts(VIN,a.vin,"— vinification —")+'</select>')+
      '<fieldset class="bl-cep"><legend class="lab">Quatre cépages autorisés <span class="pts">/4</span></legend><div>'+[0,1,2,3].map(n=>'<select data-c="'+n+'" aria-label="Cépage '+(n+1)+'">'+opts(CEP_LBL,(a.c||[])[n],"— cépage "+(n+1)+" —")+'</select>').join("")+'</div><p class="bl-note">Laissez vide si l\'appellation en admet moins de quatre : un cépage en trop retire un point.</p></fieldset>'+
      champ("bl-q",esc(L.oq),"/5",'<textarea id="bl-q" data-f="q" rows="5">'+esc(a.q||"")+'</textarea>')+'</div>';
  }else{
    const w=vin(S.cur.vin[i]),a=S.cur.a.d[i];
    h+='<p class="kicker bl-h">Vin '+(i+1)+' sur '+D+' · '+({b:"blanc",g:"rosé",r:"rouge"}[w.t])+' · /20 et un plat</p>'+recit(w)+'<div class="bl-form">'+
      champ("bl-reg","Région","/5",'<select id="bl-reg" data-f="reg">'+opts(REG,a.reg,"— région —")+'</select>')+
      champ("bl-cep","Cépage prédominant","/5",'<select id="bl-cep" data-f="cep">'+opts(CEP_VIN,a.cep,"— cépage —")+'</select>')+
      CASES.map(c=>{const t=c[0]==="dt"&&w.t==="r",l=t?TANIN:c[2];return '<fieldset class="bl-seg"><legend class="lab">'+(t?"Tanin":c[1])+' <span class="pts">/2</span></legend><div class="n'+l.length+'">'+l.map(x=>'<label><input type="radio" name="bl-'+c[0]+'" data-f="'+c[0]+'" value="'+x+'"'+(a[c[0]]===x?" checked":"")+'><span>'+x+'</span></label>').join("")+'</div></fieldset>';}).join("")+
      champ("bl-plat","Le plat, dans la liste de l'examen","/20",'<select id="bl-plat" data-f="plat">'+opts(METS,a.plat,"— un plat —")+'</select>')+'</div>';
  }
  const ord=S.cur.lbl.map((_,j)=>"e"+j).concat(S.cur.vin.map((_,j)=>"d"+j)),n=ord.indexOf(p+i);
  h+='<div class="ex-foot"><p class="bl-note" aria-live="polite">'+(conf?'<b>Rendre maintenant ?</b> '+avancement()+' Les cases vides valent zéro.':avancement())+'</p><div class="ex-actions">'+
    (conf?'<button type="button" class="btn ghost" data-go="non">Continuer</button><button type="button" class="btn" data-go="oui">Rendre la copie</button>':
    (n?'<button type="button" class="btn ghost" data-vue="'+ord[n-1]+'">Précédent</button>':'')+(n<ord.length-1?'<button type="button" class="btn ghost" data-go="rendre">Rendre la copie</button><button type="button" class="btn" data-vue="'+ord[n+1]+'">Suivant</button>':'<button type="button" class="btn" data-go="rendre">Rendre la copie</button>'))+'</div></div>';
  box.innerHTML=h;afficheTemps();
  const bar=document.querySelector(".bar");if(bar)box.style.setProperty("--bl-top",bar.offsetHeight+"px");
}

/* ---------- affichage : la correction ---------- */
function ligne(lab,pts,sur,mis,juste,ok,plus){
  return '<div class="bl-l '+(ok===true?"good":ok===false?"bad":"part")+'"><span class="bl-lab">'+lab+'</span><span class="bl-pts">'+f1(pts)+' / '+sur+'</span><p>'+(mis?esc(mis):'<i>vide</i>')+(ok===true?'':' <b class="fix">'+juste+'</b>')+(plus||'')+'</p></div>';
}
function correction(){
  const b=bilan(),c=S.cur,bas=NOMS.filter(x=>b[x[0]]!=null&&b[x[0]]<50);
  let h='<div class="bl-res"><p class="kicker">'+esc(MODES[c.mode])+' · rendu en '+duree(c.el)+'</p><p class="bl-moy"><b>'+f1(b.m)+'</b> / 100</p><div class="bl-notes">'+
    NOMS.filter(x=>b[x[0]]!=null).map(x=>'<div class="'+(b[x[0]]<50?"bad":"good")+'"><span>'+x[1]+'</span><b>'+f1(b[x[0]])+'</b></div>').join("")+'</div>'+
    (bas.length?'<p>'+(bas.length>1?'Sous 50, '+bas.map(x=>x[1].toLowerCase()).join(" et ")+' comptent':bas[0][1]+' : sous 50, l\'épreuve compte')+' pour 50 si les acquis sont atteints. La moyenne serait alors de <b>'+f1(b.r)+'</b>.</p>':'')+'</div>';
  if(c.lbl.length)h+='<p class="ex-prompt">Reste une chose à faire : ouvrir chaque étiquette et relire la question ouverte. Cinq idées y sont attendues, un point chacune ; celles qui semblent se trouver dans votre réponse sont déjà cochées, vous avez le dernier mot.</p><h4 class="mini">Étiquettes</h4>'+c.lbl.map((k,j)=>{
    const L=etq(k),a=c.a.e[j],N=noteE(j),r=k.split(":")[0];
    return '<details class="more bl-d" data-d="e'+j+'"><summary>'+esc(L.app)+' <span class="pts">'+f1(N.tot)+' / 20</span></summary>'+etiquette(k)+
      ligne("Région",N.l.reg?1:0,1,nomReg(a.reg),esc(nomReg(r)),N.l.reg)+ligne("Sous-région",N.l.sub?1:0,1,a.sub,esc(L.sub),N.l.sub)+
      ligne("Appellation",N.l.app?1:0,1,a.app,esc(L.app),N.l.app,(a.app||"").trim()&&(!N.l.app||a.appok)?' <button type="button" class="bl-ok" data-app="'+j+'">'+(a.appok?"compter faux":"compter juste")+'</button>':'')+
      ligne("Niveau",N.l.niv?4:0,4,a.niv,esc(L.niv),N.l.niv,L.xniv?' <span class="bl-x">'+esc(L.xniv)+'</span>':'')+ligne("Vinification",N.l.vin?4:0,4,a.vin,esc(L.vin),N.l.vin)+
      ligne("Cépages",N.cp.pts,4,(a.c||[]).filter(Boolean).join(", "),(N.cp.n===1?"Un seul admis : ":N.cp.ok.length>4?"Quatre parmi : ":"Autorisés : ")+esc(N.cp.ok.join(", ")),N.cp.pts===4?true:N.cp.pts?null:false,N.cp.faux.length?' <span class="bl-x">En trop : '+esc(N.cp.faux.join(", "))+'.</span>':'')+
      '<div class="bl-q"><p><b>'+esc(L.oq)+'</b></p><p class="bl-rep">'+((a.q||"").trim()?esc(a.q).replace(/\n/g,"<br>"):'<i>Pas de réponse.</i>')+'</p><div class="explain">'+L.oa+'</div>'+
      '<p class="bl-note">Dans votre réponse, il y a :</p><ul class="bl-id">'+IDEES[k].map((x,n)=>'<li><label><input type="checkbox" data-q="'+j+'" data-n="'+n+'"'+(N.q[n]?" checked":"")+'><span>'+esc(x[0])+'</span></label></li>').join("")+'</ul><p><b class="bl-qp">'+N.qp+' / 5</b></p></div></details>';}).join("");
  if(c.vin.length)h+='<h4 class="mini">Vins et accords</h4>'+c.vin.map((id,j)=>{
    const w=vin(id),a=c.a.d[j],N=noteD(j),A=noteA(j);
    return '<details class="more bl-d" data-d="d'+j+'"><summary>'+esc(w.n)+' <span class="pts">'+f1(N.tot)+' / 20 · plat '+A+' / 20</span></summary><p class="bl-note">'+esc(w.d)+(w.f?' · <a href="#'+w.f+'">revoir les vins de ce cours</a>':'')+'</p>'+recit(w)+
      ligne("Région",N.l.reg?5:0,5,nomReg(a.reg),esc(nomReg(w.r)),N.l.reg)+ligne("Cépage",N.l.cep?5:0,5,a.cep,esc(ou(w.cp)),N.l.cep)+
      CASES.map(q=>ligne(q[0]==="dt"&&w.t==="r"?"Tanin":q[1],N.l[q[0]]?2:0,2,a[q[0]],esc(ou(w.v[q[0]]).toLowerCase()),N.l[q[0]])).join("")+
      ligne("Plat",A,20,a.plat,(A===10?"Défendable avec ce style de vin. ":"")+(w.pc?"L'accord du cours : ":"À proposer : ")+ou(w.pl.map(k=>"« "+esc(plat(k))+" »")),A===20?true:A?null:false)+
      '<div class="explain">'+esc(w.x)+'</div></details>';}).join("");
  const rev=REG.filter(r=>{let n=0,t=0;c.lbl.forEach((k,j)=>{if(k.startsWith(r[0]+":")){n+=noteE(j).tot;t+=20;}});c.vin.forEach((id,j)=>{if(vin(id).r===r[0]){n+=noteD(j).tot;t+=20;}});return t&&n/t<.6;});
  if(rev.length)h+='<p class="ex-prompt">À revoir en premier : '+rev.map(r=>'<a href="#r-'+r[2]+'">'+esc(r[1])+'</a>').join(", ")+'.</p>';
  h+='<div class="ex-foot"><p class="bl-note">Points par case : ma lecture de la feuille d\'examen. Un plat défendable vaut 10, une règle de ce site : le prof peut noter autrement.</p><button type="button" class="btn" data-go="fin">Nouvel examen blanc</button></div>'+historique();
  const ouverts=[...box.querySelectorAll("details[open]")].map(d=>d.dataset.d);
  box.innerHTML=h;ouverts.forEach(d=>{const e=box.querySelector('[data-d="'+d+'"]');if(e)e.open=true;});
}
function noter(){const b=bilan(),h={t:S.cur.t,mode:S.cur.mode,el:S.cur.el,m:b.m};["e","d","a"].forEach(k=>{if(b[k]!=null)h[k]=b[k];});
  const i=S.hist.findIndex(x=>x.t===S.cur.t);if(i<0)S.hist.push(h);else S.hist[i]=h;S.hist=S.hist.slice(-30);save();}

/* ---------- actions ---------- */
box.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.vue){vue={p:d.vue[0],i:+d.vue.slice(1)};conf=false;rendre();box.querySelector(".bl-h").scrollIntoView({block:"start"});return;}
  if(d.app!=null){const a=S.cur.a.e[+d.app];a.appok=a.appok?null:true;noter();rendre();return;}
  switch(d.go){
    case"start":nouveau(document.getElementById("blMode").value,document.getElementById("blScope").value);break;
    case"pause":pause();break;
    case"resume":S.cur.run=true;conf=false;save();demarrer();rendre(true);break;
    case"quit":conf=true;rendre();break;
    case"quitoui":S.cur=null;conf=false;save();rendre(true);break;
    case"rendre":conf=true;rendre();break;
    case"non":conf=false;rendre();break;
    case"oui":S.cur.fini=true;S.cur.run=false;conf=false;noter();rendre(true);break;
    case"fin":S.cur=null;save();rendre(true);break;
  }
});
function saisie(e){
  const t=e.target;if(!S.cur)return;
  if(S.cur.fini){if(t.dataset.q!=null){const j=+t.dataset.q,a=S.cur.a.e[j];a.qi=noteE(j).q.slice();a.qi[+t.dataset.n]=t.checked;noter();const y=window.scrollY;rendre();window.scrollTo({top:y,behavior:"instant"});}return;}const a=S.cur.a[vue.p][vue.i];
  if(t.dataset.c!=null){a.c[+t.dataset.c]=t.value;}
  else if(t.dataset.f){a[t.dataset.f]=t.value;
    if(vue.p==="e"&&t.dataset.f==="reg"){a.sub="";const s=document.getElementById("bl-sub");s.disabled=!t.value;s.innerHTML=opts(t.value?SUB[t.value]:[],"",t.value?"— sous-région —":"— d'abord la région —");}}
  else return;
  save();
  const f=plein(vue.p,vue.i),b=box.querySelector('.bl-pil [data-vue="'+vue.p+vue.i+'"]');
  if(b)b.className=f===1?"is-full":f?"is-part":"";
  const m=box.querySelector(".ex-foot .bl-note");if(m&&!conf)m.textContent=avancement();
}
box.addEventListener("change",saisie);
box.addEventListener("input",e=>{if(/^(INPUT|TEXTAREA)$/.test(e.target.tagName)&&e.target.type!=="radio")saisie(e);});

if(S.cur&&!S.cur.fini)S.cur.run=false; /* on revient toujours sur une copie en pause */
if(S.cur&&!S.cur.lbl.length)vue={p:"d",i:0};
EX.blanc=()=>rendre();
window.BLANC={VINS,PLATS,CASES,TANIN,CEP_VIN,CEP_LBL,LBL,SUB,NIV,VIN,ADRESSE,IDEES,appJuste,idees,cepages,etq,vin,get S(){return S;}};
})();
