# Académie Delaveau, deux académies (2027)

Maquette fonctionnelle du nouveau site : 18 pages HTML, une feuille de style, un script, sans dépendance. Elle n'est pas en ligne : seul le dossier `pages/` est publié sur WordPress.

## Voir et modifier

```bash
python3 -m http.server 8000 -d maquettes/2027-deux-academies
```

Les pages sont générées. Modifier `src/contenu.mjs` (textes, photos, questions), `src/programs.js` et `src/practical.js` (parcours, stages) ou `src/build.mjs` (structure), puis :

```bash
node maquettes/2027-deux-academies/src/build.mjs
```

`site.css` et `site.js` se modifient directement. Ouvertes en `file://`, les pages fonctionnent avec une navigation classique.

## Parti pris

- L'inclinaison du jambage du « A » du logo (20,8 degrés) sert partout : boutons, découpes de photos, barres de transition. Le logo n'est ni recoloré ni redessiné, et reste toujours sur fond blanc.
- Bleu `#0050a1`, blanc, gris. Les deux académies se distinguent par leur structure, pas par leur couleur.
- Normandie : plusieurs pages, menu complet, choix par situation, comparateur, calcul du prix d'un stage, recherche dans les questions.
- Peu de mots à l'écran : sur les pages de parcours, chaque thème est une photo, et un clic ouvre un volet avec le texte complet (`SCENES` dans `src/contenu.mjs`). La fabrication s'arrête si une section de `programs.js` n'est rattachée à aucun thème.
- Textes : uniquement les informations du site officiel, avec ses mots, raccourcis à l'écran.
- French Riviera : un seul récit à faire défiler.
- Animations désactivables en bas de chaque page (choix mémorisé), coupées d'office si l'appareil demande moins de mouvement. Sans JavaScript, tout le contenu reste lisible.

## Remplacer le film d'accueil

Déposer le MP4 dans `media/`, indiquer son nom dans `FILM_VIDEO` (`src/contenu.mjs`), régénérer. En attendant, l'ouverture est un montage de trois photos de Patrice Delaveau.

## À confirmer avant toute mise en ligne

1. Droits des photos : plusieurs portent une signature de photographe. La page `credits.html` liste les auteurs connus et ceux à confirmer.
2. Photos de French Riviera (`media/r-*.webp`), fournies par l'Académie, qui confirme l'accord de tous le 1er janvier 2027. Reste à connaître leur auteur, et à savoir si les cavaliers ont accès à la salle et aux courts montrés.
3. Section « Les concours » de French Riviera : l'Académie veut des photos des concours de la région (Monaco, Gassin). Aucune image libre de droits trouvée le 1er janvier 2027. En attendant : deux photos de concours de l'Académie à Deauville et deux paysages Unsplash (Monaco, golfe de Saint-Tropez).
4. Photo de Patrice Delaveau saluant à cheval (`media/patrice.webp`) : le fichier reçu ne fait que 319 × 460 px. À remplacer par l'original, avec l'accord du photographe.
5. Accord de la Mouratoglou Academy et des écuries pour être nommées.
6. Tarifs des parcours à l'année et de French Riviera : non publics, remplacés par « contactez-nous ».
   Textes de French Riviera : absents du site officiel, validés et corrigés par l'Académie le 1er janvier 2027. Ne pas afficher le nombre de places ni les tarifs.
7. Chiffres repris du site officiel (95 % au bac, plus de 100 cavaliers formés) : à revalider.

Les formulaires préparent un e-mail sans l'envoyer. Candidature et paiement des stages renvoient aux formulaires officiels actuels.
