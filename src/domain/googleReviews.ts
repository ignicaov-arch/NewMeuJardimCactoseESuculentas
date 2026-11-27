export interface ReviewTrackItem {
  readonly reviewId?: string;
  readonly id?: string;
  readonly authorName: string;
  readonly authorPhoto?: string;
  readonly guideBadge?: string;
  readonly rating: number;
  readonly text: string;
  readonly relativeTime: string;
  readonly publishTime?: string;
}

export interface TrackEntry<T extends ReviewTrackItem> {
  readonly item: T;
  readonly key: string;
  readonly isClone: boolean;
}

export const AVATAR_PALETTE = [
  '#0B3D28',
  '#115337',
  '#1E3A8A',
  '#742751',
  '#7C2D12',
  '#312E81'
] as const;

/** Filtra apenas avaliacoes 5 estrelas reais com texto nao vazio, ate displayLimit. */
export function filterVerifiedFiveStarReviews<T extends ReviewTrackItem>(
  reviews: readonly T[],
  maxReviews = 20
): T[] {
  const safeLimit = Math.max(1, Math.min(50, Math.floor(Number(maxReviews) || 20)));
  return reviews
    .filter((rev) => Number(rev?.rating) === 5 && Boolean(rev?.text?.trim()))
    .slice(0, safeLimit);
}

/** Divide a lista de avaliacoes em 2 fileiras equilibradas para o scroll cruzado do site. */
export function splitDualMarqueeRows<T extends ReviewTrackItem>(
  reviews: readonly T[]
): { row1: T[]; row2: T[] } {
  const splitAt = Math.ceil(reviews.length / 2);
  return {
    row1: reviews.slice(0, splitAt),
    row2: reviews.slice(splitAt)
  };
}

/** Constroi faixa dupla simetrica (metade principal >= minHalfCount + clone identico) para loop CSS -50% sem salto. */
export function buildSeamlessTrackItems<T extends ReviewTrackItem>(
  items: readonly T[],
  minHalfCount = 8
): TrackEntry<T>[] {
  if (items.length === 0) return [];
  const safeMin = Math.max(1, Math.floor(minHalfCount));
  const repeats = Math.max(1, Math.ceil(safeMin / items.length));
  const primaryHalf: T[] = [];
  for (let rep = 0; rep < repeats; rep++) {
    for (const item of items) primaryHalf.push(item);
  }
  const makeEntry = (item: T, idx: number, isClone: boolean): TrackEntry<T> => {
    const baseId = item.reviewId || item.id || item.authorName;
    return { item, key: `${isClone ? 'clone' : 'orig'}-${idx}-${baseId}`, isClone };
  };
  return [
    ...primaryHalf.map((item, idx) => makeEntry(item, idx, false)),
    ...primaryHalf.map((item, idx) => makeEntry(item, idx, true))
  ];
}

/** Extrai inicial segura para fallback de avatar circular. */
export function getAuthorInitial(authorName: string): string {
  const cleaned = String(authorName || 'A').trim();
  return cleaned.charAt(0).toUpperCase() || 'A';
}

/** Seleciona cor de alto contraste WCAG AA/AAA da paleta do viveiro para avatares sem foto. */
export function getAvatarColor(index: number): string {
  const normalized = Math.abs(Math.trunc(index)) % AVATAR_PALETTE.length;
  return AVATAR_PALETTE[normalized];
}
