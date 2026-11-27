import {
  getAuthorInitial,
  getAvatarColor,
  type ReviewTrackItem
} from '../domain/googleReviews';

function buildStarSvg(): SVGSVGElement {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('class', 'review-star-icon');
  svg.setAttribute('width', '14');
  svg.setAttribute('height', '14');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'currentColor');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute(
    'd',
    'M12 2.4l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.3l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.4z'
  );
  svg.appendChild(path);
  return svg;
}

/** Cria o elemento HTML de card de avaliacao sem usar innerHTML para evitar XSS. */
export function createCardElement(
  review: ReviewTrackItem,
  colorIndex: number,
  isClone: boolean,
  compact: boolean
): HTMLButtonElement {
  const initial = getAuthorInitial(review.authorName);
  const bg = getAvatarColor(colorIndex);
  const badgeLabel = review.guideBadge
    ? `${review.guideBadge} · ${review.relativeTime}`
    : review.relativeTime;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = compact ? 'review-card review-card--compact' : 'review-card';
  if (isClone) {
    btn.dataset.clone = 'true';
    btn.setAttribute('aria-hidden', 'true');
    btn.tabIndex = -1;
  } else {
    btn.setAttribute('aria-label', `Ler depoimento completo de ${review.authorName}`);
  }
  btn.dataset.author = review.authorName;
  btn.dataset.badge = badgeLabel;
  btn.dataset.time = review.relativeTime;
  btn.dataset.text = review.text;
  btn.dataset.initial = initial;
  btn.dataset.color = bg;

  const top = document.createElement('div');
  top.className = 'review-card-top';

  const avatar = document.createElement('span');
  avatar.className = 'review-avatar';
  avatar.style.backgroundColor = bg;
  avatar.setAttribute('aria-hidden', 'true');
  if (review.authorPhoto) {
    const img = document.createElement('img');
    img.src = review.authorPhoto;
    img.alt = '';
    img.width = 40;
    img.height = 40;
    img.loading = 'lazy';
    img.referrerPolicy = 'no-referrer';
    avatar.appendChild(img);
  } else {
    avatar.textContent = initial;
  }

  const meta = document.createElement('div');
  meta.className = 'review-author-meta';
  const name = document.createElement('strong');
  name.className = 'review-author-name';
  name.textContent = review.authorName;
  const sub = document.createElement('span');
  sub.className = 'review-author-sub';
  sub.textContent = badgeLabel;
  meta.append(name, sub);

  const gMark = document.createElement('span');
  gMark.className = 'review-g-mark';
  gMark.setAttribute('aria-hidden', 'true');
  gMark.textContent = 'G';
  top.append(avatar, meta, gMark);

  const ratingRow = document.createElement('div');
  ratingRow.className = 'review-rating-row';
  const stars = document.createElement('span');
  stars.className = 'review-stars';
  stars.setAttribute('aria-label', 'Avaliação 5 de 5 estrelas');
  for (let s = 0; s < 5; s += 1) stars.appendChild(buildStarSvg());
  const tag = document.createElement('span');
  tag.className = 'review-verified-tag';
  tag.textContent = 'Google Maps';
  ratingRow.append(stars, tag);

  const quote = document.createElement('p');
  quote.className = 'review-card-text';
  quote.textContent = `“${review.text}”`;

  const more = document.createElement('span');
  more.className = 'review-read-more';
  more.textContent = 'Ler relato completo';

  btn.append(top, ratingRow, quote, more);
  return btn;
}
