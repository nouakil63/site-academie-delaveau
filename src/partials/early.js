/* Posé juste après le rideau, avant le contenu : signale que le script tourne (classe dv-js, qui autorise les états
   de départ des animations) et, si l'on arrive de l'autre campus, garde le rideau fermé dès le premier affichage.
   Rappel WordPress : pas de signe « inférieur à » dans ce script. */
(() => {
  const root = document.getElementById("adl-page");
  if (!root) return;
  root.classList.add("dv-js");
  try {
    const move = JSON.parse(sessionStorage.getItem("dv-campus") || "null");
    sessionStorage.removeItem("dv-campus");
    const still = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still && move && move.to === root.dataset.campus && 15000 > Date.now() - move.at) root.classList.add("is-arriving");
  } catch (_) { /* stockage indisponible : la page s'ouvre sans rideau */ }
  /* Si le script principal ne démarre pas, rien ne doit rester masqué. */
  window.setTimeout(() => { if (!root.dataset.dvReady) root.classList.remove("dv-js", "is-arriving"); }, 5000);
})();
