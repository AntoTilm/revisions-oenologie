# Carnet d'œnologie · CEFOR Namur

Site de révision des cours d'œnologie du CEFOR : les modules vins de France 2026–2027, et l'initiation (réussie, septembre–octobre 2026) en archive.

## Utilisation

Ouvrir `index.html` dans un navigateur — aucun serveur ni build nécessaire (les scripts sont de simples fichiers chargés dans l'ordre).
Une fois ouvert en ligne, le site se lit et se remplit aussi sans réseau (`sw.js`), et il s'installe sur le téléphone (menu du navigateur, « Ajouter à l'écran d'accueil »). Les polices viennent de Google Fonts ; à la deuxième visite, elles sont gardées elles aussi.

## Organisation

Quatre parties, une seule barre de navigation, et une recherche globale en haut de page :

- **Accueil** : tableau de bord. Prochaine échéance, les deux conditions pour valider le module (QCM réussis, fiches remises, à cocher), les épreuves de l'examen, les régions du module.
- **Régions** : la liste des régions du programme, puis une page par région (`#r-alsace`…) : l'essentiel, les cours (chaque cours garde son adresse `#f-<cours>`), les sous-régions, les vins goûtés, les accords, les exercices. Puis les clés de l'étiquette (niveaux d'appellation, vinifications), la carte et le tableau.
- **Dégustation** : fiche express de l'examen (et le mot qui revient le plus dans les fiches), une fiche à remplir pendant le cours (`#ma-fiche` : mon analyse, puis la correction du prof), méthode, fiche de l'année, vocabulaire, cépages, accords mets-vins et listes de plats, vins dégustés (l'année d'abord).
- **S'entraîner** : la révision du jour (`#x-jour`, les erreurs reviennent plus vite), un examen blanc chronométré (`#x-blanc`), les exercices rangés par épreuve (QCM, étiquettes, dégustation, accords), le vocabulaire de la fiche, puis les exercices de l'initiation.
- L'**initiation** est archivée dans sa propre partie (`#initiation`), reliée depuis l'accueil.

## Les fichiers

| Fichier | Contenu |
| --- | --- |
| `index.html` | La structure des pages et le contenu fixe (initiation, dégustation, vins dégustés, clés de l'étiquette). |
| `css/site.css` | Tous les styles. |
| `js/annee.js` | `window.YEAR` : modules, cours de l'année, synthèse, listes de plats de l'examen. |
| `js/sous-regions.js` | `window.VMX` : les sous-régions détaillées. |
| `js/carte.js` | La carte et ses fiches (`VM`, aussi exposé en `window.VM`). |
| `js/programme.js` | `window.REGIONS` (ordre des régions, exercices disponibles) et `window.AGENDA` (échéances). |
| `js/app.js` | Navigation, recherche, exercices et leurs données. |
| `js/exercices-france1.js` | Les exercices au format de l'examen pour la Bourgogne, le Rhône, la Provence-Corse et le Languedoc-Roussillon. |
| `js/examen-blanc.js` | L'examen blanc de France 1 : tirage, chrono, copie, correction, notes. Contient aussi les vins à l'aveugle (`VINS`) et les cinq idées attendues par question ouverte (`IDEES`). |
| `js/revision.js` | La révision du jour : les questions de France 1 en cinq boîtes, le rythme jusqu'à l'examen, la carte de l'accueil. |
| `js/regions.js` | La liste des régions et les pages régions, construites à partir des données ci-dessus. |
| `js/fiche.js` | La fiche à remplir pendant le cours : les rubriques de la fiche de l'année, les conseils de cohérence, les écarts avec le prof, la copie pour le site. |
| `js/accueil.js` | Le tableau de bord. |
| `js/sauvegarde.js` | « Garder une copie » : tout ce que le navigateur retient, dans un fichier à reprendre sur un autre appareil. Une nouvelle clé de mémoire s'ajoute à `CLES`. |
| `js/demarrage.js` | Le premier affichage, une fois tout construit. |
| `sw.js`, `manifest.webmanifest`, `icones/` | La lecture sans réseau et l'installation sur le téléphone. La liste des fichiers à garder est lue dans `index.html` : rien à y ajouter. |

## Ajouter du contenu

- **Un cours de l'année** : compléter son entrée dans `YEAR.courses` (`js/annee.js`) : `ess` (l'essentiel), `det` (blocs repliables), `acc` (accords). Il apparaît tout seul sur la page de sa région.
- **Une échéance** (date d'un QCM…) : une ligne dans `AGENDA` (`js/programme.js`), date au format `AAAA-MM-JJ`.
- **Des exercices au format de l'examen pour une région** : une entrée dans `js/exercices-france1.js` (le format est décrit en tête du fichier). Les panneaux, les menus et les liens de la page région se créent tout seuls. Les plats doivent être ceux de la liste de l'examen, au mot près. L'Alsace reste dans `js/app.js` (`AL_*`).
- **La révision du jour** n'a rien à recevoir : toute question ajoutée à un exercice France 1 y entre seule. Corriger une faute dans une question la fait repartir de zéro (son identité vient de son texte).
- **Un vin pour l'examen blanc** : une entrée dans `VINS` (`js/examen-blanc.js`, format décrit en tête du fichier), après chaque cours où des vins ont été goûtés. La description dit ce que l'on perçoit, jamais les mots des cases.
- **Une étiquette** : ajoutée dans `AL_LBL` ou `FR1`, elle entre aussi dans l'examen blanc ; il lui faut ses cinq idées dans `IDEES`, sous la clé `région:numéro`. Ajouter toujours à la fin de la liste, pour ne pas décaler les numéros.
- **Une sous-région** : `window.VMX` (`js/sous-regions.js`).
- **Les fiches prises en cours** : sur le téléphone, « Remplir une fiche » puis « Copier pour Claude » donne tous les vins de la soirée, avec ce que le prof a corrigé. Rien n'est écrit dans le dépôt : les fiches restent dans le navigateur (clé `oeno-fiches-v1`).
- **Un vin dégusté** : un `<article class="wine dg">` dans la section `#degustations`, dans un bloc marqué `data-r="<région>"` pour qu'il apparaisse aussi sur la page de la région ; attribut optionnel `data-photo="photos/xxx.jpg"` pour une photo de la bouteille.
- `slides/` : captures des diapositives (`cX-NN.jpg` = cours X, diapo NN).
