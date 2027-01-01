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
- French Riviera : un seul récit à faire défiler.
- Animations désactivables en bas de chaque page (choix mémorisé), coupées d'office si l'appareil demande moins de mouvement. Sans JavaScript, tout le contenu reste lisible.

## Remplacer le film d'accueil

Déposer le MP4 dans `media/`, indiquer son nom dans `FILM_VIDEO` (`src/contenu.mjs`), régénérer. En attendant, l'ouverture est un montage de trois photos de Patrice Delaveau.

## À confirmer avant toute mise en ligne

1. Droits des photos : plusieurs portent une signature de photographe. La page `credits.html` liste les auteurs connus et ceux à confirmer.
2. Origine de la séquence vidéo de saut (`media/sequence-obstacle.mp4`), issue de la médiathèque du site. Le cavalier n'est pas identifié, elle est donc légendée « Séquence d'illustration ».
3. Paysages de la Côte d'Azur : images Unsplash, légendées comme illustrations. Aucune photo du campus ni des écuries n'était disponible.
4. Écuries de « Flore » ou « Fleur » Picasso : les documents du projet se contredisent. Constante `ECURIES`.
5. Accord de la Mouratoglou Academy et des écuries pour être nommées.
6. Tarifs des parcours à l'année et de French Riviera : non publics, affichés « Communiqué par l'équipe ».
7. Chiffres repris du site officiel (95 % au bac, plus de 100 cavaliers formés) : à revalider.

Les formulaires préparent un e-mail sans l'envoyer. Candidature et paiement des stages renvoient aux formulaires officiels actuels.
