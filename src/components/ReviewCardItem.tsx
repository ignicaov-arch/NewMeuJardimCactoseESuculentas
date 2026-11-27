import { getAuthorInitial, getAvatarColor, type ReviewTrackItem } from '../domain/googleReviews';

interface ReviewCardItemProps {
  review: ReviewTrackItem;
  colorIndex: number;
  isClone?: boolean;
  compact?: boolean;
}

const STAR_INDICES = [0, 1, 2, 3, 4] as const;

export function ReviewStars({ size = 14 }: { size?: number }) {
  return (
    <span className="review-stars" aria-label="Avaliação 5 de 5 estrelas">
      {STAR_INDICES.map((starIdx) => (
        <svg
          key={starIdx}
          className="review-star-icon"
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2.4l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.3l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.4z" />
        </svg>
      ))}
    </span>
  );
}

export default function ReviewCardItem({
  review,
  colorIndex,
  isClone = false,
  compact = false
}: ReviewCardItemProps) {
  const initial = getAuthorInitial(review.authorName);
  const bg = getAvatarColor(colorIndex);
  const badgeLabel = review.guideBadge ? `${review.guideBadge} · ${review.relativeTime}` : review.relativeTime;
  const ariaLabel = `Ler depoimento completo de ${review.authorName}`;

  return (
    <button
      type="button"
      className={compact ? 'review-card review-card--compact' : 'review-card'}
      data-clone={isClone ? 'true' : undefined}
      aria-hidden={isClone ? 'true' : undefined}
      tabIndex={isClone ? -1 : 0}
      aria-label={isClone ? undefined : ariaLabel}
      data-author={review.authorName}
      data-badge={badgeLabel}
      data-time={review.relativeTime}
      data-text={review.text}
      data-initial={initial}
      data-color={bg}
    >
      <div className="review-card-top">
        <span className="review-avatar" style={{ backgroundColor: bg }} aria-hidden="true">
          {review.authorPhoto ? (
            <img
              src={review.authorPhoto}
              alt=""
              width={40}
              height={40}
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          ) : (
            initial
          )}
        </span>
        <div className="review-author-meta">
          <strong className="review-author-name">{review.authorName}</strong>
          <span className="review-author-sub">{badgeLabel}</span>
        </div>
        <span className="review-g-mark" aria-hidden="true">G</span>
      </div>

      <div className="review-rating-row">
        <ReviewStars size={compact ? 13 : 14} />
        <span className="review-verified-tag">Google Maps</span>
      </div>

      <p className="review-card-text">“{review.text}”</p>
      <span className="review-read-more">Ler relato completo</span>
    </button>
  );
}
