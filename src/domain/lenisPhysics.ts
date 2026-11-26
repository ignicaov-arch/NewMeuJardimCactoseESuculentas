export interface LenisConfigShape {
  readonly respectReducedMotion: false;
  readonly lerp: number;
  readonly wheelMultiplier: number;
  readonly overscroll: boolean;
  readonly smoothWheel: boolean;
  readonly syncTouch: true;
  readonly syncTouchLerp: number;
  readonly touchMultiplier: number;
  readonly autoRaf: false;
}

export interface ElasticScrollMetrics {
  readonly shiftPx: number;
  readonly scaleY: number;
}

/** Retorna parâmetros blindados do Lenis v1.3+ para rolagem 144Hz elástica no Windows e mobile. */
export function createLenisOptions(manualReduced: boolean): LenisConfigShape {
  return {
    respectReducedMotion: false,
    lerp: manualReduced ? 0.14 : 0.06,
    wheelMultiplier: 1.1,
    overscroll: true,
    smoothWheel: !manualReduced,
    syncTouch: true,
    syncTouchLerp: 0.075,
    touchMultiplier: 1.5,
    autoRaf: false
  };
}

/** Curva exponencial suave usada em ancoragens internas pelo Lenis. */
export function lenisExponentialEasing(t: number): number {
  const clamped = Math.min(1, Math.max(0, t));
  return clamped === 1 ? 1 : 1 - Math.pow(2, -10 * clamped);
}

/** Impede que o Lenis sequestre rolagem de mapas, selects ou modais com scroll interno. */
export function shouldPreventLenisScroll(
  tagName: string,
  hasPreventAttr: boolean,
  insideScrollableModal: boolean
): boolean {
  const upper = String(tagName || '').toUpperCase();
  if (upper === 'SELECT' || upper === 'TEXTAREA' || upper === 'OPTION') return true;
  return hasPreventAttr || insideScrollableModal;
}

/** Calcula deslocamento elástico sutil proporcional à velocidade da roda do mouse / touch. */
export function computeElasticScrollMetrics(velocity: number): ElasticScrollMetrics {
  if (!Number.isFinite(velocity)) {
    return { shiftPx: 0, scaleY: 1 };
  }
  const clamped = Math.max(-45, Math.min(45, velocity));
  const shiftPx = Number((-clamped * 0.22).toFixed(2));
  const scaleY = Number((1 + Math.min(0.025, Math.abs(clamped) * 0.0005)).toFixed(4));
  return { shiftPx, scaleY };
}
