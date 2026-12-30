# Maquette 2027, direction C : le tracé

Page d'accueil autonome (`index.html`). Rien dans `maquettes/` n'est déployé.

- **Charte** : celle du site, sans ajout. Barlow Condensed (titres), Manrope (textes), bleu `#0050a1`, anthracite `#101619`, blanc et gris du site.
- **Photos** : celles du site, passées dans un même noir et blanc (`media/`). `cavaliere.webp` est le détourage exact de `chantilly.webp` : garder les deux au même cadrage.
- **Mouvement** : une seule transition, cinq barres qui coulissent (fonction `barres`). Les scènes fixes (formations, Deauville, admission) ne s'activent que sur grand écran ; sur mobile et avec les animations réduites, la page défile normalement.
- **Plan de piste** : tracé recalculé à la taille de l'écran (`dessinePiste`).
- **Contenu** : repris d'academiedelaveau.com, relu le 30 décembre 2026 (page Contact inaccessible, coordonnées prises sur les autres pages).
- **WordPress** : le script contient des `<`, `&` et `=>` ; à adapter avant tout passage dans `pages/` (voir le README principal).
