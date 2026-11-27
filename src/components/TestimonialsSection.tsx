import { BRAND } from '../data/brand';
import { GOOGLE_REVIEWS } from '../data/socialProof';
import {
  buildSeamlessTrackItems,
  filterVerifiedFiveStarReviews,
  splitDualMarqueeRows
} from '../domain/googleReviews';
import ReviewCardItem, { ReviewStars } from './ReviewCardItem';
import ReviewLightbox from './ReviewLightbox';

export default function TestimonialsSection() {
  const verifiedFiveStar = filterVerifiedFiveStarReviews(GOOGLE_REVIEWS, 20);
  const { row1, row2 } = splitDualMarqueeRows(verifiedFiveStar);
  const trackRow1 = buildSeamlessTrackItems(row1, 8);
  const trackRow2 = buildSeamlessTrackItems(row2, 8);

  return (
    <section
      className="secao secao--papel reviews-section"
      id="avaliacoes"
      aria-labelledby="avaliacoes-titulo"
      data-google-reviews=""
      data-reviews-layout="dual"
    >
      <div className="conteiner">
        <div className="reviews-header">
          <div>
            <span className="etiqueta">Depoimentos no Google Maps</span>
            <h2 id="avaliacoes-titulo" className="titulo-secao">
              Quem visita o Meu Jardim <em>volta e indica</em>
            </h2>
          </div>

          <a
            href={BRAND.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="reviews-score-pill"
          >
            <ReviewStars size={14} />
            <span>
              <strong data-reviews-rating="">{BRAND.rating.value}</strong> / 5 no Google (<span data-reviews-count="">{BRAND.rating.count}</span> avaliações)
            </span>
          </a>
        </div>
      </div>

      <div className="marquee-wrapper" role="region" aria-label="Carrossel infinito de avaliações 5 estrelas do Google">
        <div className="marquee-row marquee-ltr" data-reviews-row="1">
          <div className="marquee-track">
            {trackRow1.map((entry, idx) => (
              <ReviewCardItem
                key={`site-r1-${entry.key}`}
                review={entry.item}
                colorIndex={idx}
                isClone={entry.isClone}
              />
            ))}
          </div>
        </div>

        <div className="marquee-row marquee-rtl" data-reviews-row="2">
          <div className="marquee-track">
            {trackRow2.map((entry, idx) => (
              <ReviewCardItem
                key={`site-r2-${entry.key}`}
                review={entry.item}
                colorIndex={idx + 2}
                isClone={entry.isClone}
              />
            ))}
          </div>
        </div>
      </div>

      <ReviewLightbox />
    </section>
  );
}
