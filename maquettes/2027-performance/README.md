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

- Patrice Delaveau en concours, sur l'accueil et les deux pages d'académie (`media/patrice-concours.mp4`, réglages dans `PATRICE`) : Jeux équestres mondiaux, Caen 2014. Extrait de la maquette A04, recadré pour retirer les textes incrustés, sans le son. Origine et droits à confirmer, fichier en meilleure définition à demander.

Avant publication : obtenir l'accord des deux auteurs et le fichier d'origine, et prévoir le consentement aux cookies de YouTube.

## Photos provisoires (Unsplash), à remplacer

- `oxer`, `vitesse` : Daniel Schuh. `golfe` : bapt. `antibes` : Kyle Spencer. `remparts` : Jane Ackerley.

Ce sont des images d'illustration : aucune ne montre l'Académie French Riviera. Les autres viennent du site de l'Académie.

## À confirmer avant publication

Partenariats Mouratoglou Academy et Fleur Picasso, tarifs French Riviera, période des chiffres (95 % au bac, 100+ cavaliers), ville de l'adresse (Saint-Arnoult ou Deauville).
