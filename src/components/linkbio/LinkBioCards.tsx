import { LINKBIO_CARDS } from '../../data/linkbioData';
import { sanitizeUrl } from '../../domain/whatsapp';
import LinkBioIcon from './LinkBioIcons';

export function LinkBioCards() {
  return (
    <section aria-label="Atalhos principais">
      <div className="linkbio-cards">
        {LINKBIO_CARDS.map((card) => {
          const safeHref = sanitizeUrl(card.href);
          const textColor = card.highlight ? '#F7F8F4' : '#0B3D28';

          return (
            <a
              key={card.id}
              href={safeHref}
              target={card.external ? '_blank' : undefined}
              rel={card.external ? 'noopener noreferrer' : undefined}
              className={`linkbio-card revela text-current${card.highlight ? ' linkbio-card--highlight' : ''}`}
              style={{ color: textColor, textDecoration: 'none' }}
            >
              <span className="linkbio-card__icon" aria-hidden="true">
                <LinkBioIcon kind={card.icon} />
              </span>

              <span className="linkbio-card__body">
                <span className="linkbio-card__head">
                  <span className="linkbio-card__title">{card.title}</span>
                  {card.badge ? <span className="linkbio-card__badge">{card.badge}</span> : null}
                </span>
                <span className="linkbio-card__sub">{card.subtitle}</span>
              </span>

              <span className="linkbio-card__arrow" aria-hidden="true">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" vectorEffect="non-scaling-stroke" />
                </svg>
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}

export default LinkBioCards;
