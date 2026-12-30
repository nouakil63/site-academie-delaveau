# Maquette 2027, direction D : le saut et le tracé

Mélange des directions A (`maquettes/2027`) et C (`maquettes/2027-c`). Cinq pages : `index.html`, `section-excellence.html`, `section-espoir.html`, `le-lab.html`, `les-stages.html`. Rien dans `maquettes/` n'est déployé.

- **Du tracé** : la charte (Barlow Condensed, Manrope, bleus, anthracite, blanc), les photos en noir et blanc, les cinq barres qui coulissent, le plan de piste, les quatre pages intérieures.
- **Du saut** : le couple qui saute dans l'ouverture, le film du saut décomposé, la barre qui monte de 1,10 m à 1,30 m.
- **Raccord de l'ouverture** : `media/saut.webp` est le même couple que dans `media/chantilly.webp`, au même cadrage au pixel près. Ne pas recadrer l'un sans l'autre.
- **Film** : 68 images de 1200 × 675 en 17 planches de 4, `media/film-01.webp` à `film-17.webp` (la planche k porte les images k, k+17, k+34, k+51), passées dans le même noir et blanc.
- **Fichiers** : `style.css` (toutes les pages), `commun.js` (en-tête, menu, outils), `pages.js` (pages intérieures) ; le script de l'accueil est dans `index.html`.
- **WordPress** : les scripts contiennent des `<`, `&` et `=>` ; à adapter avant tout passage dans `pages/` (voir le README principal).

## French Riviera (`french-riviera.html`)

Le campus Côte d'Azur dans la même direction, avec `riviera.css` et `riviera.js` en plus des fichiers communs.

- **Ouverture** : le même saut, devant une affiche dessinée en CSS (ciel, soleil, mer en cinq barres). Il n'existe encore aucune photo du campus : rien ici ne montre Biot, et la photo de la fin est légendée « en Normandie ».
- **Passage d'un campus à l'autre** (`campus.js`, sélecteur de l'en-tête et portes du pied de page) : le rideau des premières maquettes French Riviera (branche `claude/clever-fermi-ck45ef`), mêmes durées et mêmes sens, latitude qui défile. Il part de toutes les pages.
- **Couleurs** : azur `#0b76c8` et sable `#f3ddb0`, repris eux aussi de ces maquettes, à côté du bleu de l'Académie.
- **Textes** : repris de la page French Riviera de cette même branche. Le formulaire est une maquette, il n'envoie rien.
