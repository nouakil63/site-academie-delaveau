/* Films en haut des pages Normandie et French Riviera, lus par le lecteur officiel YouTube.
   id : la fin du lien YouTube. debut / fin : en secondes (fin: 0 = jusqu'au bout).
   zoom : agrandit l'image pour masquer des bandes noires. */
window.VIDEOS = {
  normandie: { id: 'xdqJ9pl-0Bs', debut: 181, fin: 0, zoom: 1, titre: '24 heures à Deauville', auteur: 'Ville de Deauville' },
  riviera: { id: '4WfvJjqJZVI', debut: 0, fin: 0, zoom: 1.36, titre: 'Cannes en une minute', auteur: 'Expedia' }
};

/* Patrice en concours : joue en même temps, dans la bande de droite. */
window.PATRICE = { film: 'patrice-concours.mp4', photo: 'patrice-concours.webp', nom: 'Patrice Delaveau', epreuve: 'Jeux équestres mondiaux,', lieu: 'Caen 2014' };

(() => {
  const DELAI = 10000;
  let player = null, timers = [], api = null, session = 0;

  const loadApi = () => api ||= new Promise((resolve, reject) => {
    window.onYouTubeIframeAPIReady = () => resolve(window.YT);
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = () => { api = null; s.remove(); reject(new Error('YouTube inaccessible')); };
    document.head.append(s);
  });

  const patrice = (extra = '') => {
    const p = window.PATRICE;
    return `<figure class="duo"><div><video src="media/${p.film}" poster="media/${p.photo}" muted loop playsinline preload="metadata" aria-label="${p.nom} en concours"></video><figcaption><div><strong>${p.nom}</strong><span><b>${p.epreuve} </b>${p.lieu}</span></div>${extra}</figcaption></div></figure>`;
  };

  window.videoHero = key => {
    const v = window.VIDEOS[key];
    return `${patrice()}<div class="hero-film"><button type="button" data-film="${key}" hidden></button><a href="https://www.youtube.com/watch?v=${v.id}${v.debut ? `&t=${v.debut}s` : ''}" target="_blank" rel="noopener noreferrer">Vidéo : ${v.auteur}</a></div>`;
  };

  /* Accueil : Patrice seul, sans film YouTube. */
  window.videoAccueil = () => patrice('<button type="button" data-film="" hidden></button>');

  /* À appeler après chaque changement de page. La photo reste dessous tant que le film ne joue pas. */
  window.startHeroVideo = () => {
    const mine = ++session;
    timers.forEach(t => { clearTimeout(t); clearInterval(t); });
    timers = [];
    try { player?.destroy(); } catch {}
    player = null;

    const button = document.querySelector('[data-film]');
    if (!button) return;
    const v = window.VIDEOS[button.dataset.film];
    const link = button.nextElementSibling;
    const duo = document.querySelector('.duo video');
    duo.muted = true;
    let paused = false, broken = !v;
    const media = document.querySelector('.hero-media');
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
    const current = () => mine === session;
    const label = () => { button.textContent = paused ? (v ? 'Lire les vidéos' : 'Lire la vidéo') : 'Pause'; button.hidden = false; };
    const playDuo = () => duo.play().catch(() => { if (current() && !media?.classList.contains('film-on')) { paused = true; label(); } });
    const failed = () => {
      if (!current()) return;
      timers.forEach(t => { clearTimeout(t); clearInterval(t); });
      media.classList.remove('film-on');
      media.querySelector('.film')?.remove();
      player = null;
      broken = true;
      link.textContent = 'Voir la vidéo sur YouTube';
    };

    const launch = async () => {
      let YT;
      const late = new Promise((_, no) => timers.push(setTimeout(() => no(new Error('délai dépassé')), DELAI)));
      try { YT = await Promise.race([loadApi(), late]); } catch { failed(); return; }
      if (!current()) return;
      const box = document.createElement('div');
      box.className = 'film';
      box.style.setProperty('--zoom', v.zoom);
      box.append(document.createElement('div'));
      media.append(box);
      player = new YT.Player(box.firstChild, {
        host: 'https://www.youtube-nocookie.com',
        videoId: v.id,
        playerVars: { autoplay: 1, mute: 1, controls: 0, disablekb: 1, fs: 0, rel: 0, playsinline: 1, iv_load_policy: 3, start: v.debut },
        events: {
          onReady: e => {
            if (!current()) return;
            const frame = e.target.getIframe();
            frame.tabIndex = -1;
            frame.title = v.titre;
            e.target.mute();
            e.target.playVideo();
            timers.push(setInterval(() => {
              const end = v.fin || e.target.getDuration() - .6;
              if (end > v.debut && e.target.getCurrentTime() >= end) e.target.seekTo(v.debut, true);
            }, 200));
          },
          onStateChange: e => {
            if (!current()) return;
            if (e.data === YT.PlayerState.PLAYING) { media.classList.add('film-on'); if (paused) e.target.pauseVideo(); }
            if (e.data === YT.PlayerState.ENDED) { e.target.seekTo(v.debut, true); e.target.playVideo(); }
          },
          onError: failed
        }
      });
    };

    button.onclick = () => {
      paused = !paused;
      label();
      if (paused) { duo.pause(); player?.pauseVideo?.(); return; }
      playDuo();
      if (player) player.playVideo?.(); else if (!broken) launch();
    };
    paused = calm;
    label();
    if (!calm) { playDuo(); if (v) launch(); }
  };
})();
