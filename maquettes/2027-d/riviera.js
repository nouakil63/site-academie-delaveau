/* Page French Riviera : le saut au-dessus d'Antibes, les deux lieux, les disciplines. */
{
  const { calme, borne, mel, lisse, avance, entree, proche, pose, barres, citation } = AD, $ = (id) => document.getElementById(id), tous = (s) => [...document.querySelectorAll(s)];
  const haut = $("haut"), entete = $("entete"), couple = $("couple"), echos = tous(".echo"), monde = $("monde"), mots1 = tous(".mot-1"), lieux = $("lieux"), couches = tous(".couche");
  const parole = document.querySelector("[data-parole]"), eclaire = citation(parole), photos = tous("[data-barres]"), bandes = tous(".bande"), lignes = tous(".promesse h2 span"), passages = tous(".passage");
  let u = -1.1, u1 = u, u2 = u, debut = null;

  /* Le même saut que sur l'accueil : u = -1 à l'appel, 0 au sommet. Puis les cinq barres ouvrent la Méditerranée derrière le couple. */
  const vole = (el, v, z = 1, p = 0) => { el.style.transform = `translate3d(${(v * innerWidth * .8 + p * innerWidth * .05).toFixed(1)}px,${(v * v * innerHeight * .6).toFixed(1)}px,0) rotate(${(v * 20 + p * 4).toFixed(2)}deg) scale(${z})`; };
  function saute(t) {
    if (debut === null && couple.complete && !document.documentElement.matches(".arrive:not(.ouvre)")) debut = t;
    const k = debut === null ? 0 : borne((t - debut - 200) / 1500), p = avance(haut), ouvert = borne((p - .06) / .54), z = 1 + lisse(borne((p - .3) / .7)) * .1, ecart = lisse(borne((p - .55) / .45));
    u = -1.1 * Math.pow(1 - k, 3) + Math.sin(t / 1000) * .007 * (k === 1 ? 1 - borne(p * 14) : 0); u1 += (u - u1) * .13; u2 += (u1 - u2) * .13;
    vole(couple, u, 1, lisse(p)); [u1, u2].forEach((v, i) => { vole(echos[i], v); echos[i].style.opacity = p > .05 ? 0 : borne(Math.abs(u - v) * 3 - .06, 0, i ? .16 : .32).toFixed(3); });
    pose(monde, "--coupe", ouvert > 0 ? barres(ouvert) : "inset(0 0 0 100%)"); pose(monde, "--zoom", z.toFixed(4)); pose($("credit"), "--o", borne((p - .5) * 6).toFixed(2));
    mots1.forEach((m) => pose(m, "--x", (-ecart * 1.4).toFixed(3) + "vw")); pose($("mot2"), "--x", (ecart * 1.4).toFixed(3) + "vw");
  }
  function visite() {
    const p = avance(lieux);
    pose(couches[1], "--coupe", p > .34 ? barres(borne((p - .34) / .3)) : "inset(0 0 0 100%)"); couches[1].style.visibility = p > .34 ? "visible" : "hidden";
    pose(couches[0], "--zoom", (1.14 - borne(p / .6) * .12).toFixed(4)); pose(couches[1], "--zoom", (1.14 - borne((p - .3) / .7) * .12).toFixed(4)); pose($("fil"), "--f", p.toFixed(4));
  }
  function passe(el, i) {
    const p = entree(el), im = el.firstElementChild, l = im.offsetWidth, sens = Number(el.dataset.sens), k = borne((p - .06) / .88), w = innerWidth;
    const x = mel(-l * .9, w - l * .1, sens > 0 ? k : 1 - k); pose(el, "--px", x.toFixed(1) + "px"); pose(el, "--mx", ((.5 - k) * 7 * sens).toFixed(3));
    im.style.rotate = i ? "0deg" : ((k - .5) * 16).toFixed(2) + "deg";
  }
  function peint(t) {
    if (proche(haut)) saute(t);
    if (proche(lieux)) visite();
    if (proche(parole)) eclaire();
    lignes.forEach((el, i) => { if (proche(el)) pose(el, "--dx", ((1 - lisse(borne(entree(el) * 2.4))) * (i + 1) * 8).toFixed(3)); });
    passages.forEach((el, i) => { if (proche(el)) passe(el, i); });
    photos.forEach((el) => { if (proche(el)) pose(el, "--coupe", barres(borne((entree(el) - .08) / .32))); });
    bandes.forEach((el) => { if (proche(el)) pose(el.firstElementChild, "--py", entree(el).toFixed(4)); });
    requestAnimationFrame(peint);
  }
  if (!calme) requestAnimationFrame(peint);

  $("demande-form").addEventListener("submit", (e) => { e.preventDefault(); $("retour").textContent = "Maquette : la demande n’est pas envoyée. Le formulaire sera branché au moment de l’intégration."; });
}
