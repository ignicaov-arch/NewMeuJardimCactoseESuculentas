import { describe, expect, it } from 'vitest';
import {
  computeElasticScrollMetrics,
  createLenisOptions,
  lenisExponentialEasing,
  shouldPreventLenisScroll
} from '../src/domain/lenisPhysics';

describe('lenis 144Hz elastic scroll physics', () => {
  it('garante respectReducedMotion false e cauda elastica mesmo no Windows MinAnimate=0', () => {
    const normal = createLenisOptions(false);
    const reduced = createLenisOptions(true);

    expect(normal.respectReducedMotion).toBe(false);
    expect(normal.lerp).toBe(0.06);
    expect(normal.syncTouch).toBe(true);
    expect(normal.syncTouchLerp).toBe(0.075);
    expect(normal.autoRaf).toBe(false);
    expect(normal.smoothWheel).toBe(true);

    expect(reduced.respectReducedMotion).toBe(false);
    expect(reduced.smoothWheel).toBe(false);
  });

  it('isola selects, textareas e elementos data-lenis-prevent', () => {
    expect(shouldPreventLenisScroll('select', false, false)).toBe(true);
    expect(shouldPreventLenisScroll('textarea', false, false)).toBe(true);
    expect(shouldPreventLenisScroll('div', true, false)).toBe(true);
    expect(shouldPreventLenisScroll('div', false, true)).toBe(true);
    expect(shouldPreventLenisScroll('section', false, false)).toBe(false);
    expect(shouldPreventLenisScroll('', false, false)).toBe(false);
  });

  it('limita metricas elasticas e calcula easing exponencial entre 0 e 1', () => {
    expect(lenisExponentialEasing(0)).toBeCloseTo(0, 2);
    expect(lenisExponentialEasing(0.5)).toBeGreaterThan(0.9);
    expect(lenisExponentialEasing(1)).toBe(1);

    expect(computeElasticScrollMetrics(Number.NaN)).toEqual({ shiftPx: 0, scaleY: 1 });
    const fast = computeElasticScrollMetrics(100);
    expect(fast.shiftPx).toBe(-9.9);
    expect(fast.scaleY).toBeLessThanOrEqual(1.025);
  });
});
