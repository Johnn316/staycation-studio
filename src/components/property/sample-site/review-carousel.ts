/**
 * Behaviour for the testimonial carousels on the sample sites (markup and styling stay per site).
 * Progressive enhancement: without this script every review is listed in full.
 *
 * Markup contract, inside a [data-review-carousel] root:
 *   [data-review-viewport]  wraps the slides; its aria-live is managed here
 *   [data-review-slide]     one per review (the first has .is-active)
 *   [data-review-controls]  hidden until the script runs
 *   [data-review-prev] / [data-review-next] / [data-review-dot][data-index]
 *   [data-review-toggle]    pause/play; hidden when autoplay is off
 *   [data-review-counter]   optional visible "1 / 3"
 *
 * Accessibility (WAI-ARIA carousel pattern): autoplay never faster than 8 s, off under reduced
 * motion, paused while hovered, focused, off-screen or in a hidden tab, and stopped for good by the
 * pause control. Arrow keys move between reviews while focus is inside. Inactive slides are inert.
 */

const MIN_INTERVAL = 8000;

export function initReviewCarousels(): void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.querySelectorAll<HTMLElement>('[data-review-carousel]').forEach((root) => {
    const viewport = root.querySelector<HTMLElement>('[data-review-viewport]');
    const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-review-slide]'));
    const controls = root.querySelector<HTMLElement>('[data-review-controls]');
    const prev = root.querySelector<HTMLButtonElement>('[data-review-prev]');
    const next = root.querySelector<HTMLButtonElement>('[data-review-next]');
    const toggle = root.querySelector<HTMLButtonElement>('[data-review-toggle]');
    const counter = root.querySelector<HTMLElement>('[data-review-counter]');
    const dots = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-review-dot]'));
    if (!viewport || slides.length < 2 || !controls || !prev || !next) return;

    const interval = Math.max(MIN_INTERVAL, Number(root.dataset.interval) || MIN_INTERVAL);
    let index = Math.max(0, slides.findIndex((slide) => slide.classList.contains('is-active')));
    let timer: number | undefined;
    let userPaused = false;
    let hovered = false;
    let focused = false;
    let visible = true;

    root.classList.add('is-enhanced');
    controls.hidden = false;

    const show = (requested: number) => {
      index = (requested + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const active = i === index;
        slide.classList.toggle('is-active', active);
        slide.inert = !active;
        slide.setAttribute('aria-hidden', String(!active));
      });
      dots.forEach((dot, i) => dot.setAttribute('aria-current', i === index ? 'true' : 'false'));
      if (counter) counter.textContent = `${index + 1} / ${slides.length}`;
    };

    const autoplayAllowed = () => !reduce.matches;
    const running = () => autoplayAllowed() && !userPaused && !hovered && !focused && visible && !document.hidden;
    const sync = () => {
      window.clearInterval(timer);
      timer = undefined;
      if (running()) timer = window.setInterval(() => show(index + 1), interval);
      // Announce changes only when the visitor drives them, never on every automatic turn.
      viewport.setAttribute('aria-live', running() ? 'off' : 'polite');
      if (toggle) {
        toggle.hidden = !autoplayAllowed();
        toggle.setAttribute('aria-label', userPaused ? 'Play reviews' : 'Pause reviews');
        root.classList.toggle('is-user-paused', userPaused);
      }
    };

    prev.addEventListener('click', () => show(index - 1));
    next.addEventListener('click', () => show(index + 1));
    dots.forEach((dot) => dot.addEventListener('click', () => show(Number(dot.dataset.index ?? 0))));
    toggle?.addEventListener('click', () => {
      userPaused = !userPaused;
      sync();
    });
    root.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      show(index + (event.key === 'ArrowLeft' ? -1 : 1));
    });
    root.addEventListener('pointerenter', () => { hovered = true; sync(); });
    root.addEventListener('pointerleave', () => { hovered = false; sync(); });
    // Focus stops rotation, except on the pause control itself (so Play can restart it).
    root.addEventListener('focusin', (event) => { focused = event.target !== toggle; sync(); });
    root.addEventListener('focusout', (event) => {
      if (!root.contains(event.relatedTarget as Node | null)) { focused = false; sync(); }
    });
    document.addEventListener('visibilitychange', sync);
    reduce.addEventListener('change', sync);
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: 0.25 }).observe(root);

    show(index);
    sync();
  });
}
