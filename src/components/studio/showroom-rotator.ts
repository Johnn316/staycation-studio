/**
 * Slow rotation for the homepage showroom hero.
 * Markup: [data-rotator] holding [data-slide] items, [data-goto="i"] buttons and one [data-pause] button;
 * the pause button's two labels come from data-label-pause and data-label-play on the root.
 * Fails open: without this script only the first slide shows and the controls stay hidden.
 * Rules (AGENTS.md, Tide House bar): at least 8 s per slide, pause control, stops while hovered or focused,
 * no autoplay under reduced motion, inactive slides are inert.
 */
const INTERVAL = 9000;

export function startRotators(): void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.querySelectorAll<HTMLElement>('[data-rotator]').forEach((root) => {
    const slides = [...root.querySelectorAll<HTMLElement>('[data-slide]')];
    const gotos = [...root.querySelectorAll<HTMLButtonElement>('[data-goto]')];
    const pause = root.querySelector<HTMLButtonElement>('[data-pause]');
    const status = root.querySelector<HTMLElement>('[data-rotator-status]');
    if (slides.length < 2 || !pause) return;

    let current = 0;
    let stopped = reduce.matches; // the visitor's choice, via the pause button or reduced motion
    let held = false; // hover or focus inside
    let timer = 0;

    const show = (index: number, announce: boolean) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const on = i === current;
        slide.classList.toggle('is-current', on);
        slide.inert = !on;
      });
      gotos.forEach((button, i) => button.setAttribute('aria-pressed', String(i === current)));
      root.dataset.current = slides[current].dataset.slide ?? '';
      if (status && announce) status.textContent = `Showing ${slides[current].dataset.label ?? ''}`;
    };

    const syncPause = () => {
      pause.setAttribute('aria-label', (stopped ? root.dataset.labelPlay : root.dataset.labelPause) ?? '');
      pause.dataset.state = stopped ? 'paused' : 'playing';
    };

    const schedule = () => {
      window.clearTimeout(timer);
      root.classList.toggle('is-running', !stopped && !held);
      if (stopped || held) return;
      timer = window.setTimeout(() => {
        show(current + 1, false);
        schedule();
      }, INTERVAL);
    };

    gotos.forEach((button, i) =>
      button.addEventListener('click', () => {
        show(i, true);
        stopped = true; // choosing a sample means "let me look at this one"
        syncPause();
        schedule();
      }),
    );
    pause.addEventListener('click', () => {
      stopped = !stopped;
      syncPause();
      schedule();
    });
    root.addEventListener('pointerenter', () => { held = true; schedule(); });
    root.addEventListener('pointerleave', () => { held = false; schedule(); });
    root.addEventListener('focusin', () => { held = true; schedule(); });
    root.addEventListener('focusout', (event) => {
      if (!root.contains(event.relatedTarget as Node | null)) { held = false; schedule(); }
    });
    reduce.addEventListener('change', () => { if (reduce.matches) { stopped = true; syncPause(); schedule(); } });

    root.classList.add('is-ready');
    show(0, false);
    syncPause();
    schedule();
  });
}
