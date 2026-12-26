/* ===== Module France 1 : exercices au format de l'examen pour la Bourgogne, le Rhône, la Provence-Corse et le Languedoc-Roussillon =====
   Même modèle que l'Alsace (js/app.js). Les réponses viennent des cours (js/annee.js).
   Une région = une entrée de FR1 :
     k préfixe des exercices · id région (js/programme.js) · n nom · cours liens de rappel
     qcm [question, [bonne réponse, autres…], explication]
     sub sous-régions proposées · lbl étiquettes : l lignes [texte, style, 1 si effacé], app, niv, sub, vin, cep (à citer), all (autorisés), non (cépages accessoires à ne jamais proposer comme mauvaise réponse), xniv, oq question, oa réponse modèle
     cep {c cépage, k indices} · qual [vin · critère, bonne réponse, [autres], explication] : pour un vin goûté en classe, la réponse est celle de la fiche corrigée
     Une étiquette dont l'appellation existe en plusieurs couleurs porte sa couleur ; une appellation effacée garde un indice qui n'en désigne qu'une.
     acc [vin, profil, [bons plats], [mauvais plats], explication] : les plats sont ceux de YEAR.modules[0].mets, au mot près. */
(function(){
const FR1=[
/* ---------------- BOURGOGNE ET BEAUJOLAIS ---------------- */
{k:"bo",id:"bourgogne",n:"Bourgogne et Beaujolais",cours:["bourgogne1","bourgogne2","bourgogne3","bourgogne4"],
qcm:[
 ["Combien de niveaux compte la hiérarchie des AOP de Bourgogne ?",["4","2","3","5"],"Régionales, communales, communales 1er cru, grands crus : 84 AOP au total."],
 ["Quelle part de la production représentent les grands crus de Bourgogne ?",["1 %","10 %","38 %","51 %"],"Régionales 51 %, communales 38 %, 1ers crus 10 %, grands crus 1 %."],
 ["Qu'est-ce qu'un « climat » en Bourgogne ?",["Une parcelle délimitée aux qualités uniques","Le temps qu'il fait dans l'année","Un assemblage de villages","Un domaine classé"],"635 climats sont classés 1er cru."],
 ["Que lit-on sur l'étiquette d'un grand cru de la Côte d'Or ?",["Le nom du climat seul, avec « Grand Cru »","Le nom de la commune et du climat","Le nom de la commune seul","Le cépage et la commune"],"Un grand cru est une AOP autonome : Chambertin, et non Gevrey-Chambertin."],
 ["Comment s'écrit un 1er cru ?",["Commune + climat + « 1er cru »","Climat seul + « 1er cru »","Bourgogne + climat","Commune + cépage"],"Exemple : Rully 1er cru suivi du nom du climat."],
 ["Quel sol est typique de Chablis ?",["Le kimméridgien","Le granite","Les schistes","Les galets roulés"],"Des marnes et calcaires riches en petites huîtres fossiles (Exogyra virgula)."],
 ["Combien de climats forment le Chablis grand cru ?",["7","4","33","40"],"Valmur, Bougros, Les Grenouilles, Blanchot, Vaudésir, Les Clos, Les Preuses. Il y a 40 climats en 1er cru."],
 ["Quel est le cépage de Saint-Bris ?",["Sauvignon","Chardonnay","Aligoté","Pinot noir"],"L'exception du Grand Auxerrois."],
 ["Laquelle de ces AOP du Grand Auxerrois est uniquement rouge ?",["Irancy","Vézelay","Saint-Bris","Petit Chablis"],"Vézelay est uniquement blanc."],
 ["Combien de grands crus compte la Côte de Nuits ?",["24","8","33","9"],"24 en Côte de Nuits, 8 en Côte de Beaune, plus Chablis grand cru : 33."],
 ["Quelle est la seule AOP communale de Bourgogne qui produit du rosé ?",["Marsannay","Fixin","Mercurey","Irancy"],"Au nord de la Côte de Nuits."],
 ["Quel village compte 9 grands crus, dont Chambertin ?",["Gevrey-Chambertin","Vosne-Romanée","Morey-Saint-Denis","Chambolle-Musigny"],"Dont aussi Chambertin-Clos de Bèze, Charmes, Griotte, Latricières, Mazis…"],
 ["Quel est le plus grand des grands crus de la Côte de Nuits ?",["Clos de Vougeot","La Romanée-Conti","Musigny","Chambertin"],"51 ha. La Romanée-Conti n'en fait que 1,81."],
 ["Dans quelle commune se trouve La Romanée-Conti ?",["Vosne-Romanée","Gevrey-Chambertin","Vougeot","Nuits-Saint-Georges"],"Monopole du Domaine de la Romanée-Conti, comme La Tâche."],
 ["Quelle commune de la Côte de Nuits n'a pas de grand cru ?",["Nuits-Saint-Georges","Vougeot","Chambolle-Musigny","Morey-Saint-Denis"],"Elle a des 1ers crus, pas de grand cru."],
 ["Le Montrachet est…",["un grand cru uniquement blanc","un grand cru rouge et blanc","un 1er cru de Meursault","une AOP régionale"],"À cheval sur Puligny et Chassagne, au sud de la Côte de Beaune."],
 ["Lesquels de ces villages ne font que du rouge ?",["Volnay et Pommard","Meursault et Puligny","Rully et Givry","Santenay et Beaune"],"Avec Blagny et la Côte de Beaune-Villages."],
 ["Meursault possède…",["des 1ers crus mais pas de grand cru","4 grands crus","uniquement des vins rouges","ni 1er cru ni grand cru"],"Grand village de blancs de chardonnay."],
 ["Quelle AOP est à 100 % aligoté ?",["Bouzeron","Montagny","Rully","Saint-Véran"],"En Côte chalonnaise."],
 ["La Côte chalonnaise possède…",["des 1ers crus, mais pas de grand cru","8 grands crus","ni 1er cru ni grand cru","uniquement des vins blancs"],"Bouzeron, Rully, Mercurey, Givry, Montagny."],
 ["Depuis quand Pouilly-Fuissé a-t-il des 1ers crus ?",["2020","1936","1855","2007"],"Pouilly-Loché et Pouilly-Vinzelles ont suivi : 2025 selon le cours ; l'INAO les a reconnus fin 2024, pour le millésime 2024."],
 ["Combien de crus compte le Beaujolais ?",["10","7","12","38"],"Tous rouges, en gamay. 38 est le nombre de villages du Beaujolais-Villages."],
 ["Quel cépage domine le Beaujolais ?",["Gamay noir à jus blanc","Pinot noir","Syrah","Poulsard"],"Le Beaujolais n'a ni grand cru ni 1er cru."],
 ["Lequel de ces noms n'est pas un cru du Beaujolais ?",["Mercurey","Morgon","Juliénas","Chiroubles"],"Mercurey est en Côte chalonnaise."],
 ["Qu'est-ce que la macération carbonique ?",["Des grappes entières en cuve saturée de CO₂, avec fermentation dans chaque baie","Du gaz ajouté au vin fini","Une deuxième fermentation en bouteille","Une macération des peaux après fermentation"],"Elle donne des vins très fruités et peu tanniques."],
 ["Quand le Beaujolais nouveau est-il mis en vente ?",["Le 3e jeudi de novembre","Le 1er décembre","Le 11 novembre","Le 2e mardi d'octobre"],"Environ la moitié de la production, selon le cours."],
 ["Qui interdit le gamay en Bourgogne en 1395 ?",["Philippe le Hardi","Napoléon III","Les moines cisterciens","Charlemagne"],"Duc de Bourgogne. La première vente des Hospices de Beaune date de 1859."]
],
sub:["Chablis et Grand Auxerrois","Côte de Nuits","Côte de Beaune","Côte chalonnaise","Mâconnais","Beaujolais","Toute la région (AOP régionale)"],
lbl:[
 {l:[["Chambertin","cru"],["Grand Cru","men",1],["2019","mil"]],app:"Chambertin",niv:"AOP Grand Cru",sub:"Côte de Nuits",vin:"Rouge classique",cep:["Pinot noir"],all:["Pinot noir"],non:["Pinot blanc","Pinot gris","Chardonnay"],
  xniv:"Le climat apparaît seul, sans nom de commune : c'est un grand cru, une AOP autonome.",
  oq:"Présentez le niveau hiérarchique de cette appellation",
  oa:"<b>AOP grand cru</b>, le sommet de la hiérarchie : 33 grands crus, <b>1 % de la production</b>. Chacun est une <b>AOP autonome</b> : seuls le nom du climat et « Grand Cru » figurent sur l'étiquette. Le Chambertin (13 ha) est l'un des 9 grands crus de Gevrey-Chambertin, en Côte de Nuits. Pinot noir, vin de grande garde."},
 {l:[["Gevrey-Chambertin","app"],["2021","mil"]],app:"Gevrey-Chambertin",niv:"AOP Communale",sub:"Côte de Nuits",vin:"Rouge classique",cep:["Pinot noir"],all:["Pinot noir"],non:["Pinot blanc","Pinot gris","Chardonnay"],
  xniv:"Le nom de la commune, sans climat ni « 1er cru » : communale. À ne pas confondre avec le grand cru Chambertin.",
  oq:"Quelle différence avec une étiquette « Chambertin Grand Cru » ?",
  oa:"<b>Gevrey-Chambertin</b> est l'<b>AOP communale</b> : les vignes de la commune. <b>Chambertin</b> est un <b>climat</b> précis de 13 ha, classé grand cru, avec sa propre AOP. La commune a ajouté à son nom celui de son climat le plus célèbre. Les communales font 38 % de la production, les grands crus 1 %."},
 {l:[["Chablis Grand Cru","app",1],["Les Clos","cru"],["2020","mil"]],app:"Chablis Grand Cru",niv:"AOP Grand Cru",sub:"Chablis et Grand Auxerrois",vin:"Pressurage direct",cep:["Chardonnay"],all:["Chardonnay"],
  xniv:"Les Clos est l'un des 7 climats du Chablis grand cru.",
  oq:"Expliquez l'échelle des appellations de Chablis",
  oa:"Quatre échelons : <b>Petit Chablis</b> → <b>Chablis</b> → <b>Chablis 1er cru</b> (40 climats) → <b>Chablis grand cru</b> (7 climats : Valmur, Bougros, Les Grenouilles, Blanchot, Vaudésir, Les Clos, Les Preuses). Toujours du chardonnay. Sol <b>kimméridgien</b>, marnes à petites huîtres fossiles : des blancs vifs et minéraux."},
 {l:[["Rully","app"],["1er Cru","men",1],["Chapitre","cru"],["Rouge","men"],["2018","mil"]],app:"Rully 1er Cru",niv:"AOP 1er Cru",sub:"Côte chalonnaise",vin:"Rouge classique",cep:["Pinot noir"],all:["Pinot noir"],non:["Pinot blanc","Pinot gris","Chardonnay"],
  xniv:"Commune + nom d'un climat classé : 1er cru. Vin goûté en cours ; ce climat existe aussi en blanc.",
  oq:"Présentez le niveau hiérarchique de cette appellation",
  oa:"<b>AOP communale 1er cru</b> : le nom de la commune, puis celui d'un <b>climat</b> classé, puis « 1er cru ». 635 climats, 10 % de la production, entre les communales et les grands crus. La <b>Côte chalonnaise</b> a des 1ers crus mais aucun grand cru. Rully existe en blanc (chardonnay) et en rouge (pinot noir)."},
 {l:[["Bouzeron","app"],["2024","mil"]],app:"Bouzeron",niv:"AOP Communale",sub:"Côte chalonnaise",vin:"Pressurage direct",cep:["Aligoté"],all:["Aligoté"],
  xniv:"Bouzeron est une commune de la Côte chalonnaise.",
  oq:"Qu'est-ce qui rend cette appellation particulière ?",
  oa:"C'est l'<b>AOP communale</b> consacrée à l'<b>aligoté, à 100 %</b>, alors que les autres blancs communaux de Bourgogne sont presque tous en <b>chardonnay</b>. Un vin vif, tendu, floral. Ailleurs, l'aligoté sort en <b>AOP régionale</b> Bourgogne Aligoté. Accord du cours : escargots à l'ail."},
 {l:[["Meursault","app"],["Le Limozin","cru"],["Blanc","men"],["2021","mil"]],app:"Meursault",niv:"AOP Communale",sub:"Côte de Beaune",vin:"Pressurage direct",cep:["Chardonnay"],all:["Chardonnay"],non:["Pinot blanc"],
  xniv:"Un nom de lieu-dit sans la mention « 1er cru » : on reste au niveau communal. Vin goûté en cours.",
  oq:"Le nom « Le Limozin » change-t-il le niveau de l'appellation ?",
  oa:"Non. Une <b>communale</b> peut porter le nom d'un <b>lieu-dit</b> (comme Pommard « Les Épenots »). Sans « 1er cru » écrit, le niveau reste communal. <b>Meursault</b> est un grand village de blancs de la Côte de Beaune : il a des 1ers crus, mais <b>pas de grand cru</b>."},
 {l:[["Corton-Charlemagne","app",1],["Grand Cru","men"],["Blanc","men"],["2019","mil"],["Domaine à Aloxe-Corton, Côte-d'Or","men"]],app:"Corton-Charlemagne",niv:"AOP Grand Cru",sub:"Côte de Beaune",vin:"Pressurage direct",cep:["Chardonnay"],all:["Chardonnay"],non:["Pinot blanc"],
  xniv:"La mention Grand Cru est visible. Un grand cru blanc à Aloxe-Corton : la colline de Corton.",
  oq:"Présentez les grands crus de la colline de Corton",
  oa:"Au nord de la Côte de Beaune, trois AOP grands crus : <b>Corton</b>, surtout rouge (pinot noir), qui peut être suivi d'un climat (Les Bressandes, Le Clos du Roi, Les Renardes…) ; <b>Corton-Charlemagne</b>, blanc de chardonnay ; <b>Charlemagne</b>, blanc, même aire et même cahier des charges."},
 {l:[["Morgon","app"],["Côte du Py","cru"],["2022","mil"]],app:"Morgon",niv:"AOP Communale",sub:"Beaujolais",vin:"Macération carbonique",cep:["Gamay"],all:["Gamay"],non:["Chardonnay","Aligoté","Melon de Bourgogne"],
  xniv:"Morgon est l'un des 10 crus : ici « cru » désigne une AOP communale. Le Beaujolais n'a ni 1er ni grand cru.",
  oq:"Expliquez la vinification pratiquée",
  oa:"<b>Macération carbonique</b> : grappes <b>entières</b>, ni éraflées ni foulées, en cuve fermée saturée de <b>CO₂</b>. La fermentation démarre <b>dans chaque baie</b>. Après quelques jours à quinze jours, à 25–32 °C, on presse et la fermentation classique s'achève avec les levures. Vins très fruités, peu tanniques. Les grappes devant rester entières, la vendange mécanique est interdite."},
 {l:[["Crémant de Bourgogne","app"],["Brut","men"]],app:"Crémant de Bourgogne",niv:"AOP Régionale",sub:"Toute la région (AOP régionale)",vin:"Méthode traditionnelle",cep:["Chardonnay","Pinot noir","Aligoté","Gamay"],all:["Chardonnay","Pinot noir","Aligoté","Gamay","Pinot blanc","Pinot gris","Melon de Bourgogne","Sacy"],
  xniv:"C'est l'une des 7 AOP régionales de Bourgogne.",
  oq:"Citez les AOP régionales de Bourgogne",
  oa:"Elles sont <b>7</b> et font 51 % de la production : <b>Bourgogne</b> (seul ou avec une dénomination : Hautes-Côtes de Nuits, Côte d'Or, Chitry, Épineuil…), <b>Bourgogne Aligoté</b>, <b>Bourgogne Passe-tout-grains</b> (pinot noir et gamay), <b>Bourgogne mousseux</b> (rouge), <b>Crémant de Bourgogne</b>, <b>Coteaux bourguignons</b>, <b>Mâcon</b>."},
 {l:[["Pouilly-Fuissé","app",1],["1er Cru","men"],["Les Perrières","cru"],["2020","mil"],["Domaine à Fuissé, Saône-et-Loire","men"]],app:"Pouilly-Fuissé 1er Cru",niv:"AOP 1er Cru",sub:"Mâconnais",vin:"Pressurage direct",cep:["Chardonnay"],all:["Chardonnay"],
  xniv:"« 1er Cru » et le nom du climat sont visibles. Il y a aussi des Perrières à Meursault : c'est l'adresse qui tranche. Vin goûté en cours.",
  oq:"Qu'est-ce qui est récent dans cette appellation ?",
  oa:"Le Mâconnais n'avait aucun 1er cru : ceux de <b>Pouilly-Fuissé</b> datent de <b>2020</b>, suivis par Pouilly-Loché et Pouilly-Vinzelles (2025 selon le cours, reconnus fin 2024). Il n'y a ni grand cru, ni AOP communale en rouge dans le Mâconnais. Chardonnay seul, vin complexe et ample."}
],
cep:[
 {c:"Chardonnay",k:["Le grand blanc de Bourgogne","Vif et minéral à Chablis","Rond et fruité dans le Mâconnais","Ample et gras à Meursault","Beurre et toasté avec l'élevage en fût","Accord du cours : Saint-Jacques snackées"]},
 {c:"Pinot noir",k:["Le grand rouge de la Côte de Nuits","Vinifié seul","Soyeux à Volnay","Charpenté à Pommard","Tanins fins, fruits rouges","Accord du cours : côte de veau aux girolles"]},
 {c:"Gamay",k:["Le rouge du Beaujolais","Macération carbonique","Très fruité, peu tannique","Granite et schistes pour les crus","Morgon et Moulin-à-Vent","Accord du cours : carré de porc saumuré"]},
 {c:"Aligoté",k:["Blanc vif, tendu et floral","Seul cépage de Bouzeron","A sa propre AOP régionale","Second cépage blanc de Bourgogne","Accord du cours : escargots à l'ail"]},
 {c:"Sauvignon",k:["Le cépage de Saint-Bris","Tendu, vif, salin","Végétal, buis","Une exception près de Chablis","Accord du cours : tartare de daurade"]}
],
qual:[
 ["Chablis · acidité","Frais",["Souple","Vert"],"« Per Aspera », goûté en classe : sec, frais, modéré, rond."],
 ["Chablis · douceur","Sec",["Demi-sec","Moelleux"],"Tous les Chablis sont secs."],
 ["Petit Chablis · corps","Rond",["Volumineux"],"Goûté en classe : frais à nerveux, rond, un peu ferme en finale à cause de l'acidité."],
 ["Chablis 1er cru · corps","Rond",["Mince","Volumineux"],"« Mont de Milieu », goûté en classe : rond, plus d'ampleur que le Chablis."],
 ["Saint-Bris · acidité","Frais",["Souple","Vert"],"Goûté en classe : sec, frais, rond, salin."],
 ["Bouzeron · acidité","Nerveux",["Souple"],"Goûté en classe : frais à nerveux, un peu tendu."],
 ["Meursault · corps","Rond",["Mince","Volumineux"],"« Le Limozin », goûté en classe : rond, belle tension. Règle du prof : un blanc sec n'est jamais volumineux."],
 ["Mâcon-Verzé · acidité","Frais",["Souple","Vert"],"Goûté en classe : sec, frais, modéré, rond."],
 ["Pouilly-Fuissé 1er cru · intensité du nez","Très aromatique",["Faible"],"« Les Perrières », goûté en classe : très aromatique au début, puis il s'atténue."],
 ["Pouilly-Fuissé 1er cru · corps","Rond",["Mince"],"Goûté en classe : frais, rond, belle tension."],
 ["Givry 1er cru rouge · tanins","Savoureux",["Fondu","Astringent"],"« Crausot » 2016, goûté en classe : frais, tanins savoureux, rond."],
 ["Rully 1er cru rouge · tanins","Présent",["Fondu"],"« Chapitre » 2018, goûté en classe : tanins présents, rond à ferme."],
 ["Beaune rouge · tanins","Savoureux",["Fondu","Astringent"],"« La Blanchisserie », goûté en classe : frais, tanins savoureux, rond."],
 ["Beaune rouge · intensité de la robe","Profonde",["Pâle"],"Goûté en classe : robe profonde, rubis."],
 ["Volnay · tanins","Fondu",["Astringent"],"Fin, élégant, soyeux."],
 ["Pommard jeune · tanins","Présent",["Fondu"],"Charpenté, ferme dans sa jeunesse."],
 ["Morgon · tanins","Savoureux",["Astringent"],"Lapierre 2022, goûté en classe : tanins savoureux, rond."],
 ["Moulin-à-Vent « Les Thorins » 2024 · corps","Mince",["Volumineux"],"Goûté en classe : tanins presque absents, mince. Le cours décrit pourtant le cru comme structuré : ici, on juge le vin du verre."]
],
acc:[
 ["Saint-Bris","sauvignon tendu, vif, salin",["Tartare de daurade au citron vert"],["Daube provençale","Côte de bœuf maturée grillée","Gardianne de taureau","Navarin d'agneau"],"Vivacité et salinité avec un poisson cru et citronné."],
 ["Petit Chablis","chardonnay léger, frais, floral",["Croquettes au fromage"],["Daube provençale","Gigot d'agneau de 7 h aux épices orientales","Côte de bœuf maturée grillée","Canard rôti aux cerises noires"],"La fraîcheur allège la friture et le fromage."],
 ["Chablis 1er cru","structuré, élégant, salin",["Saint-Jacques snackées, crumble au parmesan"],["Daube provençale","Gardianne de taureau","Brochettes de bœuf marinées","Navarin d'agneau"],"Un blanc salin et plus structuré pour les Saint-Jacques."],
 ["Bouzeron","aligoté vif, tendu, floral",["Escargots à l'ail"],["Daube provençale","Côte de bœuf maturée grillée","Magret de canard aux fruits rouges","Gardianne de taureau"],"L'accord bourguignon du cours."],
 ["Rully 1er cru blanc","chardonnay équilibré, légèrement boisé",["Vol-au-vent"],["Daube provençale","Brochettes de bœuf marinées","Gardianne de taureau","Navarin d'agneau"],"Le boisé léger suit la sauce crémée."],
 ["Pouilly-Fuissé 1er cru","complexe, ample, boisé noble",["Volaille de Bresse aux champignons"],["Brochettes de bœuf marinées","Gardianne de taureau","Daube provençale","Navarin d'agneau"],"Un blanc ample pour une volaille en sauce."],
 ["Gevrey-Chambertin","élégant, charpenté, tanins fins",["Côte de veau aux girolles"],["Huîtres ou moules marinières de l'étang de Thau","Tartare de truite, citron et aneth","Asperges blanches sauce maltaise","Tartare de daurade au citron vert"],"Viande délicate et sous-bois avec un pinot noir charpenté."],
 ["Nuits-Saint-Georges 1er cru","puissant, profond, tanins fermes",["Canard rôti aux cerises noires"],["Huîtres ou moules marinières de l'étang de Thau","Dorade en croûte de sel","Asperges blanches sauce maltaise","Tartare de truite, citron et aneth"],"Le fruit noir du vin répond aux cerises."],
 ["Volnay","fin, élégant, soyeux",["Mignon de veau rosé, jus réduit"],["Huîtres ou moules marinières de l'étang de Thau","Tajine, nems au curry","Tartare de daurade au citron vert","Asperges blanches sauce maltaise"],"Un rouge soyeux sur une viande tendre."],
 ["Mercurey","structuré, fruité, tannique jeune",["Joues de porc braisées"],["Tartare de truite, citron et aneth","Huîtres ou moules marinières de l'étang de Thau","Asperges blanches sauce maltaise","Dorade en croûte de sel"],"Les tanins vont avec le braisé."],
 ["Moulin-à-Vent","gamay gourmand, structuré",["Salade de caille fumée et gésiers confits"],["Huîtres ou moules marinières de l'étang de Thau","Tartare de daurade au citron vert","Dorade en croûte de sel","Asperges blanches sauce maltaise"],"Un cru structuré qui tient le fumé et le confit."],
 ["Morgon","gamay élégant à puissant",["Carré de porc saumuré"],["Huîtres ou moules marinières de l'étang de Thau","Tartare de daurade au citron vert","Asperges blanches sauce maltaise","Dorade en croûte de sel"],"Le fruit du gamay équilibre le sel."]
]},
/* ---------------- VALLÉE DU RHÔNE ---------------- */
{k:"rh",id:"rhone",n:"Vallée du Rhône",cours:["rhone1","rhone2","rhone3"],
qcm:[
 ["Combien de crus compte la vallée du Rhône ?",["18","10","8","21"],"8 au nord, 10 au sud, plus 2 VDN."],
 ["Quel est le seul cépage rouge des crus du nord ?",["Syrah","Grenache","Mourvèdre","Gamay"],"Au sud, on assemble autour du grenache."],
 ["Quel paysage caractérise le Rhône nord ?",["Des terrasses escarpées sur granite et schiste","Une plaine de galets roulés","Des collines de craie","Un plateau argileux"],"Vigne sur échalas, vendange mécanique impossible."],
 ["Quel mode de taille est typique du sud ?",["Le gobelet","L'échalas","La pergola","La lyre"],"Au nord, la vigne est conduite sur échalas."],
 ["Quel est le climat du Rhône nord ?",["Semi-continental","Méditerranéen","Océanique","Montagnard"],"Le sud est méditerranéen."],
 ["Condrieu est produit à partir de…",["viognier à 100 %","marsanne et roussanne","clairette","grenache blanc"],"Comme Château-Grillet."],
 ["Quelle AOP est un monopole d'environ 4 ha ?",["Château-Grillet","Cornas","Condrieu","Saint-Péray"],"100 % viognier."],
 ["Quelle part de viognier la Côte-Rôtie peut-elle contenir ?",["Jusqu'à 20 %","Jusqu'à 50 %","Aucune","Jusqu'à 5 %"],"En complantage avec la syrah."],
 ["Quel cru du nord est à 100 % syrah ?",["Cornas","Hermitage","Côte-Rôtie","Saint-Joseph"],"Les trois autres admettent une part de cépages blancs."],
 ["Quel cru du nord ne produit que du blanc, parfois effervescent ?",["Saint-Péray","Cornas","Crozes-Hermitage","Saint-Joseph"],"Marsanne et roussanne."],
 ["Combien de cépages sont autorisés à Châteauneuf-du-Pape, selon le cours ?",["13","4","7","21"],"Grenache, syrah, mourvèdre, cinsault, counoise, vaccarèse, clairette, roussanne…"],
 ["Quel cru du sud est uniquement rosé ?",["Tavel","Lirac","Vacqueyras","Gigondas"],"Un rosé puissant et vineux, dans le Gard."],
 ["Que désigne « GSM » ?",["Grenache, syrah, mourvèdre","Gamay, syrah, marsanne","Grenache, sauvignon, muscat","Gigondas, Séguret, Mondragon"],"L'assemblage type du sud."],
 ["Depuis quand Gigondas existe-t-il en blanc ?",["2023","1971","2007","1936"],"L'AOP était jusque-là rouge et rosée."],
 ["Quel est le plus récent des crus du sud ?",["Laudun","Cairanne","Vinsobres","Lirac"],"Laudun, dans le Gard, en rouge et en blanc : reconnu en septembre 2024, premier millésime 2024."],
 ["Quels sont les deux VDN du Rhône ?",["Muscat de Beaumes-de-Venise et Rasteau","Banyuls et Maury","Tavel et Lirac","Clairette de Die et Condrieu"],"Vins mutés à l'alcool."],
 ["Combien de noms géographiques peuvent suivre Côtes du Rhône-Villages ?",["21","18","10","27"],"Sablet, Séguret, Plan de Dieu, Visan, Roaix, Signargues, Chusclan…"],
 ["L'AOP Côtes du Rhône-Villages existe…",["uniquement au sud","uniquement au nord","au nord et au sud","seulement dans le Diois"],"Entre les Côtes du Rhône et les crus."],
 ["Comment élabore-t-on la Clairette de Die ?",["Méthode ancestrale","Méthode traditionnelle","Mutage","Cuve close"],"Au moins 75 % de muscat : douce, pétillante, florale."],
 ["Et le Crémant de Die ?",["Méthode traditionnelle","Méthode ancestrale","Gazéification","Mutage"],"Surtout de la clairette."],
 ["Piège : quel cépage domine la Clairette de Die ?",["Le muscat","La clairette","Le viognier","L'aligoté"],"Le Coteaux de Die, lui, est à 100 % clairette."],
 ["Quel est l'ancien nom de Grignan-les-Adhémar ?",["Coteaux du Tricastin","Coteaux du Languedoc","Côtes du Luberon","Coteaux de Die"],"Une des 10 AOP « Vallée du Rhône »."],
 ["Laquelle de ces AOP n'est pas un cru du Rhône ?",["Ventoux","Vinsobres","Rasteau","Cornas"],"Ventoux fait partie des autres AOP de la vallée, avec Luberon ou Costières de Nîmes."],
 ["La Côte Brune et la Côte Blonde se trouvent à…",["Côte-Rôtie","Hermitage","Châteauneuf-du-Pape","Cornas"],"Avec La Mouline, La Turque et La Landonne."]
],
sub:["Rhône septentrional","Rhône méridional","Diois"],
lbl:[
 {l:[["Côte-Rôtie","app"],["La Landonne","cru"],["2018","mil"]],app:"Côte-Rôtie",niv:"AOP Communale",sub:"Rhône septentrional",vin:"Rouge classique",cep:["Syrah","Viognier"],all:["Syrah","Viognier"],
  xniv:"Un des 18 crus : dans le Rhône, les crus sont les AOP communales, le haut de la hiérarchie.",
  oq:"Quelle est la particularité de l'encépagement ?",
  oa:"La Côte-Rôtie est un rouge de <b>syrah</b> qui peut contenir <b>jusqu'à 20 % de viognier</b>, un cépage blanc, en <b>complantage</b> : les deux sont plantés ensemble. Le vin y gagne en floral. Terrasses escarpées, Côte Brune au nord, Côte Blonde au sud."},
 {l:[["Condrieu","app",1],["Viognier","cep"],["2023","mil"]],app:"Condrieu",niv:"AOP Communale",sub:"Rhône septentrional",vin:"Pressurage direct",cep:["Viognier"],all:["Viognier"],
  xniv:"L'un des 8 crus du nord.",
  oq:"Présentez le cépage de ce vin",
  oa:"Le <b>viognier</b>, seul cépage de <b>Condrieu</b> et de <b>Château-Grillet</b> (monopole de 4 ha). Vin aromatique, gras et riche. On le trouve aussi en complantage dans la Côte-Rôtie. Accords du cours : foie gras, pintade à l'abricot."},
 {l:[["Hermitage","app"],["Rouge","men"],["2017","mil"]],app:"Hermitage",niv:"AOP Communale",sub:"Rhône septentrional",vin:"Rouge classique",cep:["Syrah","Marsanne","Roussanne"],all:["Syrah","Marsanne","Roussanne"],
  xniv:"L'un des 8 crus du nord.",
  oq:"Quels cépages blancs sont permis dans ce rouge, et en quelle proportion ?",
  oa:"La <b>syrah</b> peut être complétée par <b>15 % maximum de marsanne et de roussanne</b>, comme en Crozes-Hermitage (10 % à Saint-Joseph). Les lieux-dits : Greffieux, Bessards, Méal, Murets, Dionnières. L'Hermitage existe aussi en blanc, et en un rare vin de paille."},
 {l:[["Châteauneuf-du-Pape","app",1],["Cuvée des 13 cépages","men"],["Rouge","men"],["2020","mil"],["Mis en bouteille au château","men"]],app:"Châteauneuf-du-Pape",niv:"AOP Communale",sub:"Rhône méridional",vin:"Rouge classique",cep:["Grenache","Syrah","Mourvèdre","Cinsault"],all:["Grenache","Syrah","Mourvèdre","Cinsault","Counoise","Vaccarèse","Muscardin","Terret noir","Picpoul","Picardan","Roussanne","Clairette","Bourboulenc"],
  xniv:"L'un des 10 crus du sud. « 13 cépages » ne peut désigner que lui.",
  oq:"Expliquez la particularité de l'encépagement",
  oa:"<b>13 cépages</b> autorisés, rouges et blancs : grenache, syrah, mourvèdre, cinsault, counoise, vaccarèse, muscardin, terret noir, picpoul, picardan, roussanne, clairette, bourboulenc. Le <b>grenache</b> domine, avec syrah et mourvèdre (« GSM »). L'AOP existe en rouge et en blanc, <b>jamais en rosé</b>."},
 {l:[["Tavel","app"],["2024","mil"]],app:"Tavel",niv:"AOP Communale",sub:"Rhône méridional",vin:"Saignée",cep:["Grenache","Cinsault","Syrah"],all:["Grenache","Cinsault","Syrah","Mourvèdre","Clairette","Bourboulenc","Picpoul"],
  xniv:"L'un des 10 crus du sud, dans le Gard.",
  oq:"Qu'est-ce qui distingue ce cru ?",
  oa:"<b>Tavel</b> est le seul cru du Rhône <b>uniquement rosé</b>. Rien à voir avec un rosé pâle de Provence : la macération lui donne de la couleur et de la structure. Vin puissant, vineux, fait pour la table (thon rouge, tartare de tomates)."},
 {l:[["Côtes du Rhône-Villages","app"],["Sablet","den"],["Rouge","men"],["2024","mil"]],app:"Côtes du Rhône-Villages Sablet",niv:"AOP Sous-régionale",sub:"Rhône méridional",vin:"Rouge classique",cep:["Grenache","Syrah","Mourvèdre"],all:["Grenache","Syrah","Mourvèdre","Cinsault","Carignan","Counoise"],non:["Viognier","Marsanne"],
  xniv:"Le cours place les Villages entre la régionale et les communales. « Sous-régionale » est ma déduction, d'après les définitions du site : à confirmer avec le prof. En classe, c'est un Sablet rosé qui a été goûté.",
  oq:"Présentez le niveau hiérarchique de cette appellation",
  oa:"La pyramide du Rhône : <b>Côtes du Rhône</b> (régionale) → <b>Côtes du Rhône-Villages</b> (au sud uniquement) → <b>Côtes du Rhône-Villages + un des 21 noms géographiques</b> → les <b>18 crus</b>. Sablet, dans le Vaucluse, est l'un des 21, comme Séguret, Plan de Dieu, Visan ou Roaix. C'est l'échelon juste sous les crus."},
 {l:[["Clairette de Die","app"],["Méthode ancestrale","men",1]],app:"Clairette de Die",niv:"AOP Communale",sub:"Diois",vin:"Ancestrale",cep:["Muscat à petits grains","Clairette"],all:["Muscat à petits grains","Clairette"],
  xniv:"L'AOP porte le nom de la ville de Die, dans la Drôme. Le cours ne donne pas son niveau : réponse déduite du nom, à confirmer.",
  oq:"Expliquez l'élaboration de ce vin",
  oa:"<b>Méthode ancestrale</b> : la fermentation est arrêtée alors qu'il reste du sucre, puis elle <b>reprend en bouteille</b> et crée les bulles, sans liqueur de tirage. Au moins <b>75 % de muscat</b>, malgré le nom. Vin doux, pétillant, floral. À ne pas confondre avec le <b>Crémant de Die</b> : méthode traditionnelle, surtout clairette."},
 {l:[["Muscat de Beaumes-de-Venise","app"],["Vin doux naturel","men",1]],app:"Muscat de Beaumes-de-Venise",niv:"AOP Communale",sub:"Rhône méridional",vin:"VDN",cep:["Muscat à petits grains"],all:["Muscat à petits grains"],
  xniv:"L'AOP porte le nom de la commune de Beaumes-de-Venise.",
  oq:"Expliquez la mention « Vin doux naturel »",
  oa:"Un <b>VDN</b> est un vin <b>muté</b> : on ajoute de l'<b>alcool neutre pendant la fermentation</b>, ce qui l'arrête et garde une partie du sucre du raisin. À ne pas confondre avec un vin <b>naturellement doux</b> (surmaturité, botrytis), sans ajout d'alcool. Le Rhône a deux VDN : Muscat de Beaumes-de-Venise et Rasteau. Beaumes-de-Venise est aussi un cru rouge."}
],
cep:[
 {c:"Syrah",k:["Seul rouge des crus du nord","Violette, poivre","Cassis, mûre","Robe foncée, reflet violacé","Concentrée et sauvage à Cornas","Accord du cours : côte de bœuf maturée"]},
 {c:"Grenache",k:["La base des rouges du sud","Fruits rouges et noirs confiturés","Généreux en alcool","Souvent assemblé à syrah et mourvèdre","Taille en gobelet","Aussi en VDN à Rasteau"]},
 {c:"Viognier",k:["Le blanc de Condrieu","Aromatique, gras, riche","Seul cépage de Château-Grillet","Admis dans la Côte-Rôtie","Accord du cours : foie gras"]},
 {c:"Marsanne",k:["Blanc du Rhône nord","Souvent avec la roussanne","Saint-Péray et Saint-Joseph blancs","Rond, floral, légèrement gras","Admise dans l'Hermitage rouge"]},
 {c:"Muscat à petits grains",k:["Nez très aromatique de raisin","Rose, fleur d'oranger","VDN à Beaumes-de-Venise","Majoritaire en Clairette de Die"]}
],
qual:[
 ["Côtes du Rhône rouge · tanins","Savoureux",["Fondu","Astringent"],"Guigal 2023, goûté en classe : alcool généreux, tanins savoureux."],
 ["Côtes du Rhône rouge · intensité de la robe","Profonde",["Pâle"],"Guigal 2023, goûté en classe : robe foncée, grenat."],
 ["Côtes du Rhône blanc · acidité","Frais",["Vert"],"« Colline », goûté en classe : sec, frais, modéré, rond."],
 ["Saint-Joseph blanc · intensité du nez","Moyen",["Faible","Très aromatique"],"Pichon 2024, goûté en classe : moyennement aromatique, beurré, boisé."],
 ["Sablet rosé · corps","Rond",["Volumineux"],"Goûté en classe : sec, frais, modéré, rond."],
 ["Duché d'Uzès rouge · acidité","Frais",["Vert"],"« La Rabassière », goûté en classe : frais, épicé, animal."],
 ["Muscat de Beaumes-de-Venise · douceur","Liquoreux",["Sec","Demi-sec"],"Goûté pendant l'initiation : liquoreux, souple, corsé. Le mutage garde le sucre."],
 ["Muscat de Beaumes-de-Venise · corps","Volumineux",["Mince"],"Goûté pendant l'initiation. C'est l'exception à la règle du prof : corsé, donc volumineux."],
 ["Cornas · tanins","Présent",["Fondu"],"Concentré, sauvage, tannique."],
 ["Cornas · intensité de la robe","Profonde",["Pâle"],"100 % syrah, très colorée."],
 ["Condrieu · intensité du nez","Très aromatique",["Faible"],"Viognier : aromatique, gras, riche."],
 ["Saint-Péray blanc · douceur","Sec",["Moelleux","Liquoreux"],"Frais, floral, avec une légère amertume."],
 ["Châteauneuf-du-Pape rouge · corps","Volumineux",["Mince"],"Complexe, structuré, de garde."],
 ["Ventoux rouge · tanins","Fondu",["Astringent"],"Souple, fruits rouges, épices douces."],
 ["Clairette de Die · intensité du nez","Très aromatique",["Faible"],"Le muscat domine."],
 ["Hermitage rouge · corps","Ferme",["Mince"],"Structuré, puissant, complexe."]
],
acc:[
 ["Saint-Péray blanc","frais, floral, légère amertume",["Coquelet à l'estragon"],["Daube provençale","Gardianne de taureau","Côte de bœuf maturée grillée","Navarin d'agneau"],"Volaille et herbe anisée avec un blanc floral."],
 ["Saint-Joseph blanc","rond, floral, légèrement gras",["Mignon de veau rosé, jus réduit"],["Gardianne de taureau","Daube provençale","Côte de bœuf maturée grillée","Brochettes de bœuf marinées"],"Le cours l'associe au mignon de veau."],
 ["Condrieu","viognier aromatique, gras, riche",["Foie gras poêlé, chutney d'orange"],["Gardianne de taureau","Daube provençale","Côte de bœuf maturée grillée","Navarin d'agneau"],"Le gras du vin répond au foie gras."],
 ["Gigondas blanc","structuré, généreux, floral",["Lotte à la badiane"],["Côte de bœuf maturée grillée","Daube provençale","Gardianne de taureau","Navarin d'agneau"],"Un blanc de structure pour un poisson ferme et épicé."],
 ["Côte-Rôtie","élégante, florale et épicée",["Pigeonneau rosé à la française"],["Huîtres ou moules marinières de l'étang de Thau","Tartare de daurade au citron vert","Asperges blanches sauce maltaise","Dorade en croûte de sel"],"Une chair fine et rosée avec une syrah élégante."],
 ["Hermitage rouge","structuré, puissant, complexe",["Côte de bœuf maturée grillée"],["Tartare de truite, citron et aneth","Huîtres ou moules marinières de l'étang de Thau","Asperges blanches sauce maltaise","Dorade en croûte de sel"],"Un rouge puissant pour une viande maturée."],
 ["Châteauneuf-du-Pape rouge","complexe, structuré, de garde",["Gigot d'agneau de 7 h aux épices orientales"],["Tartare de daurade au citron vert","Huîtres ou moules marinières de l'étang de Thau","Asperges blanches sauce maltaise","Tartare de truite, citron et aneth"],"L'agneau confit et les épices du sud."],
 ["Rasteau rouge sec","gourmand, riche, solaire",["Daube provençale"],["Huîtres ou moules marinières de l'étang de Thau","Dorade en croûte de sel","Asperges blanches sauce maltaise","Tartare de truite, citron et aneth"],"Un rouge solaire pour un plat mijoté du sud."],
 ["Côtes du Rhône-Villages Roaix rouge","concentré, poivré",["Gardianne de taureau"],["Tartare de daurade au citron vert","Huîtres ou moules marinières de l'étang de Thau","Asperges blanches sauce maltaise","Dorade en croûte de sel"],"Le taureau demande un rouge poivré et concentré."]
]},
/* ---------------- PROVENCE ET CORSE ---------------- */
{k:"pr",id:"provence",n:"Provence et Corse",cours:["provence"],
qcm:[
 ["Quelle part des Côtes de Provence est en rosé ?",["88,5 %","45 %","60 %","30 %"],"La Provence fait aussi environ 45 % du rosé français."],
 ["Comment obtient-on surtout les rosés de Provence ?",["Par pressurage direct","Par saignée","En mélangeant blanc et rouge","Par macération carbonique"],"D'où la robe très pâle."],
 ["Quel vent marque la Provence ?",["Le mistral","La tramontane","Le foehn","L'autan"],"Climat méditerranéen chaud et sec."],
 ["Quel cépage domine les rouges de Bandol ?",["Mourvèdre","Grenache","Syrah","Cabernet sauvignon"],"De 50 à 95 %, pour des vins de garde."],
 ["Pour quelle couleur l'AOP Cassis est-elle connue ?",["Le blanc","Le rouge","Le rosé","L'effervescent"],"Clairette et marsanne. Rien à voir avec la crème de cassis."],
 ["Quelle AOP de 52 ha abrite Château Simone ?",["Palette","Bellet","Cassis","Bandol"],"Près d'Aix, aux trois couleurs."],
 ["Dans quelle ville se trouve l'AOP Bellet ?",["Nice","Marseille","Toulon","Aix-en-Provence"],"Braquet, folle noire et rolle."],
 ["Le classement des crus classés de Provence date de…",["1955","1855","1936","1973"],"Il concerne les seules Côtes de Provence."],
 ["Que classe-t-on dans les crus classés de Provence ?",["Des domaines","Des parcelles","Des communes","Des millésimes"],"23 domaines au départ, 18 aujourd'hui ; un classement jamais révisé."],
 ["Quelle dénomination des Côtes de Provence a été reconnue « cru » en 2025 ?",["Sainte-Victoire","La Londe","Fréjus","Pierrefeu"],"Première de Provence à obtenir la mention. Le cours parle d'une AOP à part ; pour l'INAO, elle s'écrit « Côtes de Provence Cru Sainte-Victoire » et reste une dénomination de l'AOP. À faire préciser par le prof."],
 ["Quel est l'autre nom du rolle ?",["Vermentino","Ugni blanc","Clairette","Bourboulenc"],"Vermentinu en Corse."],
 ["Quelle petite AOP des Alpilles fait 60 % de rouge ?",["Baux de Provence","Pierrevert","Coteaux Varois","Palette"],"325 ha. Pierrevert, au contraire, fait 60 % de rosé."],
 ["À quel cépage italien correspond le niellucciu ?",["Sangiovese","Nebbiolo","Barbera","Primitivo"],"Le cépage du Chianti."],
 ["Quel cépage rouge est typique d'Ajaccio ?",["Sciaccarellu","Niellucciu","Mourvèdre","Tibouren"],"Souple, fruité, épicé."],
 ["Quel cépage rouge est typique de Patrimonio ?",["Niellucciu","Sciaccarellu","Folle noire","Braquet"],"Structuré, tannique, garrigue."],
 ["Quel est le VDN de la Corse ?",["Muscat du Cap Corse","Rasteau","Muscat de Frontignan","Banyuls"],"Doux, musqué, suave."],
 ["Quels sols trouve-t-on surtout en Corse ?",["Granite et schiste","Craie","Kimméridgien","Graves"],"7 000 ha, contre 27 000 ha en Provence."],
 ["Laquelle de ces mentions peut suivre « Vin de Corse » ?",["Figari","Patrimonio","Ajaccio","Bandol"],"Avec Calvi, Porto-Vecchio, Sartène et Coteaux du Cap Corse. Patrimonio et Ajaccio sont des AOP à part."]
],
sub:["Var","Bouches-du-Rhône","Alpes-Maritimes","Haute-Corse"],
lbl:[
 {l:[["Côtes de Provence","app"],["Cru classé","men"],["Rosé","men"],["2024","mil"],["Domaine du littoral varois","men"]],app:"Côtes de Provence",niv:"AOP Régionale",sub:"Var",vin:"Pressurage direct",cep:["Grenache","Cinsault","Syrah","Mourvèdre"],all:["Grenache","Cinsault","Syrah","Mourvèdre","Tibouren","Carignan","Cabernet sauvignon"],non:["Sémillon","Sauvignon"],
  xniv:"« Cru classé » distingue un domaine : l'appellation reste l'AOP Côtes de Provence.",
  oq:"Expliquez la mention « Cru classé »",
  oa:"Un classement de <b>1955</b>, réservé à l'AOP <b>Côtes de Provence</b>. Il classe des <b>domaines</b>, pas des parcelles : 23 au départ, <b>18 aujourd'hui</b>, jamais révisé. Ils sont surtout sur le littoral varois. Exemples : Château Minuty, Château Sainte-Roseline, Clos Mireille, Clos Cibonne."},
 {l:[["Bandol","app",1],["Mourvèdre","cep"],["Rouge","men"],["2017","mil"]],app:"Bandol",niv:"AOP Communale",sub:"Var",vin:"Rouge classique",cep:["Mourvèdre","Grenache","Cinsault"],all:["Mourvèdre","Grenache","Cinsault","Syrah","Carignan"],
  xniv:"L'AOP porte le nom d'une commune.",
  oq:"Présentez cette appellation",
  oa:"<b>Bandol</b>, environ 1 500 ha dans le Var, face à la mer. Ses rouges contiennent <b>50 à 95 % de mourvèdre</b> : puissants, structurés, <b>de garde</b>. Existe aussi en rosé et en blanc (clairette). Accords du cours : gibier, bœuf maturé."},
 {l:[["Cassis","app"],["Blanc","men"],["2023","mil"]],app:"Cassis",niv:"AOP Communale",sub:"Bouches-du-Rhône",vin:"Pressurage direct",cep:["Marsanne","Clairette"],all:["Marsanne","Clairette","Ugni blanc","Sauvignon","Bourboulenc"],non:["Grenache"],
  xniv:"L'AOP porte le nom d'une commune, près de Marseille.",
  oq:"Pourquoi cette AOP est-elle une exception en Provence ?",
  oa:"Dans le royaume du rosé, <b>Cassis</b> (204 ha) est connue pour ses <b>blancs</b> de clairette et de marsanne : minéraux, floraux, avec une légère amertume. Elle fait aussi du rosé ; le rouge est anecdotique."},
 {l:[["Bellet","app"],["Folle noire","cep"],["Rouge","men"],["2020","mil"]],app:"Bellet",niv:"AOP Communale",sub:"Alpes-Maritimes",vin:"Rouge classique",cep:["Folle noire","Braquet"],all:["Folle noire","Braquet","Grenache","Cinsault"],
  xniv:"Une très petite AOP locale, 55 ha sur les hauteurs de Nice.",
  oq:"Présentez les cépages de cette appellation",
  oa:"<b>Bellet</b> a ses cépages à elle : <b>braquet</b> et <b>folle noire</b> en rouge et en rosé, <b>rolle</b> (vermentino) en blanc. Le rouge est épicé et corsé. Accord du cours : daube provençale."},
 {l:[["Patrimonio","app",1],["Niellucciu","cep"],["Rouge","men"],["2021","mil"]],app:"Patrimonio",niv:"AOP Communale",sub:"Haute-Corse",vin:"Rouge classique",cep:["Niellucciu"],all:["Niellucciu","Sciaccarellu","Grenache"],
  xniv:"Une AOP à part, au nom d'une commune, et non une mention de « Vin de Corse ».",
  oq:"Présentez le cépage de ce vin",
  oa:"Le <b>niellucciu</b> est le <b>sangiovese</b> italien. Robe rubis, fruits confits, prune, tabac, épices douces, tanins savoureux. C'est le cépage de <b>Patrimonio</b> (410 ha). À Ajaccio, c'est le <b>sciaccarellu</b> qui domine, plus souple."},
 {l:[["Muscat du Cap Corse","app"],["Vin doux naturel","men",1]],app:"Muscat du Cap Corse",niv:"AOP Sous-régionale",sub:"Haute-Corse",vin:"VDN",cep:["Muscat à petits grains"],all:["Muscat à petits grains"],
  xniv:"Elle couvre une partie de la Corse, le Cap, et non une seule commune. Le cours ne donne pas son niveau : réponse déduite, à confirmer avec le prof.",
  oq:"Expliquez l'élaboration de ce vin",
  oa:"Un <b>vin doux naturel</b> : de l'<b>alcool neutre</b> est ajouté pendant la fermentation (<b>mutage</b>), ce qui l'arrête et garde le sucre du raisin. Muscat à petits grains : doux, musqué, suave. Accord du cours : gratin d'agrumes aux amandes."}
],
cep:[
 {c:"Mourvèdre",k:["Le rouge de Bandol","Puissant et structuré","De longue garde","50 à 95 % de l'assemblage dans son AOP phare","Accord du cours : gibier, bœuf maturé"]},
 {c:"Rolle (vermentino)",k:["Blanc de Provence et de Corse","Porte deux noms","Le blanc de Bellet","Frais, fruité, souple","Accord du cours : fleur de courgette farcie"]},
 {c:"Niellucciu",k:["Le sangiovese de Corse","Patrimonio","Robe rubis, prune, tabac","Structuré, tannique, garrigue"]},
 {c:"Sciaccarellu",k:["Le rouge d'Ajaccio","Souple, fruité, épicé","Cépage corse moins tannique","Accord du cours : tartare de veau"]},
 {c:"Folle noire",k:["Rouge des hauteurs de Nice","Cépage de Bellet","Accompagne le braquet","Épicé, corsé"]}
],
qual:[
 ["Côtes de Provence rosé · intensité de la robe","Pâle",["Profonde"],"Pressurage direct. Goûté pendant l'initiation : robe très pâle, grise."],
 ["Côtes de Provence rosé · acidité","Frais",["Vert"],"Goûté pendant l'initiation : sec, frais, modéré, rond."],
 ["Côtes de Provence rosé · corps","Rond",["Volumineux"],"Goûté pendant l'initiation : modéré, rond."],
 ["Bandol rouge · tanins","Présent",["Fondu"],"Mourvèdre : puissant, structuré."],
 ["Bandol rouge · corps","Volumineux",["Mince"],"Vin de garde."],
 ["Côtes de Provence rouge · tanins","Fondu",["Astringent"],"Souple, fruits rouges, épicé."],
 ["Ajaccio rouge · corps","Rond",["Volumineux"],"Sciaccarellu : souple et fruité."],
 ["Patrimonio rouge · tanins","Savoureux",["Fondu"],"Niellucciu : des tanins savoureux."],
 ["Muscat du Cap Corse · intensité du nez","Très aromatique",["Faible"],"Doux, musqué, suave."]
],
acc:[
 ["Côtes de Provence blanc","frais, fruité, souple",["Fleur de courgette farcie"],["Côte de bœuf maturée grillée","Gardianne de taureau","Daube provençale","Magret de canard aux fruits rouges"],"Un blanc souple pour un légume farci."],
 ["Cassis blanc","minéral, floral, légère amertume",["Dorade en croûte de sel"],["Côte de bœuf maturée grillée","Gardianne de taureau","Daube provençale","Magret de canard aux fruits rouges"],"Le cours dit « poisson grillé aux herbes » : dans la liste, la dorade."],
 ["Baux de Provence rouge","épicé, charpenté, puissant",["Tajine, nems au curry"],["Huîtres ou moules marinières de l'étang de Thau","Tartare de daurade au citron vert","Asperges blanches sauce maltaise","Tartare de truite, citron et aneth"],"Le cours cite le tajine d'agneau aux figues."],
 ["Côtes de Provence rouge","souple, fruits rouges, épicé",["Brochettes de bœuf marinées"],["Huîtres ou moules marinières de l'étang de Thau","Tartare de daurade au citron vert","Asperges blanches sauce maltaise","Dorade en croûte de sel"],"Un rouge souple pour les grillades."],
 ["Bellet rouge","épicé, corsé",["Daube provençale"],["Huîtres ou moules marinières de l'étang de Thau","Tartare de truite, citron et aneth","Asperges blanches sauce maltaise","Tartare de daurade au citron vert"],"Un accord régional."],
 ["Bandol rouge","puissant, structuré, de garde",["Côte de bœuf maturée grillée"],["Huîtres ou moules marinières de l'étang de Thau","Tartare de daurade au citron vert","Asperges blanches sauce maltaise","Tartare de truite, citron et aneth"],"Le cours cite le bœuf maturé."],
 ["Patrimonio rouge","structuré, tannique, garrigue",["Navarin d'agneau"],["Huîtres ou moules marinières de l'étang de Thau","Tartare de truite, citron et aneth","Asperges blanches sauce maltaise","Tartare de daurade au citron vert"],"Le cours cite l'agneau rôti : dans la liste, le navarin."],
 ["Ajaccio rouge","souple, fruité, épicé",["Tartare de veau aux tomates confites et olives"],["Huîtres ou moules marinières de l'étang de Thau","Foie gras poêlé, chutney d'orange","Asperges blanches sauce maltaise","Tartare de daurade au citron vert"],"Un rouge léger avec une viande crue et des saveurs du sud."]
]},
/* ---------------- LANGUEDOC-ROUSSILLON ---------------- */
{k:"la",id:"languedoc",n:"Languedoc-Roussillon",cours:["languedoc1","languedoc2","languedoc3"],
qcm:[
 ["Le Languedoc-Roussillon est…",["le plus grand vignoble de France","le plus petit vignoble de France","un vignoble de climat océanique","le vignoble le plus au nord"],"Environ 220 000 ha, du Gard aux Pyrénées-Orientales. Climat méditerranéen."],
 ["Que désigne une IGP ?",["L'ancien vin de pays","Un grand cru","L'ancien VDQS","Un vin sans indication géographique"],"Le nom a changé en 2009. Le vin sans indication géographique est le « Vin de France »."],
 ["Quels sont les trois niveaux d'IGP ?",["Régionale, départementale, de zone","Communale, 1er cru, grand cru","Nationale, régionale, locale","Générique, village, cru"],"Pays d'Oc ; Aude ou Gard ; Côtes de Thongue."],
 ["Quel est le rendement maximum en IGP, selon le cours ?",["90 hl/ha","45 hl/ha","58 hl/ha","150 hl/ha"],"Raisins récoltés et vinifiés dans la zone."],
 ["Quelle mention est obligatoire sur une étiquette d'IGP ?",["IGP, ou son logo européen","Vin de pays","Le cépage","Le millésime"],"« Vin de pays » n'est plus que facultatif."],
 ["Quel était le nom de l'AOP Languedoc jusqu'en 2007 ?",["Coteaux du Languedoc","Pays d'Oc","Languedoc-Villages","Terres du Midi"],"Avec des dénominations : Pézenas, Cabrières, Saint-Drézéry…"],
 ["Quel est le cépage du Picpoul de Pinet ?",["Picpoul à 100 %","Clairette et picpoul","Bourboulenc","Macabeu"],"Iodé, citronné : le vin des huîtres de Thau."],
 ["Sur quels sols pousse Faugères ?",["Des schistes","Des galets","De la craie","Des sables"],"Ils donnent de la fraîcheur aux rouges."],
 ["Quelle AOP peut porter Roquebrun ou Berlou ?",["Saint-Chinian","Corbières","Minervois","Fitou"],"Deux dénominations de Saint-Chinian."],
 ["Boutenac est rattaché à…",["Corbières","Minervois","Fitou","Limoux"],"En rouge uniquement."],
 ["La Livinière est rattachée au…",["Minervois","Roussillon","Pic Saint-Loup","Saint-Chinian"],"Rouge concentré, de garde."],
 ["Quel cépage domine Fitou ?",["Carignan","Merlot","Pinot noir","Mourvèdre"],"Rouge uniquement."],
 ["Qu'ont de particulier Malepère et Cabardès ?",["Elles mêlent cépages océaniques et méditerranéens","Elles ne font que du blanc","Elles ne font que des VDN","Elles sont à 100 % en carignan"],"Cabernets et merlot côté océan."],
 ["La Blanquette de Limoux méthode ancestrale est faite de…",["mauzac à 100 %","chardonnay à 100 %","chenin et chardonnay","muscat à 75 %"],"En méthode traditionnelle : jusqu'à 90 % de mauzac."],
 ["Quels cépages dominent le Crémant de Limoux ?",["Chardonnay et chenin","Mauzac et muscat","Picpoul et clairette","Macabeu et grenache"],"À distinguer de la Blanquette, à base de mauzac."],
 ["Quels vins font la réputation de l'AOP Sable de Camargue ?",["Des vins gris de grenache gris","Des rouges de garde","Des blancs de mauzac","Des VDN"],"AOP depuis 2023."],
 ["Lequel n'est pas un muscat VDN du Languedoc ?",["Muscat de Rivesaltes","Muscat de Frontignan","Muscat de Lunel","Muscat de Mireval"],"Rivesaltes est en Roussillon."],
 ["Collioure et Banyuls ont en commun…",["la même zone de 4 communes","le même type de vin","le même élevage","la même couleur unique"],"Collioure est sec, Banyuls est un VDN. Communes : Collioure, Port-Vendres, Banyuls, Cerbère."],
 ["Que faut-il pour un Banyuls Grand Cru ?",["Au moins 75 % de grenache noir et 30 mois d'élevage","100 % de muscat et 12 mois","50 % de carignan et 24 mois","Un classement de 1955"],"VDN rouge."],
 ["Un VDN « rimage » ou « grenat » vient d'un élevage…",["réducteur, à l'abri de l'air","oxydatif, au contact de l'air","sous voile","sur lattes"],"On garde le fruit : cerise, cassis, mûre."],
 ["Un VDN « tuilé » est…",["un rouge en élevage oxydatif","un blanc en élevage oxydatif","un rouge en élevage réducteur","un rosé"],"24 mois : brique, pruneau, orange, cacao. L'ambré est son équivalent en blanc."],
 ["Que signifie « rancio » ?",["Des arômes d'oxydation longue : noix, curry, caramel","Un vin jeune et fruité","Un défaut de bouchon","Une vendange de nuit"],"« Hors d'âge » : au moins 5 ans d'élevage."],
 ["Le Muscat de Noël doit être mis en bouteille…",["au plus tard le 1er décembre de l'année de récolte","le 3e jeudi de novembre","après 5 ans","le 25 décembre"],"Un Muscat de Rivesaltes de l'année."],
 ["Les Côtes du Roussillon-Villages existent…",["en rouge uniquement","en trois couleurs","en blanc uniquement","en rosé uniquement"],"Avec Caramany, Latour-de-France, Lesquerde ou Tautavel."]
],
sub:["Languedoc","Roussillon"],
lbl:[
 {l:[["Pays d'Oc","app"],["Indication géographique protégée","men",1],["Merlot","cep"],["Rouge","men"],["2024","mil"]],app:"Pays d'Oc",niv:"IGP",sub:"Languedoc",vin:"Rouge classique",cep:["Merlot"],all:["Merlot"],tc:"Citez le cépage de ce vin",
  xniv:"Pays d'Oc est l'IGP régionale du Languedoc-Roussillon.",
  oq:"Présentez le niveau de cette appellation",
  oa:"Une <b>IGP</b>, l'ancien <b>vin de pays</b> (depuis 2009). Trois niveaux : <b>régionale</b> (Pays d'Oc), <b>départementale</b> (Gard, Aude…), <b>de zone</b> (18 en Languedoc-Roussillon). Zone plus large et règles plus souples que l'AOP : raisins récoltés et vinifiés dans la zone, <b>90 hl/ha maximum</b>. La mention IGP ou son logo est obligatoire, « vin de pays » facultatif."},
 {l:[["Picpoul de Pinet","app"],["2024","mil"]],app:"Picpoul de Pinet",niv:"AOP Communale",sub:"Languedoc",vin:"Pressurage direct",cep:["Picpoul"],all:["Picpoul"],
  xniv:"L'AOP porte le nom de la commune de Pinet, dans l'Hérault, près de l'étang de Thau.",
  oq:"Qu'est-ce qui est rare dans le nom de cette AOP ?",
  oa:"Le nom du <b>cépage fait partie du nom de l'AOP</b> : 100 % <b>picpoul</b>. En général, le cépage n'est qu'une mention facultative. Même cas avec la Clairette du Languedoc (100 % clairette). Vin sec, vif, iodé, citronné, à finale saline : huîtres et moules de Thau."},
 {l:[["Corbières","app"],["Rouge","men"],["2021","mil"]],app:"Corbières",niv:"AOP Communale",sub:"Languedoc",vin:"Rouge classique",cep:["Carignan","Grenache","Syrah","Mourvèdre"],all:["Carignan","Grenache","Syrah","Mourvèdre","Cinsault","Lledoner pelut"],non:["Marsanne","Viognier"],
  xniv:"Piège : le nom est celui d'un massif, mais le support du cours s'intitule « AOP communales du Languedoc ». La seule AOP régionale est Languedoc.",
  oq:"Présentez cette appellation",
  oa:"Une grande AOP de l'<b>Aude</b>, environ 8 000 ha, surtout en rouge. Quatre zones : maritimes, Hautes Corbières, Alaric, centrales. Le <b>carignan</b> y est très présent. Un secteur a son AOP, en rouge uniquement : <b>Corbières-Boutenac</b>."},
 {l:[["Blanquette de Limoux","app"],["Mauzac","cep"],["Brut","men"]],app:"Blanquette de Limoux",niv:"AOP Communale",sub:"Languedoc",vin:"Méthode traditionnelle",cep:["Mauzac","Chardonnay","Chenin"],all:["Mauzac","Chardonnay","Chenin"],
  xniv:"L'AOP porte le nom de la ville de Limoux, dans l'Aude.",
  oq:"Distinguez les trois effervescents de Limoux",
  oa:"<b>Blanquette de Limoux</b> : méthode <b>traditionnelle</b>, mauzac jusqu'à 90 %. <b>Limoux méthode ancestrale</b> : 100 % mauzac, fermentation qui s'achève en bouteille, vin plus doux. <b>Crémant de Limoux</b> : méthode traditionnelle, surtout <b>chardonnay et chenin</b>."},
 {l:[["Collioure","app"],["Rouge","men"],["2020","mil"]],app:"Collioure",niv:"AOP Communale",sub:"Roussillon",vin:"Rouge classique",cep:["Grenache","Syrah","Mourvèdre"],all:["Grenache","Syrah","Mourvèdre","Carignan","Cinsault"],
  xniv:"L'AOP porte le nom d'une commune.",
  oq:"Quel lien avec le Banyuls ?",
  oa:"<b>La même zone</b> de 4 communes : Collioure, Port-Vendres, Banyuls, Cerbère. Mais <b>Collioure est un vin sec</b>, en trois couleurs, alors que le <b>Banyuls est un VDN</b>, muté à l'alcool, donc doux. Un domaine peut faire les deux."},
 {l:[["Banyuls","app",1],["Rimage","men"],["Grenache noir","cep"],["2022","mil"]],app:"Banyuls",niv:"AOP Communale",sub:"Roussillon",vin:"VDN",cep:["Grenache"],all:["Grenache","Carignan","Mourvèdre","Syrah","Cinsault"],non:["Muscat"],tc:"Citez le cépage principal de ce vin",
  xniv:"L'AOP porte le nom d'une commune. Attention : Banyuls Grand Cru est une AOP distincte.",
  oq:"Expliquez la mention « Rimage »",
  oa:"Un <b>rimage</b> est un VDN rouge élevé <b>à l'abri de l'air</b> (élevage <b>réducteur</b>) et mis en bouteille tôt, avec son millésime. On garde le <b>fruit</b> : cerise, cassis, mûre, violette, cacao. L'opposé est l'élevage <b>oxydatif</b> (tuilé, ambré, rancio, hors d'âge) : pruneau, noix, caramel."},
 {l:[["Rivesaltes","app"],["Ambré","men"],["Hors d'âge","men"]],app:"Rivesaltes",niv:"AOP Communale",sub:"Roussillon",vin:"VDN",cep:["Grenache blanc","Grenache gris","Macabeu"],all:["Grenache blanc","Grenache gris","Macabeu","Malvoisie du Roussillon (tourbat)"],non:["Muscat","Marsanne"],
  xniv:"Le nom est celui d'une ville. Le support du cours range les AOP du Roussillon parmi les communales.",
  oq:"Expliquez les mentions « Ambré » et « Hors d'âge »",
  oa:"<b>Ambré</b> : VDN issu de <b>raisins blancs</b>, élevage <b>oxydatif</b> d'au moins 24 mois ; robe vieil or, fruits confits. Son équivalent en rouge est le <b>tuilé</b>. <b>Hors d'âge</b> : ambré ou tuilé avec <b>au moins 5 ans</b> d'élevage. Arômes de noix, de fruits secs, de caramel."},
 {l:[["Minervois-La Livinière","app",1],["Syrah, grenache, mourvèdre","cep"],["Rouge","men"],["2020","mil"],["Domaine à La Livinière, Hérault","men"]],app:"Minervois-La Livinière",niv:"AOP Communale",sub:"Languedoc",vin:"Rouge classique",cep:["Syrah","Grenache","Mourvèdre"],all:["Syrah","Grenache","Mourvèdre","Carignan","Cinsault"],
  xniv:"Un secteur du Minervois autour de la commune de La Livinière : l'échelon au-dessus du Minervois.",
  oq:"Situez cette appellation par rapport au Minervois",
  oa:"Le <b>Minervois</b> est l'AOP large, à 94 % rouge. <b>La Livinière</b> est un secteur délimité à l'intérieur, <b>rouge uniquement</b> : concentré, charpenté, de garde. Même logique que <b>Boutenac</b> dans les Corbières. Accord du cours : couronne d'agneau en croûte d'herbes."}
],
cep:[
 {c:"Picpoul",k:["Robe pâle, nez discret","Iodé, citronné","Finale saline","Le blanc de l'étang de Thau","Accord du cours : huîtres et moules"]},
 {c:"Carignan",k:["Robe grenat à rubis","Fraise confiturée, parfois animal","Épices douces","Très présent à Fitou et Corbières"]},
 {c:"Mauzac",k:["Le cépage de la Blanquette","Limoux","Effervescent","Seul cépage de la méthode ancestrale à Limoux"]},
 {c:"Macabeu",k:["Blanc du Roussillon","Ananas, anis, fenouil","Riche en alcool, parfois peu acide","Miel, noix de coco"]},
 {c:"Grenache noir",k:["Le cépage de Banyuls et Maury","VDN rouge","Cerise, mûre, cacao en rimage","Pruneau et noix en élevage oxydatif","60 à 80 % du Maury sec"]}
],
qual:[
 ["Picpoul de Pinet · acidité","Nerveux",["Souple"],"Sec, vif, iodé, citronné."],
 ["Picpoul de Pinet · intensité de la robe","Pâle",["Profonde"],"Robe pâle."],
 ["Picpoul de Pinet · douceur","Sec",["Moelleux"],"Un blanc sec."],
 ["Faugères rouge · corps","Ferme",["Mince"],"Droit, ferme, tanins fins."],
 ["La Livinière · corps","Volumineux",["Mince"],"Concentré, charpenté, de garde."],
 ["IGP Pays d'Hérault cinsault · tanins","Fondu",["Astringent"],"Fruité, souple, peu tannique."],
 ["Collioure blanc · corps","Rond",["Mince"],"Ample et salin."],
 ["Rivesaltes ambré · douceur","Liquoreux",["Sec","Demi-sec"],"VDN : le mutage garde le sucre, comme pour le Muscat de Beaumes-de-Venise, jugé liquoreux en classe."],
 ["Maury sec · corps","Volumineux",["Mince"],"Ample, sec, riche."]
],
acc:[
 ["Picpoul de Pinet","sec, vif, iodé, citronné",["Huîtres ou moules marinières de l'étang de Thau"],["Daube provençale","Gardianne de taureau","Côte de bœuf maturée grillée","Navarin d'agneau"],"L'accord local par excellence."],
 ["La Clape blanc","rond, floral, salin",["Saint-Jacques snackées, crumble au parmesan"],["Daube provençale","Gardianne de taureau","Côte de bœuf maturée grillée","Brochettes de bœuf marinées"],"Le cours cite les Saint-Jacques."],
 ["Collioure blanc","ample, salin",["Dorade en croûte de sel"],["Côte de bœuf maturée grillée","Gardianne de taureau","Daube provençale","Magret de canard aux fruits rouges"],"Le sel et la mer."],
 ["IGP Pays d'Hérault, cinsault","fruité, souple, peu tannique",["Brochettes de bœuf marinées"],["Huîtres ou moules marinières de l'étang de Thau","Foie gras poêlé, chutney d'orange","Asperges blanches sauce maltaise","Tartare de daurade au citron vert"],"Le vin des grillades."],
 ["Pic Saint-Loup rouge","gourmand, épicé, crème de cassis",["Magret de canard aux fruits rouges"],["Huîtres ou moules marinières de l'étang de Thau","Tartare de daurade au citron vert","Asperges blanches sauce maltaise","Dorade en croûte de sel"],"Le cassis du vin répond aux fruits rouges."],
 ["Faugères rouge","droit, ferme, tanins fins",["Côte de bœuf maturée grillée"],["Tartare de truite, citron et aneth","Huîtres ou moules marinières de l'étang de Thau","Asperges blanches sauce maltaise","Dorade en croûte de sel"],"Le cours cite la côte de bœuf sauce au poivre."],
 ["Maury sec","grenache noir ample, sec, riche",["Navarin d'agneau"],["Huîtres ou moules marinières de l'étang de Thau","Tartare de daurade au citron vert","Asperges blanches sauce maltaise","Tartare de truite, citron et aneth"],"Un rouge riche pour un agneau mijoté."],
 ["Côtes du Roussillon-Villages","corsé, charpenté, épicé",["Gardianne de taureau"],["Huîtres ou moules marinières de l'étang de Thau","Dorade en croûte de sel","Asperges blanches sauce maltaise","Tartare de truite, citron et aneth"],"Un rouge corsé pour le taureau."]
]}
];

/* ---------- construction : panneaux, menus, exercices ---------- */
const zone=document.getElementById("exercices").querySelector('.ex[data-ex="alacc"]');
const EPR=[["qcm","xg-qcm","QCM","à réviser"],["etiq","xg-etiq","étiquettes","format examen"],["cep","xg-degust","dégustation","format examen"],["acc","xg-acc","accords","format examen"]];
let after=zone;
FR1.forEach(R=>{
  const rappel="Rappel : "+R.cours.map(id=>{const c=YEAR.courses.find(x=>x.id===id);return '<a href="#f-'+id+'">'+esc(c.n)+'</a>';}).join(" · ")+".";
  const nb={qcm:R.qcm.length+" questions",etiq:R.lbl.length+" étiquettes",cep:(R.cep.length+R.qual.length)+" questions",acc:R.acc.length+" vins"};
  const txt={qcm:"",
    etiq:"Certaines mentions sont effacées. Retrouvez l'appellation, son niveau, la sous-région, la vinification et les cépages, puis rédigez la question ouverte. ",
    cep:"Reconnaître le cépage aux indices du cours, puis choisir le bon qualificatif de la fiche express. ",
    acc:"Un plat par vin, dans la liste fournie à l'examen. "};
  const desc={qcm:"Hiérarchie, appellations, cépages, pièges du cours.",etiq:"Champs effacés et question ouverte.",cep:"Cépages et qualificatifs.",acc:"Les plats de la liste officielle."};
  EPR.forEach(([t,menu,nom,tag])=>{
    const key=R.k+t,p=document.createElement("div");
    p.className="ex";p.id="x-"+key;p.dataset.ex=key;p.hidden=true;
    p.innerHTML='<div class="ex-title"><h3>'+esc(R.n)+' : '+nom+'</h3><span class="exam-tag">'+tag+'</span></div><p class="ex-prompt">'+txt[t]+rappel+'</p>';
    after.after(p);after=p;
    const a=document.createElement("a");a.href="#x-"+key;
    a.innerHTML='<span class="meta"><span class="exam-tag">'+tag+'</span><span>'+nb[t]+'</span></span><span class="t">'+esc(R.n)+' : '+nom+'</span><span class="d">'+desc[t]+'</span>';
    const nav=document.querySelector("#"+menu+" .exmenu"),fiche=nav.querySelector('a[href="#x-fiche"]');
    if(fiche)fiche.before(a);else nav.appendChild(a);
  });
  EX[R.k+"qcm"]=()=>simple(R.k+"qcm",R.qcm,"Question",x=>Object.assign(qFromQCM(x),{cat:R.n,id:idQ(R.k,"qcm",x[0])}));
  EX[R.k+"acc"]=()=>simple(R.k+"acc",R.acc,"Vin",x=>{const ok=pick(x[2]),o=shuf([ok].concat(shuf(x[3].slice()).slice(0,3)));
    return{id:idQ(R.k,"acc",x[0]),cat:"Accord mets et vins",q:x[0]+" ("+x[1]+") : quel plat de la liste proposer ?",opts:o,a:o.indexOf(ok),ex:x[4]};});
  EX[R.k+"cep"]=()=>degust(R);
  EX[R.k+"etiq"]=()=>etiquettes(R.k+"etiq",{n:R.n,lbl:R.lbl,sub:R.sub,app:[...new Set(R.lbl.map(l=>l.app))]});
  const r=window.REGIONS.find(x=>x.id===R.id);
  r.ex={qcm:R.k+"qcm",etiq:R.k+"etiq",degust:R.k+"cep",acc:R.k+"acc"};
});
function simple(key,data,mot,q){
  const d=makeDeck(data),m=mcPanel(key,{controls:'<span class="kicker cnt"></span>',next:()=>{const x=q(d.next());m.f(".cnt").textContent=mot+" "+d.pos+" / "+d.total;return x;}});m.show();
}
function degust(R){
  const sel=R.k+"Mode",cd=makeDeck(R.cep),qd=makeDeck(R.qual);
  const m=mcPanel(R.k+"cep",{controls:'<label for="'+sel+'">Type</label><select id="'+sel+'"><option value="mix">Les deux</option><option value="cep">Reconnaître le cépage</option><option value="qual">Qualificatifs de la fiche</option></select>',next:()=>{
    const v=document.getElementById(sel).value,t=v==="mix"?(Math.random()<.5?"cep":"qual"):v;
    if(t==="cep"){const x=cd.next(),o=shuf([x.c].concat(shuf(R.cep.filter(y=>y!==x).map(y=>y.c)).slice(0,3)));
      return{id:idQ(R.k,"cep",x.c),cat:"Quel cépage ?",q:shuf(x.k.slice()).slice(0,3).join(" · "),opts:o,a:o.indexOf(x.c),ex:x.c+" : "+x.k.join(", ")+"."};}
    const x=qd.next(),o=shuf([x[1]].concat(x[2]));return{id:idQ(R.k,"qual",x[0]),cat:"Fiche de dégustation",q:x[0]+" ?",opts:o,a:o.indexOf(x[1]),ex:x[3],two:o.length===2};
  }});
  document.getElementById(sel).onchange=()=>m.reset();m.show();
}
window.FR1=FR1;
})();
