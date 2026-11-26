import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import {
  computeElasticScrollMetrics,
  createLenisOptions,
  lenisExponentialEasing,
  shouldPreventLenisScroll
} from '../domain/lenisPhysics';
import { readManualReducedMotion, setupScrollReveals } from './ambientEffects';

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

gsap.registerPlugin(ScrollTrigger);
document.documentElement.classList.add('js');

const manualReduced = readManualReducedMotion();
if (manualReduced) {
  document.documentElement.dataset.motion = 'reduced';
}

function setupLenis144Hz(): void {
  const baseOptions = createLenisOptions(manualReduced);
  const lenis = new Lenis({
    ...baseOptions,
    respectReducedMotion: false,
    lerp: 0.06,
    wheelMultiplier: 1.1,
    overscroll: true,
    syncTouch: true,
    syncTouchLerp: 0.075,
    smoothWheel: baseOptions.smoothWheel,
    autoRaf: false,
    prevent: (node: HTMLElement) =>
      shouldPreventLenisScroll(
        node.tagName,
        node.hasAttribute('data-lenis-prevent') || Boolean(node.closest('[data-lenis-prevent]')),
        Boolean(node.closest('#map, dialog, .scrollable-modal'))
      )
  });

  window.__lenis = lenis;
  document.documentElement.dataset.lenisReady = 'true';

  const elasticTarget = document.querySelector<HTMLElement>('.hero__texto, .linkbio-emblem');
  const setElasticY = elasticTarget
    ? gsap.quickTo(elasticTarget, 'y', { duration: 0.36, ease: 'power3.out' })
    : null;
  const setElasticScale = elasticTarget
    ? gsap.quickTo(elasticTarget, 'scaleY', { duration: 0.36, ease: 'power3.out' })
    : null;

  lenis.on('scroll', (instance: Lenis) => {
    ScrollTrigger.update();
    if (!manualReduced && setElasticY && setElasticScale) {
      const metrics = computeElasticScrollMetrics(instance.velocity);
      setElasticY(metrics.shiftPx);
      setElasticScale(metrics.scaleY);
    }
  });

  const onLenisTick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(onLenisTick);
  gsap.ticker.lagSmoothing(0);

  if (!manualReduced) {
    document
      .querySelectorAll<HTMLElement>('.hero__foto img, .sobre__foto img, .data__foto img')
      .forEach((el) => {
        gsap.to(el, {
          yPercent: el.closest('.hero__foto') ? -10 : -5,
          ease: 'none',
          scrollTrigger: {
            trigger: el.closest('section') ?? el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.55
          }
        });
      });
  }

  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, { offset: -86, duration: 1.2, easing: lenisExponentialEasing });
    });
  });

  if (window.location.hash) {
    const initialTarget = document.querySelector<HTMLElement>(window.location.hash);
    if (initialTarget) {
      requestAnimationFrame(() =>
        lenis.scrollTo(initialTarget, { offset: -86, duration: 1.2, easing: lenisExponentialEasing })
      );
    }
  }

  let resizeTimer = 0;
  const refreshAll = () => {
    lenis.resize();
    ScrollTrigger.refresh();
  };
  const ro = new ResizeObserver(() => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(refreshAll, 150);
  });
  ro.observe(document.body);
  window.addEventListener('load', refreshAll, { once: true });
  document.fonts?.ready.then(refreshAll).catch(() => undefined);
}

setupScrollReveals(manualReduced);
setupLenis144Hz();
