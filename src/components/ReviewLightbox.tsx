import { BRAND } from '../data/brand';
import { ReviewStars } from './ReviewCardItem';

export default function ReviewLightbox() {
  return (
    <div
      id="reviewLightbox"
      className="review-lightbox"
      hidden
      role="dialog"
      aria-modal="true"
      aria-labelledby="reviewLightboxAuthor"
    >
      <div className="review-lightbox-backdrop" data-lightbox-close="true" />
      <article className="review-lightbox-panel">
        <button
          id="reviewLightboxClose"
          type="button"
          className="review-lightbox-close"
          aria-label="Fechar depoimento"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <header className="review-lightbox-head">
          <span id="reviewLightboxAvatar" className="review-avatar review-avatar--lg" aria-hidden="true">
            M
          </span>
          <div className="review-author-meta">
            <h3 id="reviewLightboxAuthor" className="review-lightbox-author">
              Cliente Meu Jardim
            </h3>
            <p id="reviewLightboxMeta" className="review-lightbox-meta">
              Avaliação verificada no Google Maps
            </p>
          </div>
        </header>

        <div className="review-lightbox-stars">
          <ReviewStars size={16} />
          <span className="review-verified-tag">5 estrelas verificadas</span>
        </div>

        <blockquote id="reviewLightboxBody" className="review-lightbox-body" />

        <footer className="review-lightbox-foot">
          <a
            href={BRAND.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="review-lightbox-link"
          >
            Ver perfil completo no Google Maps
          </a>
        </footer>
      </article>
    </div>
  );
}
