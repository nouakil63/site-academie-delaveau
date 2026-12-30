/* Pages intérieures : couple cavalier-cheval, photos à barres, piliers, compteurs. */
{
  const { calme, borne, mel, lisse, entree, proche, pose, barres, citation } = AD, tous = (s) => [...document.querySelectorAll(s)];
  const tete = document.querySelector(".tete"), mot = tete.querySelector("h1 span"), couple = tete.querySelector(".couple"), sens = Number(couple.dataset.sens);
  const paroles = tous("[data-parole]").map((el) => [el, citation(el)]), photos = tous("[data-barres]"), bandes = tous(".bande"), piliers = tous(".piliers"), suites = tous(".quatre, .douze");

  /* La photo fixe suit la rubrique lue ; sans animation, elle change d'un coup. */
  function changePhotos() {
    piliers.forEach((el) => {
      if (!proche(el)) return;
      const images = el.querySelectorAll(".pile img");
      el.querySelectorAll("article").forEach((a, i) => { if (i) pose(images[i], "--coupe", barres(cran(borne((innerHeight * .8 - a.getBoundingClientRect().top) / (innerHeight * .5))))); });
    });
  }
  const cran = (p) => calme ? Math.round(p) : p;

  function peint() {
    if (proche(tete)) {
      const p = borne(scrollY / tete.offsetHeight);
      couple.style.transform = `translate3d(${(p * sens * 62).toFixed(2)}vw,0,0)`;
      mot.style.transform = `translate3d(${(-p * sens * 16).toFixed(2)}vw,0,0)`;
    }
    paroles.forEach(([el, eclaire]) => { if (proche(el)) eclaire(); });
    photos.forEach((el) => { if (proche(el)) pose(el, "--coupe", barres(borne((entree(el) - .08) / .32))); });
    bandes.forEach((el) => { if (proche(el)) pose(el.firstElementChild, "--py", entree(el).toFixed(4)); });
    changePhotos();
    suites.forEach((el) => {
      if (!proche(el)) return;
      const p = borne((innerHeight * .92 - el.getBoundingClientRect().top) / (innerHeight * .62)), n = el.children.length;
      [...el.children].forEach((c, i) => pose(c, "--h", lisse(borne(p * (n * .5 + 1) - i * .5)).toFixed(3)));
    });
    requestAnimationFrame(peint);
  }
  if (calme) { addEventListener("scroll", changePhotos, { passive: true }); changePhotos(); } else requestAnimationFrame(peint);
}
