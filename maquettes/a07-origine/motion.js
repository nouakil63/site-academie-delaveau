/* Shared presentation motion. Content and controls work without this layer. */
window.GPMotion = (() => {
  'use strict';

  const documentRoot = document.documentElement;
  const preference = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  const canAnimate = Boolean(preference)
    && typeof window.IntersectionObserver === 'function'
    && typeof window.requestAnimationFrame === 'function';
  const requestFrame = typeof window.requestAnimationFrame === 'function'
    ? window.requestAnimationFrame.bind(window)
    : callback => window.setTimeout(callback, 16);

  let root = null;
  let header = null;
  let reveals = [];
  let parallax = [];
  let observer = null;
  let resizeObserver = null;
  let framePending = false;
  let mounted = false;

  const isReduced = () => !canAnimate || preference.matches;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function containsFocus(element) {
    return element.contains(document.activeElement);
  }

  function update() {
    if (!root || !root.isConnected) return;

    const height = Math.max(1, window.innerHeight || documentRoot.clientHeight);
    const scrollY = Math.max(0, window.scrollY || documentRoot.scrollTop || 0);
    const distance = Math.max(0, documentRoot.scrollHeight - height);
    const progress = distance ? clamp(scrollY / distance, 0, 1) : 0;
    documentRoot.style.setProperty('--page-progress', String(progress));
    header?.classList.toggle('is-scrolled', scrollY > 35);

    const reduced = isReduced();
    // Measure stable image frames rather than the translated image itself.
    const values = parallax.map(item => {
      if (reduced) return { item, value: '0px' };
      const bounds = item.frame.getBoundingClientRect();
      const center = bounds.top + bounds.height / 2;
      const span = Math.max(1, height / 2 + bounds.height / 2);
      const offset = clamp((height / 2 - center) / span, -1, 1) * 50;
      return { item, value: `${offset.toFixed(2)}px` };
    });
    values.forEach(({ item, value }) => {
      if (value !== item.last) {
        item.node.style.setProperty('--parallax-y', value);
        item.last = value;
      }
    });
  }

  function schedule() {
    if (!mounted || framePending) return;
    framePending = true;
    requestFrame(() => {
      framePending = false;
      update();
    });
  }

  function configureReveals() {
    observer?.disconnect();
    observer = null;
    const reduced = isReduced();
    documentRoot.classList.toggle('gp-reduced-motion', reduced);

    if (reduced) {
      reveals.forEach(element => element.classList.add('visible'));
      parallax.forEach(item => {
        item.node.style.setProperty('--parallax-y', '0px');
        item.last = '0px';
      });
      schedule();
      return;
    }

    const height = window.innerHeight || documentRoot.clientHeight;
    reveals.forEach(element => {
      const bounds = element.getBoundingClientRect();
      element.classList.toggle(
        'visible',
        containsFocus(element) || (bounds.bottom > 0 && bounds.top < height * 0.94)
      );
    });

    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        entry.target.classList.toggle(
          'visible',
          entry.isIntersecting || containsFocus(entry.target)
        );
      });
    }, { threshold: 0, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(element => observer.observe(element));
    schedule();
  }

  function revealFocused(event) {
    if (!root || !root.contains(event.target)) return;
    let element = event.target instanceof Element
      ? event.target.closest('.reveal')
      : null;
    while (element && root.contains(element)) {
      element.classList.add('visible');
      element = element.parentElement?.closest('.reveal');
    }
  }

  function mount(nextRoot) {
    observer?.disconnect();
    resizeObserver?.disconnect();
    root = nextRoot instanceof Element ? nextRoot : document.getElementById('app');
    if (!root) return;

    header = root.querySelector('.site-header');
    reveals = Array.from(root.querySelectorAll('.reveal'));
    parallax = Array.from(root.querySelectorAll('[data-parallax]')).map(node => ({
      node,
      frame: node.closest('[data-parallax-frame]') || node.parentElement || node,
      last: null
    }));
    mounted = true;
    configureReveals();

    if (typeof window.ResizeObserver === 'function') {
      resizeObserver = new ResizeObserver(schedule);
      resizeObserver.observe(root);
    }
    // A route change gets its header and progress state without waiting for scroll.
    update();
  }

  // These listeners belong to the module, not to an individual route.
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  document.addEventListener('focusin', revealFocused);
  document.addEventListener('load', event => {
    if (root?.contains(event.target)) schedule();
  }, true);
  if (preference?.addEventListener) {
    preference.addEventListener('change', configureReveals);
  } else if (preference?.addListener) {
    preference.addListener(configureReveals);
  }

  return Object.freeze({ mount });
})();
