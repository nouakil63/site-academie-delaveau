# Maquette 2027, direction C : le tracé (direction retenue)

Site statique de cinq pages : `index.html`, `section-excellence.html`, `section-espoir.html`, `le-lab.html`, `les-stages.html`. Rien dans `maquettes/` n'est déployé.

- **Charte** : celle du site, sans ajout. Barlow Condensed (titres), Manrope (textes), bleus `#0050a1`, `#003e7f`, `#9fc3ec`, `#e5eef8`, anthracite `#101619`, blanc.
- **Fichiers** : `style.css` (toutes les pages), `commun.js` (en-tête, menu, outils de défilement), `pages.js` (pages intérieures). Le script propre à l'accueil est dans `index.html`.
- **Photos** : celles du site, passées dans un même noir et blanc (`media/`). `cavaliere.webp` est le détourage exact de `chantilly.webp` : garder les deux au même cadrage. Les `couple-*.webp` sont les détourages des ouvertures de page.
- **Mouvement** : une seule transition, cinq barres qui coulissent (fonction `barres`). Les scènes fixes de l'accueil ne s'activent que sur grand écran ; tout s'arrête avec les animations réduites.
- **Contenu** : repris d'academiedelaveau.com, relu le 30 décembre 2026 (page Contact inaccessible, coordonnées prises sur les autres pages).
- **WordPress** : les scripts contiennent des `<`, `&` et `=>` ; à adapter avant tout passage dans `pages/` (voir le README principal).
