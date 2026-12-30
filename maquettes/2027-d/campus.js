/* Passage d'un campus à l'autre, repris des premières maquettes French Riviera : le rideau couvre la page
   (il monte vers le sud, descend vers le nord), la latitude défile, puis la page d'arrivée s'ouvre dessous.
   Le début se joue dans la première ligne de chaque page : elle garde le rideau fermé si l'on arrive de l'autre campus. */
{
  const CAMPUS = { normandie: { nom: "Normandie", lieu: "Deauville", lat: 49 * 60 + 21 }, riviera: { nom: "Côte d’Azur", lieu: "Biot", lat: 43 * 60 + 37 } };
  const racine = document.documentElement, ici = racine.dataset.campus, rideau = document.getElementById("rideau"), [nom, lat, lieu] = ["nom", "lat", "ville"].map((x) => rideau.querySelector("." + x));
  const degres = (m) => { const t = Math.round(m), d = Math.floor(t / 60); return d + "°" + String(t - d * 60).padStart(2, "0") + "′ N"; };
  const ecrit = (c) => { nom.firstElementChild.textContent = CAMPUS[c].nom; lieu.textContent = CAMPUS[c].lieu; };
  ecrit(ici); lat.textContent = degres(CAMPUS[ici].lat);

  function part(vers, url) {
    if (racine.classList.contains("part")) return;
    const marque = JSON.stringify({ vers, a: Date.now() });
    try { sessionStorage.setItem("campus", marque); } catch (_) { window.name = "campus" + marque; }
    ecrit(vers); racine.dataset.vers = vers; racine.classList.add("part");
    const debut = performance.now(), a = CAMPUS[ici].lat, b = CAMPUS[vers].lat;
    const roule = (t) => { const k = AD.borne((t - debut - 250) / 950); lat.textContent = degres(a + (b - a) * (1 - Math.pow(1 - k, 3))); if (1 > k) requestAnimationFrame(roule); };
    requestAnimationFrame(roule);
    setTimeout(() => { location.href = url; }, 1400);
  }
  document.addEventListener("click", (e) => {
    const l = e.target.closest("a[data-vers]"); if (!l) return;
    if (l.dataset.vers === ici || AD.calme || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault(); part(l.dataset.vers, l.href);
  });
  addEventListener("pageshow", (e) => { if (e.persisted) { racine.classList.remove("part", "arrive", "ouvre"); delete racine.dataset.vers; } });

  if (racine.classList.contains("arrive")) {
    let fait = false;
    const leve = () => { if (fait) return; fait = true; racine.classList.add("ouvre"); setTimeout(() => racine.classList.add("pret"), 300); setTimeout(() => racine.classList.remove("arrive", "ouvre"), 1100); };
    setTimeout(() => { if (document.readyState === "complete") leve(); else { addEventListener("load", leve, { once: true }); setTimeout(leve, 840); } }, 560);
  }
}
