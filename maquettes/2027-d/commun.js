/* Commun à toutes les pages : outils de défilement, barres coulissantes, en-tête et menu. */
const AD = (() => {
  const $ = (id) => document.getElementById(id), racine = document.documentElement;
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const borne = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mel = (a, b, t) => a + (b - a) * t, lisse = (t) => t * t * (3 - 2 * t);
  const avance = (el) => borne(-el.getBoundingClientRect().top / Math.max(1, el.offsetHeight - innerHeight));
  const entree = (el) => { const r = el.getBoundingClientRect(); return borne((innerHeight - r.top) / (innerHeight + r.height)); };
  const proche = (el) => { const r = el.getBoundingClientRect(); return r.bottom > -80 && innerHeight + 80 > r.top; };
  const pose = (el, nom, v) => { if (el["_" + nom] !== v) { el["_" + nom] = v; el.style.setProperty(nom, v); } };

  /* Les cinq barres : p de 0 (fermé) à 1 (ouvert), décalées l'une après l'autre. */
  function barres(p) {
    if (p >= 1) return "none";
    const pts = ["100% 0%"];
    for (let i = 0; i !== 5; i++) { const x = ((1 - lisse(borne(p * 1.8 - i * .2))) * 100).toFixed(2); pts.push(`${x}% ${i * 20}%`, `${x}% ${i * 20 + 20}%`); }
    return `polygon(${pts.join(",")},100% 100%)`;
  }

  const large = matchMedia("(min-width: 1001px) and (min-height: 600px)"), entete = $("entete"), menu = $("menu"), burger = $("burger");

  let dernier = scrollY;
  const majEntete = () => { const y = scrollY; entete.classList.toggle("plein", y > innerHeight * .5); if (menu.hidden && Math.abs(y - dernier) > 6) { entete.classList.toggle("cache", y > dernier && y > 160); dernier = y; } };
  addEventListener("scroll", majEntete, { passive: true }); majEntete();
  const ouvre = (o) => { menu.hidden = !o; burger.setAttribute("aria-expanded", o); burger.textContent = o ? "Fermer" : "Menu"; racine.style.overflow = o ? "hidden" : ""; entete.classList.toggle("menu-ouvert", o); };
  burger.addEventListener("click", () => ouvre(menu.hidden));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) ouvre(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { ouvre(false); burger.focus(); } });
  large.addEventListener("change", (e) => { if (e.matches) ouvre(false); });

  if (!racine.classList.contains("arrive")) setTimeout(() => racine.classList.add("pret"), 120); else setTimeout(() => racine.classList.add("pret"), 4000); /* sous le rideau, campus.js donne le départ */

  /* Citation découpée en mots, éclairés au défilement */
  function citation(el) {
    if (calme) return () => {};
    el.innerHTML = el.textContent.split(" ").map((m) => `<s>${m}</s>`).join(" ");
    const mots = [...el.children];
    return () => { const r = el.getBoundingClientRect(), p = borne((innerHeight * .86 - r.top) / (innerHeight * .5 + r.height * .5)); mots.forEach((m, i) => pose(m, "--l", mel(.26, 1, borne(p * (mots.length + 2) - i)).toFixed(2))); };
  }
  return { calme, borne, mel, lisse, avance, entree, proche, pose, barres, large, citation };
})();
