/* Page French Riviera : le saut, les photos de concours ouvertes par les cinq barres, les disciplines. */
{
  const { calme, borne, mel, lisse, avance, entree, proche, pose, barres, citation } = AD, $ = (id) => document.getElementById(id), tous = (s) => [...document.querySelectorAll(s)];
  const haut = $("haut"), entete = $("entete"), couple = $("couple"), echos = tous(".echo"), monde = $("monde"), eclat = $("eclat"), concours = $("concours"), couches = tous(".couche");
  const parole = document.querySelector("[data-parole]"), eclaire = citation(parole), lignes = tous(".essentiel span"), passages = tous(".course"), lieux = tous(".campus-cote article");
  let u = -1.1, u1 = u, u2 = u, debut = null;

  /* Le même saut que sur l'accueil : u = -1 à l'appel, 0 au sommet. Au défilement, il finit son saut et sort du cadre pendant que les cinq barres ouvrent la photo de concours. */
  const vole = (el, v, z = 1, p = 0) => { el.style.transform = `translate3d(${(v * innerWidth * .8 + p * innerWidth * .05).toFixed(1)}px,${(v * v * innerHeight * .6).toFixed(1)}px,0) rotate(${(v * 20 + p * 4).toFixed(2)}deg) scale(${z})`; };
  function saute(t) {
    if (debut === null && couple.complete && !document.documentElement.matches(".arrive:not(.ouvre)")) debut = t;
    const k = debut === null ? 0 : borne((t - debut - 200) / 1500), p = avance(haut), q = borne((p - .05) / .7), sort = lisse(borne((p - .05) / .62));
    u = -1.1 * Math.pow(1 - k, 3) + Math.sin(t / 1000) * .007 * (k === 1 ? 1 - borne(p * 14) : 0) + sort * 1.5; u1 += (u - u1) * .13; u2 += (u1 - u2) * .13;
    vole(couple, u); [u1, u2].forEach((v, i) => { vole(echos[i], v); echos[i].style.opacity = borne(Math.abs(u - v) * 3 - .06, 0, i ? .16 : .32).toFixed(3); });
    pose(eclat, "--coupe", q > 0 ? barres(borne(q * 1.16)) : "inset(0 0 0 100%)"); pose(monde, "--coupe", q > .14 ? barres((q - .14) / .86) : "inset(0 0 0 100%)"); pose(monde, "--zoom", (1.12 - p * .12).toFixed(4));
  }
  /* Quatre photos de concours : chacune arrive par les barres, un liseré de couleur juste devant. */
  function visite() {
    const p = avance(concours) * (couches.length - 1);
    couches.forEach((c, i) => { if (!i) return; const q = borne((p - i + 1 - .3) / .7); c.style.visibility = q > 0 ? "visible" : "hidden"; pose(c, "--avant", barres(borne(q * 1.16))); pose(c, "--coupe", q > .14 ? barres((q - .14) / .86) : "inset(0 0 0 100%)"); });
  }
  function passe(el) {
    const p = entree(el), im = el.firstElementChild, l = im.offsetWidth, sens = Number(el.dataset.sens), k = borne((p - .06) / .88), w = innerWidth;
    pose(el, "--px", mel(-l * .7, w - l * .3, sens > 0 ? k : 1 - k).toFixed(1) + "px"); pose(el, "--mx", ((.5 - k) * 6 * sens).toFixed(3));
  }
  function peint(t) {
    if (proche(haut)) saute(t);
    if (proche(concours)) visite();
    if (proche(parole)) eclaire();
    lignes.forEach((el, i) => { if (proche(el)) pose(el, "--dx", ((1 - lisse(borne(entree(el) * 2.4))) * (i + 1) * 9).toFixed(3)); });
    passages.forEach((el) => { if (proche(el)) passe(el); });
    lieux.forEach((el) => { if (proche(el)) pose(el, "--py", entree(el).toFixed(4)); });
    requestAnimationFrame(peint);
  }
  if (!calme) requestAnimationFrame(peint);

  $("demande-form").addEventListener("submit", (e) => { e.preventDefault(); $("retour").textContent = "Maquette : la demande n’est pas envoyée. Le formulaire sera branché au moment de l’intégration."; });
}
