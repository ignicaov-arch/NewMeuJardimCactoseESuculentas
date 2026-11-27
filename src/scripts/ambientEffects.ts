const REDUCED_STORAGE_KEY = 'mj_motion_reduced';

/** Lê preferência explícita opcional de movimento reduzido escolhida na UI. */
export function readManualReducedMotion(): boolean {
  try {
    return window.localStorage.getItem(REDUCED_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

/** Anima contadores numéricos de experiência e acervo com desaceleração cúbica a 144Hz. */
export function animateCounter(el: HTMLElement, manualReduced: boolean): void {
  const target = Number(el.dataset.ate || 0);
  if (!Number.isFinite(target) || target <= 0) return;
  if (manualReduced) {
    el.textContent = String(target);
    return;
  }
  const start = performance.now();
  const duration = 1600;
  const tick = (now: number) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = String(Math.round(target * eased));
    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  };
  requestAnimationFrame(tick);
}

/** Observa blocos com classe .revela e dispara entrada suave + contadores. */
export function setupScrollReveals(manualReduced: boolean): void {
  const targets = Array.from(document.querySelectorAll<HTMLElement>('.revela, .sobre__numeros'));
  if (targets.length === 0) return;

  if (manualReduced || !('IntersectionObserver' in window)) {
    targets.forEach((el) => {
      el.classList.add('is-visivel');
      el.querySelectorAll<HTMLElement>('.conta').forEach((counter) => animateCounter(counter, true));
    });
    return;
  }

  const revealElement = (el: HTMLElement): void => {
    if (el.classList.contains('is-visivel')) return;
    el.classList.add('is-visivel');
    el.querySelectorAll<HTMLElement>('.conta').forEach((counter) => animateCounter(counter, false));
    observer.unobserve(el);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        revealElement(entry.target as HTMLElement);
      });
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.08 }
  );

  const revealAboveOrInView = (): void => {
    const limit = window.innerHeight * 0.98;
    targets.forEach((el) => {
      if (el.getBoundingClientRect().top <= limit) revealElement(el);
    });
  };

  window.addEventListener('scroll', revealAboveOrInView, { passive: true });
  targets.forEach((el, index) => {
    if (el.classList.contains('revela')) {
      el.style.transitionDelay = `${(index % 2) * 0.08}s`;
    }
    observer.observe(el);
  });
  revealAboveOrInView();
}
