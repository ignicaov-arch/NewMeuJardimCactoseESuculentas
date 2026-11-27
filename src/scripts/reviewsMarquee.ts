import {
  buildSeamlessTrackItems,
  filterVerifiedFiveStarReviews,
  splitDualMarqueeRows,
  type ReviewTrackItem
} from '../domain/googleReviews';
import { createCardElement } from './reviewCardDom';

interface ApiReviewsPayload {
  verified?: boolean;
  rating?: number;
  userRatingCount?: number;
  reviews?: ReviewTrackItem[];
}

function hydrateSection(section: HTMLElement, payload: ApiReviewsPayload): void {
  const verifiedList = filterVerifiedFiveStarReviews(payload.reviews || [], 20);
  if (verifiedList.length === 0) return;

  const isSingle = section.dataset.reviewsLayout === 'single';
  const rows = section.querySelectorAll<HTMLElement>('[data-reviews-row]');

  if (isSingle && rows[0]) {
    const track = rows[0].querySelector('.marquee-track');
    if (track) {
      const entries = buildSeamlessTrackItems(verifiedList, 10);
      track.replaceChildren(
        ...entries.map((e, i) => createCardElement(e.item, i, e.isClone, true))
      );
    }
  } else if (!isSingle && rows.length >= 2) {
    const { row1, row2 } = splitDualMarqueeRows(verifiedList);
    const t1 = rows[0].querySelector('.marquee-track');
    const t2 = rows[1].querySelector('.marquee-track');
    if (t1) {
      const e1 = buildSeamlessTrackItems(row1, 8);
      t1.replaceChildren(...e1.map((e, i) => createCardElement(e.item, i, e.isClone, false)));
    }
    if (t2) {
      const e2 = buildSeamlessTrackItems(row2, 8);
      t2.replaceChildren(...e2.map((e, i) => createCardElement(e.item, i + 2, e.isClone, false)));
    }
  }

  const ratingEl = section.querySelector('[data-reviews-rating]');
  const countEl = section.querySelector('[data-reviews-count]');
  if (ratingEl && typeof payload.rating === 'number') ratingEl.textContent = payload.rating.toFixed(1);
  if (countEl && typeof payload.userRatingCount === 'number') countEl.textContent = String(payload.userRatingCount);
}

function wireLightbox(): void {
  const box = document.getElementById('reviewLightbox');
  if (!box) return;
  const avatar = document.getElementById('reviewLightboxAvatar');
  const author = document.getElementById('reviewLightboxAuthor');
  const meta = document.getElementById('reviewLightboxMeta');
  const body = document.getElementById('reviewLightboxBody');
  const closeBtn = document.getElementById('reviewLightboxClose');
  let lastTrigger: HTMLElement | null = null;

  const closeModal = (): void => {
    box.hidden = true;
    document.body.style.overflow = '';
    lastTrigger?.focus();
    lastTrigger = null;
  };

  const openModal = (card: HTMLElement): void => {
    lastTrigger = card;
    if (avatar) {
      avatar.textContent = card.dataset.initial || 'M';
      avatar.style.backgroundColor = card.dataset.color || '#0B3D28';
    }
    if (author) author.textContent = card.dataset.author || 'Cliente Meu Jardim';
    if (meta) meta.textContent = card.dataset.badge || 'Avaliação no Google Maps';
    if (body) body.textContent = `“${card.dataset.text || ''}”`;
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  };

  document.addEventListener('click', (ev) => {
    const target = ev.target as HTMLElement | null;
    if (!target) return;
    const card = target.closest<HTMLElement>('.review-card');
    if (card) {
      openModal(card);
      return;
    }
    if (target.closest('#reviewLightboxClose') || target.dataset.lightboxClose === 'true') {
      closeModal();
    }
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && !box.hidden) closeModal();
  });
}

async function fetchVerifiedPayload(): Promise<ApiReviewsPayload | null> {
  const endpoints = ['/api/google-reviews', '/data/google-reviews.json'];
  for (const url of endpoints) {
    try {
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (!res.ok) continue;
      const data = (await res.json()) as ApiReviewsPayload;
      if (data.verified === true && Array.isArray(data.reviews) && data.reviews.length > 0) {
        return data;
      }
    } catch {
      // Fallback para o proximo endpoint
    }
  }
  return null;
}

/** Hidrata os carrosseis 5 estrelas do Google e ativa a leitura em modal. */
export function setupGoogleReviewsMarquee(): void {
  const sections = document.querySelectorAll<HTMLElement>('[data-google-reviews]');
  if (sections.length === 0) return;
  wireLightbox();
  void fetchVerifiedPayload().then((payload) => {
    if (!payload) return;
    sections.forEach((section) => hydrateSection(section, payload));
  });
}
