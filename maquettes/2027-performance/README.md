# Maquette 2027 « Performance »

Reprise de la maquette A04 (https://academie-delaveau-maquettes.vercel.app/v4/index.html). Ouvrir `index.html`.
Ce dossier n'est pas publié sur le site en ligne.

- **Normandie** : bleu `#0656ee`. **French Riviera** : turquoise `#007c83`. Le choix de l'académie reste affiché en haut.
- Textes : `programs.js` (parcours), `practical.js` (stages, candidature, contact), `riviera.js`, et les pages dans `app.js`.
- Aucun formulaire n'envoie de message.

## Changer une photo

Déposer le fichier dans `media/`, puis modifier sa ligne dans `images.js`. Hauts de page et accueil : paysage, 2000 px de large minimum. Équipe : portrait, 1200 px de haut. Autres : paysage, 1400 px de large.

## Changer une vidéo

Tout est en haut de `video.js` : identifiant YouTube, début et fin en secondes, zoom pour masquer les bandes noires. La photo de `images.js` s'affiche avant la lecture, et la remplace si YouTube est bloqué.

Les vidéos ne se lisent que depuis une adresse web (`http` ou `https`), pas en ouvrant `index.html` d'un double-clic.

- Normandie : « 24 heures à Deauville 2023 », Ville de Deauville, à partir de 3 min 01.
- French Riviera : « Cannes en une minute », Expedia.

- Patrice Delaveau en concours (`media/patrice-concours.mp4`, réglages dans `PATRICE`) : Jeux équestres mondiaux, Caen 2014. Extrait de la maquette A04, recadré pour retirer les textes incrustés, sans le son. Origine et droits à confirmer, fichier en meilleure définition à demander.

Avant publication : obtenir l'accord des deux auteurs et le fichier d'origine, et prévoir le consentement aux cookies de YouTube.

## Photos French Riviera

`sud-*` (écuries) et `biot-*` (campus) : photos fournies par l'Académie le 1er janvier 2027, avec l'accord des personnes. Retouches : recadrages, et deux taches de poussière retirées du ciel de `biot-piscine`. Écartée : l'entrée avec l'affiche de joueurs professionnels (droit à l'image).

## Photo de Patrice Delaveau

`patrice.webp` : fournie le 1er janvier 2027 en 319 × 460 px, agrandie. Auteur et droits à confirmer, original plus grand à demander.

## Textes courts

`brief.js` contient les thèmes des parcours, du campus et de Biot (photo, mot-clé, étiquettes de quelques mots) et le comparatif des trois parcours. Les phrases complètes restent dans les questions repliées (`programs.js`, `practical.js`, `riviera.js`).

## Photo Normandie de l'accueil

`saut.webp` : concours Bel Air, juin 2025, médiathèque du site de l'Académie. Signée « Les Garennes » en bas à droite : accord à obtenir.

## À confirmer avant publication

Partenariats Mouratoglou Academy et Flore Picasso, tarifs French Riviera, période des chiffres (95 % au bac, 100+ cavaliers), ville de l'adresse (Saint-Arnoult ou Deauville).
