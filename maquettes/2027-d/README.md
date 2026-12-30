# Maquette 2027, direction D : le saut et le tracé

Mélange des directions A (`maquettes/2027`) et C (`maquettes/2027-c`). Cinq pages : `index.html`, `section-excellence.html`, `section-espoir.html`, `le-lab.html`, `les-stages.html`. Rien dans `maquettes/` n'est déployé.

- **Du tracé** : la charte (Barlow Condensed, Manrope, bleus, anthracite, blanc), les photos en noir et blanc, les cinq barres qui coulissent, le plan de piste, les quatre pages intérieures.
- **Du saut** : le couple qui saute dans l'ouverture, le film du saut décomposé, la barre qui monte de 1,10 m à 1,30 m.
- **Raccord de l'ouverture** : `media/saut.webp` est le même couple que dans `media/chantilly.webp`, au même cadrage au pixel près. Ne pas recadrer l'un sans l'autre.
- **Film** : 68 images de 1200 × 675 en 17 planches de 4, `media/film-01.webp` à `film-17.webp` (la planche k porte les images k, k+17, k+34, k+51), passées dans le même noir et blanc.
- **Fichiers** : `style.css` (toutes les pages), `commun.js` (en-tête, menu, outils), `pages.js` (pages intérieures) ; le script de l'accueil est dans `index.html`.
- **WordPress** : les scripts contiennent des `<`, `&` et `=>` ; à adapter avant tout passage dans `pages/` (voir le README principal).

## French Riviera (`french-riviera.html`)

Le campus Côte d'Azur en couleur et presque sans texte, avec `riviera.css` et `riviera.js` en plus des fichiers communs. Le bleu de l'Académie reste la base ; soleil `#ffc62e`, corail `#ff6b4a` et turquoise `#19b8cc` sont réservés à ce campus.

- **Transition** : les cinq barres partout, précédées d'un liseré de couleur. Entre les deux campus (`campus.js`), elles ouvrent la photo du campus d'arrivée.
- **Concours** : Monaco et Gassin alternent avec des photos de saut. Les chevaux ne sont jamais incrustés devant ces lieux : ce serait une fausse photo.
- **À remplacer** : aucune photo libre de cavaliers à Monaco ou à Gassin n'a été trouvée. Les photos de concours sont des images d'illustration, sans lieu indiqué par leur auteur ; la vue sous « Gassin » est le golfe de Saint-Tropez. Il faut les photos de l'Académie, ou celles des photographes officiels avec leur accord.
- **Formulaire** : maquette, il n'envoie rien.
- **Photos**, licence Unsplash (usage commercial permis) :
  - `grand-prix`, `oxer`, `vitesse`, `cavalier-saut`, `cavalier-obstacle` : Daniel Schuh, https://unsplash.com/photos/VYxz5UvKkjg, https://unsplash.com/photos/kWazDy-kUVE, https://unsplash.com/photos/ishekMw_16s, https://unsplash.com/photos/pZfOOILWcmU
  - `monaco` : David Vives, https://unsplash.com/photos/9MWZrh5yLOQ
  - `golfe` : bapt, https://unsplash.com/photos/Bi3N2P4Qk-o
  - `antibes` : Kyle Spencer, https://unsplash.com/photos/Mg0WGgCuvKk
  - `remparts` : Jane Ackerley, https://unsplash.com/photos/WiN6Az_8cGQ
  - `pin` : Anthony Salerno, https://unsplash.com/photos/f_gJ1Hof7rs
  - `large` : Rich Martello, https://unsplash.com/photos/_mRX2RdATsI
