# Maquette 2027, direction D : le saut et le tracé

Mélange des directions A (`maquettes/2027`) et C (`maquettes/2027-c`). Cinq pages : `index.html`, `section-excellence.html`, `section-espoir.html`, `le-lab.html`, `les-stages.html`. Rien dans `maquettes/` n'est déployé.

- **Du tracé** : la charte (Barlow Condensed, Manrope, bleus, anthracite, blanc), les photos en noir et blanc, les cinq barres qui coulissent, le plan de piste, les quatre pages intérieures.
- **Du saut** : le couple qui saute dans l'ouverture, le film du saut décomposé, la barre qui monte de 1,10 m à 1,30 m.
- **Raccord de l'ouverture** : `media/saut.webp` est le même couple que dans `media/chantilly.webp`, au même cadrage au pixel près. Ne pas recadrer l'un sans l'autre.
- **Film** : 68 images de 1200 × 675 en 17 planches de 4, `media/film-01.webp` à `film-17.webp` (la planche k porte les images k, k+17, k+34, k+51), passées dans le même noir et blanc.
- **Fichiers** : `style.css` (toutes les pages), `commun.js` (en-tête, menu, outils), `pages.js` (pages intérieures) ; le script de l'accueil est dans `index.html`.
- **WordPress** : les scripts contiennent des `<`, `&` et `=>` ; à adapter avant tout passage dans `pages/` (voir le README principal).

## French Riviera (`french-riviera.html`)

Le campus Côte d'Azur dans la même direction, avec `riviera.css` et `riviera.js` en plus des fichiers communs. Une règle visuelle : les chevaux et les visages restent en noir et blanc, la Méditerranée est en couleur.

- **Ouverture** : le même saut que sur l'accueil, puis les cinq barres ouvrent la vue d'Antibes derrière le couple.
- **Passage d'un campus à l'autre** (`campus.js`, sélecteur de l'en-tête et portes du pied de page) : les cinq mêmes barres ouvrent la photo du campus d'arrivée, puis repartent sur la nouvelle page. Il part de toutes les pages.
- **Textes** : repris de la page French Riviera de la branche `claude/clever-fermi-ck45ef`. Le formulaire est une maquette, il n'envoie rien.
- **Photos de la Côte d'Azur** : elles ne montrent ni la Mouratoglou Academy ni les écuries, et le disent. Licence Unsplash (usage commercial permis), étalonnées en bleu.
  - `antibes.webp` : Kyle Spencer, https://unsplash.com/photos/Mg0WGgCuvKk
  - `remparts.webp` : Jane Ackerley, https://unsplash.com/photos/WiN6Az_8cGQ
  - `pin.webp` : Anthony Salerno, https://unsplash.com/photos/f_gJ1Hof7rs
  - `large.webp` : Rich Martello, https://unsplash.com/photos/_mRX2RdATsI
