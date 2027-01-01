/* Académie Delaveau 2027. Un seul script, relancé à chaque changement de page par demarrer(). */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const racine = document.documentElement;
const calme = () => racine.classList.contains('calme');
const attendre = ms => new Promise(r => setTimeout(r, ms));
let fin = new AbortController(), aimants = [];

function demarrer() {
  fin.abort(); fin = new AbortController(); aimants = [];
  const { signal } = fin;
  const sur = (el, ev, fn, o = {}) => el?.addEventListener(ev, fn, { signal, ...o });
  const observateurs = [];
  const observer = (els, fn, o) => { const io = new IntersectionObserver(fn, o); els.forEach(e => io.observe(e)); observateurs.push(io); return io; };
  signal.addEventListener('abort', () => observateurs.forEach(o => o.disconnect()));

  /* Menu */
  const menu = $('#menu'), ouvrir = $('[data-menu]');
  const basculer = on => { menu.hidden = !on; document.body.classList.toggle('fige', on); ouvrir.setAttribute('aria-expanded', on); (on ? $('[data-menu-fermer]') : ouvrir).focus(); };
  sur(ouvrir, 'click', () => basculer(true));
  sur($('[data-menu-fermer]'), 'click', () => basculer(false));
  sur(document, 'keydown', e => {
    if (menu.hidden) return;
    if (e.key === 'Escape') basculer(false);
    if (e.key === 'Tab') { const f = $$('a,button', menu), a = f[0], z = f.at(-1); if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  });
  sur(menu, 'click', e => { if (e.target.closest('a')) { menu.hidden = true; document.body.classList.remove('fige'); } });

  /* Interrupteur d'animations, mémorisé */
  const inter = $('[data-animations]');
  const etat = () => { inter.textContent = calme() ? 'Activer les animations' : 'Désactiver les animations'; inter.setAttribute('aria-pressed', !calme()); };
  etat();
  sur(inter, 'click', () => { const y = inter.getBoundingClientRect().top; const non = racine.classList.toggle('calme'); try { localStorage.setItem('animations', non ? 'non' : 'oui'); } catch {} demarrer(); scrollBy({ top: $('[data-animations]').getBoundingClientRect().top - y, behavior: 'instant' }); });

  /* Vidéos : lecture seulement à l'écran */
  const videos = $$('[data-video]');
  videos.forEach(v => { v.controls = calme(); if (calme()) v.pause(); });
  if (!calme()) observer(videos, es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => { e.target.controls = true; }) : e.target.pause()), { threshold: .25 });
  /* Un clic met en pause ou relance */
  videos.forEach(v => sur(v, 'click', () => { if (!v.controls) v.paused ? v.play() : v.pause(); }));

  /* Photos et barres qui se découvrent une fois */
  if (!calme()) { const io = observer([...$$('.volet'), ...$$('.perches .haut')], es => es.forEach(e => { if (e.isIntersecting) { const i = $('img', e.target), va = () => e.target.classList.add('vu'); if (i && !i.complete) { i.addEventListener('load', va, { once: true }); i.loading = 'eager'; } else va(); /* masquée, une image « lazy » ne se chargerait jamais */ io.unobserve(e.target); } }), { threshold: .18 }); }

  /* Profondeur : la photo suit légèrement le pointeur */
  if (matchMedia('(hover:hover)').matches) $$('[data-profondeur]').forEach(el => {
    sur(el, 'pointermove', e => { if (calme()) return; const b = el.getBoundingClientRect(); el.style.setProperty('--dx', ((e.clientX - b.left) / b.width - .5) * -22 + 'px'); el.style.setProperty('--dy', ((e.clientY - b.top) / b.height - .5) * -16 + 'px'); });
    sur(el, 'pointerleave', () => { el.style.removeProperty('--dx'); el.style.removeProperty('--dy'); });
  });

  film(sur, signal); partage(sur); trouver(sur); visite(sur); calcul(sur); comparer(sur); onglets(sur); recherche(sur); journal(sur); criteres(sur); volees(sur); cursus(sur); horizon(sur); messages(sur); defilement(sur, observer);
}

