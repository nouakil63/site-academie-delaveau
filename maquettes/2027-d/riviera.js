/* Page French Riviera : l'affiche, la navette et les éléments partagés avec les autres pages. */
{
  const { calme, borne, mel, lisse, avance, entree, proche, pose, barres, citation } = AD, $ = (id) => document.getElementById(id), tous = (s) => [...document.querySelectorAll(s)];
  const affiche = $("haut"), couple = $("couple"), echos = tous(".cavaliere.echo"), vagues = tous(".mer i"), vers = [...$("vers").children], trajet = $("trajet"), svg = trajet.querySelector("svg"), fait = trajet.querySelector(".arc-fait"), point = trajet.querySelector("circle");
  const parole = document.querySelector("[data-parole]"), eclaire = citation(parole), photos = tous("[data-barres]"), bandes = tous(".bande"), valeurs = tous(".valeurs .geant");
  let u = -1.1, u1 = u, u2 = u, debut = null, doux = 0, long = 1;

  /* Le même saut que sur l'accueil : u = -1 à l'appel, 0 au sommet. Au défilement, le couple plane au-dessus de l'horizon. */
  const vole = (el, v, p) => { el.style.transform = `translate3d(${(v * innerWidth * .8 + p * innerWidth * .07).toFixed(1)}px,${(v * v * innerHeight * .6 - p * innerHeight * .03).toFixed(1)}px,0) rotate(${(v * 20 + p * 5).toFixed(2)}deg)`; };
  function saute(t) {
    if (debut === null && couple.complete && !document.documentElement.matches(".arrive:not(.ouvre)")) debut = t;
    const k = debut === null ? 0 : borne((t - debut - 200) / 1500), p = avance(affiche);
    doux += (p - doux) * .14; u = -1.1 * Math.pow(1 - k, 3) + (k === 1 ? Math.sin(t / 1000) * .007 : 0); u1 += (u - u1) * .13; u2 += (u1 - u2) * .13;
    vole(couple, u, doux); [u1, u2].forEach((v, i) => { vole(echos[i], v, doux); echos[i].style.opacity = borne(Math.abs(u - v) * 3 - .06, 0, i ? .16 : .32).toFixed(3); });
    pose($("soleil"), "--haut", (mel(.06, 1.02, lisse(borne(k * .35 + doux * .75)))).toFixed(4)); pose($("mot"), "--x", (-doux * 7).toFixed(3) + "vw");
    vagues.forEach((v, i) => pose(v, "--r", ((i % 2 ? 1 : -1) * (Math.sin(t / 1400 + i) * .7 + doux * 5)).toFixed(3) + "vw"));
    const n = p > .66 ? 2 : p > .3 ? 1 : 0; vers.forEach((s, i) => { s.classList.toggle("dit", i === n); s.classList.toggle("passe", n > i); });
  }
  function trace() {
    const w = svg.clientWidth, h = svg.clientHeight, b = h * .82;
    trajet.querySelectorAll("path").forEach((x) => x.setAttribute("d", `M0 ${b}H${w * .24}C${w * .38} ${b} ${w * .38} 16 ${w * .5} 16S${w * .62} ${b} ${w * .76} ${b}H${w}`)); long = fait.getTotalLength(); fait.style.strokeDasharray = long;
  }
  function navette() { const p = calme ? .5 : lisse(borne((entree(trajet) - .2) / .6)), q = fait.getPointAtLength(long * p); fait.style.strokeDashoffset = (long * (1 - p)).toFixed(1); point.setAttribute("cx", q.x); point.setAttribute("cy", q.y); }

  function peint(t) {
    if (proche(affiche)) saute(t);
    if (proche(trajet)) navette();
    if (proche(parole)) eclaire();
    photos.forEach((el) => { if (proche(el)) pose(el, "--coupe", barres(borne((entree(el) - .08) / .32))); });
    bandes.forEach((el) => { if (proche(el)) pose(el.firstElementChild, "--py", entree(el).toFixed(4)); });
    valeurs.forEach((el, i) => { if (proche(el)) pose(el, "--dx", innerWidth > 760 ? ((1 - lisse(borne(entree(el) * 2.2))) * (i % 2 ? 16 : 9)).toFixed(3) : 0); });
    requestAnimationFrame(peint);
  }
  const taille = () => { trace(); navette(); }; addEventListener("resize", taille); taille();
  if (calme) { vers.forEach((s, i) => s.classList.toggle("dit", i === 2)); } else requestAnimationFrame(peint);

  $("demande-form").addEventListener("submit", (e) => { e.preventDefault(); $("retour").textContent = "Maquette : la demande n’est pas envoyée. Le formulaire sera branché au moment de l’intégration."; });
}
