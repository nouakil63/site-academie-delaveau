/* Passage d'un campus à l'autre : la transition des maquettes. Cinq barres couvrent la page l'une après l'autre,
   la page d'arrivée se découvre quand elles repartent. La première ligne de chaque page garde les barres fermées
   dès l'affichage si l'on arrive de l'autre campus. */
{
  const racine = document.documentElement, ici = racine.dataset.campus, rideau = document.getElementById("passage"), nom = rideau.querySelector("p"), NOMS = { normandie: "Normandie", riviera: "Côte d’Azur" };
  nom.textContent = NOMS[ici];
  /* AD.barres ouvre par la droite ; ferme() est son miroir : les barres repartent par la gauche. */
  const ferme = (p) => { const pts = ["0% 0%"]; for (let i = 0; i !== 5; i++) { const x = ((1 - AD.lisse(AD.borne(p * 1.8 - i * .2))) * 100).toFixed(2); pts.push(`${x}% ${i * 20}%`, `${x}% ${i * 20 + 20}%`); } return `polygon(${pts.join(",")},0% 100%)`; };
  const joue = (duree, trace, sens) => { const t0 = performance.now(), pas = (t) => { const p = AD.borne((t - t0) / duree); rideau.style.setProperty("--coupe", trace(p)); rideau.style.setProperty("--mx", ((sens > 0 ? 1 - AD.lisse(p) : -AD.lisse(p)) * 14).toFixed(2) + "vw"); if (1 > p) requestAnimationFrame(pas); }; pas(t0); requestAnimationFrame(pas); };
  function part(vers, url) {
    if (racine.classList.contains("part")) return;
    const marque = JSON.stringify({ vers, a: Date.now() });
    try { sessionStorage.setItem("campus", marque); } catch (_) { window.name = "campus" + marque; }
    nom.textContent = NOMS[vers]; racine.dataset.vers = vers; joue(950, AD.barres, 1); racine.classList.add("part");
    setTimeout(() => { location.href = url; }, 1200);
  }
  document.addEventListener("click", (e) => {
    const l = e.target.closest("a[data-vers]"); if (!l) return;
    if (l.dataset.vers === ici || AD.calme || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault(); part(l.dataset.vers, l.href);
  });
  addEventListener("pageshow", (e) => { if (e.persisted) { racine.classList.remove("part", "arrive", "ouvre"); delete racine.dataset.vers; } });

  if (racine.classList.contains("arrive")) {
    let fait = false;
    const leve = () => { if (fait) return; fait = true; racine.classList.add("ouvre"); joue(950, ferme, -1); setTimeout(() => racine.classList.add("pret"), 300); setTimeout(() => racine.classList.remove("arrive", "ouvre"), 1000); };
    setTimeout(() => { if (document.readyState === "complete") leve(); else { addEventListener("load", leve, { once: true }); setTimeout(leve, 900); } }, 260);
  }
}