function film(sur, signal) {
  const f = $('[data-film]'); if (!f) return;
  const plans = $$('.plan', f), legende = $('[data-legende-film]', f), bouton = $('[data-film-pause]', f), video = $('video', f);
  let i = 0, pause = calme(), t;
  const suivant = () => { plans.forEach(p => p.classList.remove('avant')); plans[i].classList.replace('on', 'avant'); i = (i + 1) % plans.length; plans[i].classList.add('on'); legende.textContent = plans[i].dataset.legende; };
  const regler = () => { clearInterval(t); f.classList.toggle('pause', pause); bouton.textContent = pause ? 'Lecture' : 'Pause'; bouton.setAttribute('aria-pressed', pause); if (video) pause ? video.pause() : video.play().catch(() => {}); else if (!pause) t = setInterval(() => { if (!document.hidden && f.getBoundingClientRect().bottom > 0 && f.getBoundingClientRect().top < innerHeight) suivant(); }, 6500); };
  regler();
  sur(bouton, 'click', () => { pause = !pause; if (!pause && !video) suivant(); regler(); });
  signal.addEventListener('abort', () => clearInterval(t));
}
/* Les vues cachées se chargent après la première, avant d'être demandées. */
function prevoir(el) { const va = () => $$('img', el).forEach(i => { i.loading = 'eager'; }); document.readyState === 'complete' ? setTimeout(va, 300) : addEventListener('load', va, { once: true }); }
function criteres(sur) {
  const c = $('[data-criteres]'); if (!c) return;
  const bs = $$('[data-critere]', c);
  bs.forEach((b, i) => sur(b, 'click', () => { bs.forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.reponses', c).forEach(r => [...r.children].forEach((p, j) => p.classList.toggle('on', j === i))); }));
}
/* Volet de détail, natif : fermé par Échap, le bouton ou un clic à côté. Flèches ou boutons pour changer de thème. */
function volees(sur) {
  let source;
  const ouvrir = (id, suite) => { const d = $('#' + id); $$('img', d).forEach(i => { i.loading = 'eager'; }); d.classList.toggle('suite-de', !!suite); d.showModal(); $('.volee-fond', d).scrollTop = 0; };
  const passer = (d, id) => { ouvrir(id, true); d.close(); source = $(`[data-ouvrir="${id}"]`) || source; };
  $$('[data-ouvrir]').forEach(b => sur(b, 'click', () => { source = b; ouvrir(b.dataset.ouvrir); }));
  $$('.volee').forEach(d => {
    sur(d, 'click', e => { const v = e.target.closest('[data-vers]'); if (v) passer(d, v.dataset.vers); else if (e.target === d || e.target.closest('[data-fermer]')) d.close(); });
    sur(d, 'keydown', e => { const v = $$('[data-vers]', d)[{ ArrowLeft: 0, ArrowRight: 1 }[e.key]]; if (v) { e.preventDefault(); passer(d, v.dataset.vers); } });
    sur(d, 'close', () => { if (!$('.volee[open]')) source?.focus(); });
  });
}
function partage(sur) {
  const p = $('[data-partage]'); if (!p) return;
  $$('[data-cote]', p).forEach(a => { const va = () => { p.dataset.vers = a.dataset.cote; }; sur(a, 'pointerenter', e => e.pointerType === 'mouse' && va()); sur(a, 'focusin', va); });
  sur(p, 'pointerleave', () => delete p.dataset.vers);
}
function trouver(sur) {
  const t = $('[data-trouver]'); if (!t) return; prevoir(t);
  $$('[data-choix]', t).forEach(b => sur(b, 'click', () => {
    $$('[data-choix]', t).forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('[data-vue]', t).forEach(v => { const on = v.dataset.vue === b.dataset.choix; v.classList.toggle('on', on); v.inert = !on; });
    if (innerWidth <= 760) $('.trouver-vues', t).scrollIntoView({ behavior: calme() ? 'instant' : 'smooth', block: 'center' });
  }));
}
function visite(sur) {
  const v = $('[data-visite]'); if (!v) return; prevoir(v);
  $$('[data-lieu]', v).forEach((b, i) => { const va = () => { $$('[data-lieu]', v).forEach(x => x.setAttribute('aria-pressed', x === b)); $$('figure', v).forEach((f, j) => { f.classList.toggle('on', j === i); f.toggleAttribute('aria-hidden', j !== i); if (j !== i) f.setAttribute('aria-hidden', 'true'); }); }; sur(b, 'click', va); });
}
function calcul(sur) {
  const f = $('[data-stage]'); if (!f) return;
  const d = JSON.parse(f.dataset.stage), euro = n => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(n);
  const maj = () => {
    const v = new FormData(f), x = d.formats.find(o => o.key === v.get('formule')), s = d.sessions[v.get('session')], j = +v.get('duree'), im = x.key === 'immersion';
    const prix = im ? x.price * j : x.price;
    $('[data-duree]', f).hidden = !im; $('[data-duree]', f).style.display = im ? '' : 'none';
    $('[data-prix]', f).textContent = euro(prix);
    $('[data-dates]', f).textContent = x.key === 'prestige' ? s.prestigeDates : im ? (j === 2 ? s.twoDays : `${j} jours, ${s.dates[0].toLowerCase() + s.dates.slice(1)}. Jours à confirmer avec l’Académie.`) : s.dates;
    $('[data-acompte]', f).textContent = `Acompte de 15 % : ${euro(Math.round(prix * 15) / 100)}. Solde une semaine avant le stage.`;
    $('[data-contenu]', f).replaceChildren(...x.items.filter(t => !/338/.test(t)).map(t => Object.assign(document.createElement('li'), { textContent: t })));
  };
  sur(f, 'change', maj); sur(f, 'submit', e => e.preventDefault()); maj();
}
function comparer(sur) {
  const bs = $$('[data-colonne]'); if (!bs.length) return;
  const t = $('#comparer table');
  bs.forEach(b => sur(b, 'click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    if (!on && bs.filter(x => x.getAttribute('aria-pressed') === 'true').length < 2) return;
    b.setAttribute('aria-pressed', on);
    [...t.rows].forEach(r => { r.cells[b.dataset.colonne].hidden = !on; r.cells[b.dataset.colonne].style.display = on ? '' : 'none'; });
  }));
}
function onglets(sur) {
  const o = $('[data-onglets]'); if (!o) return;
  const ts = $$('[role=tab]', o);
  const montrer = (t, focus) => { ts.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; }); if (focus) t.focus(); };
  ts.forEach((t, i) => { sur(t, 'click', () => montrer(t)); sur(t, 'keydown', e => { const p = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (p) { e.preventDefault(); montrer(ts[(i + p + ts.length) % ts.length], true); } }); });
  const veut = $('#t-' + CSS.escape(parametres().get('parcours') || 'aucun')); if (veut) montrer(veut);
}
function recherche(sur) {
  const c = $('[data-recherche]'); if (!c) return;
  const plat = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  sur(c, 'input', () => {
    const q = plat(c.value.trim()); let n = 0;
    $$('.groupes details').forEach(d => { d.hidden = !plat(d.textContent).includes(q); n += !d.hidden; });
    $$('.groupes section').forEach(s => { s.hidden = !$('details:not([hidden])', s); });
    $('[data-compte]').textContent = !q ? '' : n ? `${n} réponse${n > 1 ? 's' : ''}` : 'Aucune réponse avec ce mot. Écrivez-nous, nous répondons sous 24 heures.';
  });
}
function journal(sur) {
  const bs = $$('[data-type]');
  bs.forEach(b => sur(b, 'click', () => { bs.forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.journal li').forEach(l => { l.hidden = !!b.dataset.type && l.dataset.t !== b.dataset.type; }); }));
}
function cursus(sur) {
  const c = $('[data-cursus]'); if (!c) return;
  const bs = $$('[data-c]', c).filter(b => b.tagName === 'BUTTON'), m = $('.marches', c);
  const aria = v => $$('li', m).forEach(l => [...l.children].forEach((s, i) => s.setAttribute('aria-hidden', i != v)));
  aria(0); bs.forEach(b => sur(b, 'click', () => { bs.forEach(x => x.setAttribute('aria-pressed', x === b)); m.dataset.c = b.dataset.c; aria(b.dataset.c); }));
}
function horizon(sur) {
  const h = $('[data-horizon]'); if (!h) return;
  const pas = n => h.scrollBy({ left: n * ($('figure', h).offsetWidth + 10), behavior: calme() ? 'instant' : 'smooth' });
  $$('[data-pas]').forEach(b => sur(b, 'click', () => pas(+b.dataset.pas)));
  sur(h, 'keydown', e => { const p = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (p) { e.preventDefault(); pas(p); } });
}
function messages(sur) {
  $$('[data-message]').forEach(f => {
    const cle = 'brouillon-' + f.dataset.message, etat = $('[data-etat]', f), champs = $$('input,select,textarea:not([readonly])', f);
    try { const b = JSON.parse(sessionStorage.getItem(cle) || '{}'); champs.forEach(c => { if (b[c.id]) c.value = b[c.id]; }); } catch {}
    const objet = { 'portes-ouvertes': 'Les portes ouvertes', tarifs: 'Les tarifs' }[parametres().get('objet')]; if (objet && $('#c-objet', f)) $('#c-objet', f).value = objet;
    sur(f, 'input', e => { e.target.removeAttribute('aria-invalid'); try { sessionStorage.setItem(cle, JSON.stringify(Object.fromEntries(champs.map(c => [c.id, c.value])))); } catch {} });
    sur(f, 'submit', e => {
      e.preventDefault();
      const faux = champs.filter(c => !c.checkValidity());
      champs.forEach(c => faux.includes(c) ? c.setAttribute('aria-invalid', 'true') : c.removeAttribute('aria-invalid'));
      if (faux.length) { etat.textContent = 'À compléter : ' + faux.map(c => c.name.toLowerCase() + (c.type === 'email' && c.value ? ' (adresse incomplète)' : '')).join(', ') + '.'; faux[0].focus(); return; }
      etat.textContent = '';
      const texte = 'Bonjour,\n\n' + champs.filter(c => c.value).map(c => `${c.name} : ${c.value}`).join('\n') + '\n', sujet = f.dataset.message === 'riviera' ? 'Projet sportif, French Riviera' : 'Demande : ' + $('#c-objet', f).value;
      $('.pret', f).hidden = false; $('.pret textarea', f).value = texte; $('[data-envoi]', f).href = `mailto:contact@academiedelaveau.com?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(texte)}`; $('[data-envoi]', f).focus();
    });
    sur($('[data-copier]', f), 'click', async e => { const z = $('.pret textarea', f); try { await navigator.clipboard.writeText(z.value); e.target.textContent = 'Message copié'; } catch { z.focus(); z.select(); e.target.textContent = 'Texte sélectionné, copiez-le'; } });
  });
}
function defilement(sur, observer) {
  const entete = $('.entete'), lames = $('[data-lames]'), trajet = $('[data-trajet]'), allee = $('[data-allee]'), rang = $('.allee-rang'), mots = $('[data-mots]'), fil = $('[data-fil]');
  if (mots && !mots.querySelector('span')) { const t = mots.textContent.split(' '); mots.replaceChildren(...t.flatMap(m => [Object.assign(document.createElement('span'), { textContent: m }), ' '])); }
  const spans = mots ? $$('span', mots) : [], borne = v => Math.min(1, Math.max(0, v));
  const avance = el => { const b = el.getBoundingClientRect(); return borne(-b.top / (b.height - innerHeight)); };
  const chapitres = [...$$('[data-fil] a')].map(a => [a, $(a.getAttribute('href'))]).filter(c => c[1]);
  let attente = false;
  const maj = () => {
    attente = false;
    if (document.body.matches('.u-a,.u-r')) entete.classList.toggle('pose', scrollY > (lames && !calme() ? lames.offsetHeight - innerHeight * .6 : innerHeight * .7));
    if (!calme()) {
      if (lames) { const p = avance(lames); lames.style.setProperty('--p', p); $$('.lame', lames).forEach((l, i) => { const q = borne((p * 1.35 - .12 - [.2, .1, 0, .1, .2][i]) / .62); l.style.setProperty('--d', (i % 2 ? 1 : -1) * q * q * (3 - 2 * q)); }); }
      if (trajet) trajet.style.setProperty('--p', avance(trajet));
      if (allee && innerWidth > 760) rang.style.transform = `translateX(${-avance(allee) * (rang.scrollWidth - innerWidth)}px)`; else if (allee) rang.style.transform = '';
      if (mots) { const b = mots.getBoundingClientRect(), p = borne((innerHeight * .88 - b.top) / (b.height + innerHeight * .38)); spans.forEach((s, i) => s.classList.toggle('lu', i < p * spans.length)); }
    }
    if (chapitres.length) { let ici = null; for (const c of chapitres) if (c[1].getBoundingClientRect().top < innerHeight * .45) ici = c[0]; chapitres.forEach(c => { c[0].classList.toggle('ici', c[0] === ici); c[0] === ici ? c[0].setAttribute('aria-current', 'true') : c[0].removeAttribute('aria-current'); }); fil?.classList.toggle('on', !!ici); }
  };
  const demande = () => { if (!attente) { attente = true; requestAnimationFrame(maj); } };
  sur(window, 'scroll', demande, { passive: true }); sur(window, 'resize', demande); maj();
}

/* Changement de page sans rechargement. En cas d'échec, navigation normale. */
let adresse = location.href, tour = 0;
const parametres = () => new URL(adresse, location.href).searchParams;
const page = u => new URL(u, location.href).pathname.split('/').pop() || 'index.html';
const univers = d => d.body.classList.contains('u-r') ? 'French Riviera' : d.body.classList.contains('u-n') ? 'Normandie' : 'Académie Delaveau';
function viser(hash) { const c = hash && hash.length > 1 && $('#' + CSS.escape(hash.slice(1))); if (c) c.scrollIntoView({ behavior: 'instant' }); else scrollTo({ top: 0, behavior: 'instant' }); }
async function aller(url, { retour = false, y = 0 } = {}) {
  const moi = ++tour, u = new URL(url, location.href), rideau = $('.rideau');
  let doc;
  const charge = fetch(u.pathname.split('/').pop() || 'index.html').then(r => { if (!r.ok) throw r.status; return r.text(); }).then(t => new DOMParser().parseFromString(t, 'text/html'));
  charge.catch(() => {});
  const vers = /french-riviera/.test(u.pathname) ? 'French Riviera' : /(index\.html|\/)$/.test(u.pathname) ? 'Académie Delaveau' : 'Normandie';
  const grand = !calme() && vers !== univers(document);
  if (grand) { $('b', rideau).textContent = vers; rideau.className = 'rideau'; rideau.offsetWidth; rideau.classList.add('ferme'); }
  try { doc = await charge; if (!$('#site', doc)) throw 0; } catch { location.href = url; return; }
  if (grand) await attendre(720);
  if (moi !== tour) return;
  const poser = () => {
    if (!retour) { try { history.replaceState({ y: scrollY }, ''); history.pushState({ y: 0 }, '', u.href); } catch {} }
    adresse = u.href; document.title = doc.title; document.body.className = doc.body.className; $('#site').replaceWith(document.adoptNode($('#site', doc)));
    demarrer(); retour ? scrollTo({ top: y, behavior: 'instant' }) : viser(u.hash);
    const m = $('#contenu'); m.tabIndex = -1; m.style.outline = 'none'; m.focus({ preventScroll: true });
  };
  if (!grand && !calme() && document.startViewTransition) { const v = document.startViewTransition(poser); v.ready.catch(() => {}); v.finished.catch(() => {}); } else poser();
  if (grand) { await attendre(60); rideau.classList.replace('ferme', 'ouvre'); await attendre(800); if (moi === tour) rideau.className = 'rideau'; }
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return;
  const h = a.getAttribute('href'); if (/^(mailto|tel|https?):/.test(h)) return;
  if (h[0] === '#' || (page(a.href) === page(adresse) && a.hash)) { const c = $('#' + CSS.escape(a.hash.slice(1))); if (c) { e.preventDefault(); c.scrollIntoView({ behavior: calme() ? 'instant' : 'smooth' }); if (c.id === 'contenu') { c.tabIndex = -1; c.focus({ preventScroll: true }); } try { history.replaceState(history.state, '', a.hash); } catch {} } return; }
  if (location.protocol === 'file:') return;
  e.preventDefault(); aller(a.href);
});
addEventListener('popstate', e => { if (page(location.href) !== page(adresse)) aller(location.href, { retour: true, y: e.state?.y || 0 }); });
try { history.scrollRestoration = 'manual'; } catch {}
demarrer(); if (location.hash) viser(location.hash);
}
