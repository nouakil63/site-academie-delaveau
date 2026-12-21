/* Académie Delaveau · direction 2027 : en-tête, menu, vidéo d'ouverture, apparitions au défilement,
   passage d'un campus à l'autre (rideau) et formulaire de demande d'informations.
   Rappel WordPress : pas de signe « inférieur à » dans ce script (voir scripts/check_inline_scripts.py). */
(() => {
  "use strict";
  const T = {
    menu: "{{fr}}Menu{{en}}Menu{{/}}",
    close: "{{fr}}Fermer{{en}}Close{{/}}",
    send: "{{fr}}Envoyer ma demande{{en}}Send my request{{/}}",
    sending: "{{fr}}Envoi en cours…{{en}}Sending…{{/}}",
    required: "{{fr}}À renseigner.{{en}}Please fill in this field.{{/}}",
    invalid: "{{fr}}À vérifier.{{en}}Please check this field.{{/}}",
    email: "{{fr}}Cette adresse email semble incomplète.{{en}}This email address looks incomplete.{{/}}",
    consent: "{{fr}}Votre accord est nécessaire pour envoyer la demande.{{en}}We need your consent to send the request.{{/}}",
    check: "{{fr}}Certains champs sont à compléter.{{en}}Some fields need your attention.{{/}}",
    rate: "{{fr}}Trop d’envois depuis cette connexion. Réessayez dans une heure.{{en}}Too many requests from this connection. Please try again in an hour.{{/}}",
    failed: "{{fr}}Votre demande n’a pas pu être envoyée.{{en}}Your request could not be sent.{{/}}",
    offline: "{{fr}}L’envoi n’a pas abouti. Vérifiez votre connexion, puis réessayez.{{en}}The request did not go through. Check your connection and try again.{{/}}",
    byMail: "{{fr}}Vous pouvez aussi nous l’envoyer par email{{en}}You can also send it to us by email{{/}}",
    orCall: "{{fr}}ou nous appeler au{{en}}or call us on{{/}}",
    subject: "{{fr}}Académie Delaveau French Riviera : demande d’informations{{en}}Académie Delaveau French Riviera: request for information{{/}}",
    doneTitle: "{{fr}}Demande envoyée{{en}}Request sent{{/}}",
    doneText: "{{fr}}Merci. Nous avons bien reçu votre demande et nous vous répondrons personnellement.{{en}}Thank you. We have received your request and will reply to you personally.{{/}}",
  };
  const MAIL = "contact@academiedelaveau.com";
  const PHONE = ["+33616017066", "{{fr}}06 16 01 70 66{{en}}+33 6 16 01 70 66{{/}}"];
  /* Les deux campus. lat : latitude en minutes d'arc (Deauville 49°21′ N, Biot 43°37′ N), affichée par le rideau. */
  const CAMPUS = {
    normandie: { name: "{{fr}}Normandie{{en}}Normandy{{/}}", place: "Deauville", lat: 49 * 60 + 21 },
    riviera: { name: "{{fr}}Côte d’Azur{{en}}French Riviera{{/}}", place: "Biot", lat: 43 * 60 + 37 },
  };
  const KEY = "dv-campus"; // même clé que partials/early.js
  const RECAPTCHA = "6Lf6oXopAAAAAOV1gnL0GkZGLOBV46_TKMr_CTOK"; // clé publique reCAPTCHA v3 du site (la clé secrète est vérifiée par l'extension)

  function init() {
    const root = document.getElementById("adl-page");
    if (!root || root.dataset.dvReady) return;
    root.dataset.dvReady = "true";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* En-tête : fond sombre dès que la page défile, s'efface en descendant, revient en remontant. */
    const header = root.querySelector("[data-header]");
    const burger = root.querySelector("[data-burger]");
    const burgerLabel = burger.querySelector("b");
    const menu = root.querySelector("[data-menu]");
    let lastY = window.scrollY;
    let ticking = false;
    const layers = reduced ? [] : Array.from(root.querySelectorAll("[data-parallax]"));
    function frame() {
      ticking = false;
      const y = window.scrollY;
      header.classList.toggle("is-stuck", y > 24);
      if (menu.hidden) header.classList.toggle("is-hidden", y > lastY && y > 520);
      lastY = y;
      /* Parallaxe légère : la photo glisse un peu moins vite que son cadre. */
      const vh = window.innerHeight;
      layers.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom > -120 && vh + 120 > r.top) {
          const p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
          el.style.setProperty("--dv-py", (-p * 0.085 * r.height).toFixed(1) + "px");
        }
      });
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    header.addEventListener("focusin", () => header.classList.remove("is-hidden"));
    frame();

    /* Menu mobile. */
    function setMenu(open) {
      menu.hidden = !open;
      burger.setAttribute("aria-expanded", String(open));
      burgerLabel.textContent = open ? T.close : T.menu;
      document.documentElement.style.overflow = open ? "hidden" : "";
      if (open) header.classList.remove("is-hidden");
    }
    menu.querySelectorAll(".dv-menu-links a").forEach((link, index) => link.style.setProperty("--i", String(index)));
    burger.addEventListener("click", () => setMenu(menu.hidden));
    menu.addEventListener("click", (event) => { if (event.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !menu.hidden) { setMenu(false); burger.focus(); }
    });
    window.matchMedia("(min-width: 1241px)").addEventListener("change", (event) => { if (event.matches) setMenu(false); });

    root.querySelectorAll("[data-year]").forEach((el) => { el.textContent = String(new Date().getFullYear()); });

    /* Apparitions au défilement. Les titres reçoivent un enfant qui porte le masque. */
    const targets = Array.from(root.querySelectorAll("[data-reveal]"));
    root.querySelectorAll('[data-reveal="up"]').forEach((el) => {
      const inner = document.createElement("span");
      inner.className = "dv-in";
      inner.append(...el.childNodes);
      el.appendChild(inner);
    });
    if (reduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-in"));
    } else {
      const seen = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) { entry.target.classList.add("is-in"); seen.unobserve(entry.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
      targets.forEach((el) => seen.observe(el));
    }

    /* Bandeau défilant : la liste est recopiée deux fois pour boucler sans raccord. */
    if (!reduced) {
      root.querySelectorAll("[data-ticker]").forEach((ticker) => {
        const track = ticker.firstElementChild;
        const list = track.firstElementChild;
        [1, 2].forEach(() => {
          const copy = list.cloneNode(true);
          copy.setAttribute("aria-hidden", "true");
          track.appendChild(copy);
        });
        ticker.classList.add("is-running");
      });
    }

    /* Vidéo d'ouverture : chargée après la page, jamais en économie de données ni si les animations sont réduites.
       La photo reste en place tant que la vidéo ne joue pas. */
    const video = root.querySelector("[data-video]");
    if (video && !reduced) {
      const net = navigator.connection;
      const slow = Boolean(net && (net.saveData || /2g|3g/.test(net.effectiveType || "")));
      if (!slow) {
        const play = () => { const p = video.play(); if (p && p.catch) p.catch(() => {}); };
        const load = () => {
          video.muted = true;
          video.addEventListener("playing", () => video.classList.add("is-playing"), { once: true });
          video.src = video.dataset.src;
          play();
          if ("IntersectionObserver" in window) {
            new IntersectionObserver((entries) => {
              entries.forEach((entry) => { if (entry.isIntersecting) play(); else video.pause(); });
            }, { threshold: 0.05 }).observe(video);
          }
        };
        if (document.readyState === "complete") load();
        else window.addEventListener("load", load, { once: true });
      }
    }

    /* Passage d'un campus à l'autre : le rideau couvre la page (il monte vers le sud, descend vers le nord),
       la latitude défile, puis la page d'arrivée s'ouvre sous le même rideau (voir partials/early.js). */
    const curtain = {
      name: root.querySelector("[data-curtain-name]"),
      lat: root.querySelector("[data-curtain-lat]"),
      place: root.querySelector("[data-curtain-place]"),
    };
    const here = root.dataset.campus;
    function latText(minutes) {
      const total = Math.round(minutes);
      const degrees = Math.floor(total / 60);
      return degrees + "°" + String(total - degrees * 60).padStart(2, "0") + "′ N";
    }
    function roll(from, to) {
      const t0 = performance.now();
      const step = (now) => {
        const k = Math.min(1, Math.max(0, (now - t0 - 250) / 950));
        curtain.lat.textContent = latText(from + (to - from) * (1 - Math.pow(1 - k, 3)));
        if (1 > k) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
    function leave(to, url) {
      if (root.classList.contains("is-leaving")) return;
      try { sessionStorage.setItem(KEY, JSON.stringify({ from: here, to: to, at: Date.now() })); } catch (_) { /* navigation privée : pas de rideau à l'arrivée */ }
      curtain.name.textContent = CAMPUS[to].name;
      curtain.place.textContent = CAMPUS[to].place;
      curtain.lat.textContent = latText(CAMPUS[here].lat);
      root.classList.remove("is-arriving", "is-arrived");
      root.dataset.to = to;
      root.classList.add("is-leaving");
      header.classList.remove("is-hidden");
      roll(CAMPUS[here].lat, CAMPUS[to].lat);
      window.setTimeout(() => { window.location.href = url; }, 1400);
    }
    root.addEventListener("click", (event) => {
      const link = event.target.closest("a[data-campus-go]");
      if (!link) return;
      const to = link.dataset.campusGo;
      if (to === here) {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
        return;
      }
      if (reduced || !curtain.name || !CAMPUS[to] || !CAMPUS[here] || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      leave(to, link.href);
    });
    /* Retour par le bouton « page précédente » : la page revient sans son rideau. */
    window.addEventListener("pageshow", (event) => {
      if (!event.persisted) return;
      try { sessionStorage.removeItem(KEY); } catch (_) { /* rien à effacer */ }
      root.classList.remove("is-leaving", "is-arriving", "is-arrived");
      delete root.dataset.to;
      root.classList.add("is-on");
    });

    /* Entrée en scène : tout de suite, ou sous le rideau si l'on arrive de l'autre campus. Le rideau reste fermé
       le temps de lire le nom du campus et que la page soit chargée (sans attendre plus de 1,4 s). */
    const start = () => root.classList.add("is-on");
    if (root.classList.contains("is-arriving")) {
      let opened = false;
      const open = () => {
        if (opened) return;
        opened = true;
        root.classList.add("is-arrived");
        window.setTimeout(start, 420);
        window.setTimeout(() => root.classList.remove("is-arriving", "is-arrived"), 1150);
      };
      window.setTimeout(() => {
        if (document.readyState === "complete") { open(); return; }
        window.addEventListener("load", open, { once: true });
        window.setTimeout(open, 840);
      }, 560);
    } else {
      requestAnimationFrame(() => requestAnimationFrame(start));
    }

    const form = root.querySelector("[data-form]");
    if (form) setupForm(form);
  }

  /* Demande d'informations : envoyée à l'extension « Pré-inscriptions Académie Delaveau »
     (POST /wp-json/adl/v1/preinscription, parcours « French Riviera »). En cas d'échec, la personne
     garde un moyen d'écrire : un lien email déjà rempli avec ce qu'elle a saisi. */
  function setupForm(form) {
    const submit = form.querySelector("[data-submit]");
    const alertBox = form.querySelector("[data-alert]");
    let sending = false;

    const fieldOf = (el) => el.closest(".dv-field, .dv-check");
    function setError(el, message) {
      const box = fieldOf(el);
      if (!box) return;
      let note = box.querySelector(".dv-field-error");
      box.classList.toggle("is-invalid", Boolean(message));
      if (!message) {
        if (note) note.remove();
        el.removeAttribute("aria-invalid");
        el.removeAttribute("aria-describedby");
        return;
      }
      if (!note) {
        note = document.createElement("span");
        note.className = "dv-field-error";
        note.id = el.id + "-error";
        box.appendChild(note);
      }
      note.textContent = message;
      el.setAttribute("aria-invalid", "true");
      el.setAttribute("aria-describedby", note.id);
    }
    function problem(el) {
      const value = el.type === "checkbox" ? (el.checked ? "1" : "") : el.value.trim();
      if (el.required && !value) return el.type === "checkbox" ? T.consent : T.required;
      if (el.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return T.email;
      return "";
    }
    function validate() {
      let first = null;
      Array.from(form.elements).forEach((el) => {
        if (!el.name || el.type === "hidden" || el.name === "adl_site") return;
        const message = problem(el);
        setError(el, message);
        if (message && !first) first = el;
      });
      if (first) first.focus();
      return !first;
    }
    form.addEventListener("input", (event) => { if (fieldOf(event.target) && fieldOf(event.target).classList.contains("is-invalid")) setError(event.target, problem(event.target)); });
    form.addEventListener("change", (event) => { if (fieldOf(event.target) && fieldOf(event.target).classList.contains("is-invalid")) setError(event.target, problem(event.target)); });

    function showAlert(text, withFallback) {
      alertBox.replaceChildren(document.createTextNode(text));
      if (withFallback) {
        const lines = [];
        Array.from(form.elements).forEach((el) => {
          if (!el.name || el.type === "hidden" || el.type === "checkbox" || el.name === "adl_site" || !el.value.trim()) return;
          const label = form.querySelector('label[for="' + el.id + '"]');
          lines.push((label ? label.textContent.replace(/\s+/g, " ").trim() : el.name) + " : " + el.value.trim());
        });
        const mail = document.createElement("a");
        mail.href = "mailto:" + MAIL + "?subject=" + encodeURIComponent(T.subject) + "&body=" + encodeURIComponent(lines.join("\n"));
        mail.textContent = MAIL;
        const phone = document.createElement("a");
        phone.href = "tel:" + PHONE[0];
        phone.textContent = PHONE[1];
        alertBox.append(" " + T.byMail + " (", mail, ") " + T.orCall + " ", phone, ".");
      }
      alertBox.hidden = false;
      alertBox.focus();
    }

    function loadRecaptcha() {
      if (window.grecaptcha && typeof window.grecaptcha.ready === "function") return Promise.resolve(window.grecaptcha);
      return new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = "https://www.google.com/recaptcha/api.js?render=" + RECAPTCHA;
        script.async = true;
        script.onload = () => resolve(window.grecaptcha || null);
        script.onerror = () => resolve(null);
        document.head.appendChild(script);
      });
    }
    async function captcha() {
      const g = await loadRecaptcha();
      if (!g || typeof g.ready !== "function") return "";
      return new Promise((resolve) => {
        const timer = setTimeout(() => resolve(""), 10000);
        const done = (token) => { clearTimeout(timer); resolve(typeof token === "string" ? token : ""); };
        try { g.ready(() => g.execute(RECAPTCHA, { action: "preinscription" }).then(done, () => done(""))); } catch (_) { done(""); }
      });
    }
    function route(path) {
      const link = document.querySelector('link[rel="https://api.w.org/"]');
      const base = (link && link.href) || "/wp-json/";
      return base.indexOf("?") === -1 ? base.replace(/\/?$/, "/") + path : base + path;
    }
    function done() {
      const box = document.createElement("div");
      box.className = "dv-form-done";
      box.tabIndex = -1;
      box.setAttribute("role", "status");
      const title = document.createElement("h3");
      title.textContent = T.doneTitle;
      const text = document.createElement("p");
      text.textContent = T.doneText;
      box.append(title, text);
      form.replaceWith(box);
      box.focus({ preventScroll: true });
      box.scrollIntoView({ block: "center" });
    }

    async function send() {
      if (sending) return;
      alertBox.hidden = true;
      if (!validate()) return;
      sending = true;
      submit.disabled = true;
      submit.textContent = T.sending;
      try {
        const data = new FormData(form);
        data.set("source", window.location.href);
        data.set("recaptcha", await captcha());
        const controller = typeof AbortController === "function" ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), 45000) : 0;
        let response;
        try {
          response = await fetch(route("adl/v1/preinscription"), { method: "POST", body: data, headers: { Accept: "application/json" }, credentials: "same-origin", signal: controller ? controller.signal : undefined });
        } finally {
          clearTimeout(timer);
        }
        const answer = await response.json().catch(() => null);
        if (answer && answer.ok) { done(); return; }
        if (response.status === 429) { showAlert(T.rate, true); return; }
        const errors = answer && answer.data && answer.data.errors;
        let marked = 0;
        if (errors) {
          Object.keys(errors).forEach((name) => {
            const el = form.elements[name];
            if (el && el.name && el.type !== "hidden") { setError(el, problem(el) || T.invalid); marked += 1; }
          });
        }
        if (marked) { showAlert(T.check, false); return; }
        console.error("Demande French Riviera : réponse inattendue", response.status, answer);
        showAlert(T.failed, true);
      } catch (error) {
        console.error("Demande French Riviera : échec de l’envoi", error);
        showAlert(T.offline, true);
      } finally {
        sending = false;
        if (submit.isConnected) { submit.disabled = false; submit.textContent = T.send; }
      }
    }
    form.addEventListener("submit", (event) => { event.preventDefault(); send(); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
