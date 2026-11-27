import { BRAND } from '../../data/brand';
import { GOOGLE_REVIEWS } from '../../data/socialProof';
import { buildSeamlessTrackItems, filterVerifiedFiveStarReviews } from '../../domain/googleReviews';
import ReviewCardItem, { ReviewStars } from '../ReviewCardItem';

export default function LinkBioReviews() {
  const verifiedFiveStar = filterVerifiedFiveStarReviews(GOOGLE_REVIEWS, 20);
  const trackRow = buildSeamlessTrackItems(verifiedFiveStar, 10);

  return (
    <section
      className="linkbio-panel linkbio-reviews"
      id="avaliacoes-linkbio"
      aria-labelledby="avaliacoes-linkbio-titulo"
      data-google-reviews=""
      data-reviews-layout="single"
    >
      <div className="linkbio-reviews-head">
        <div>
          <span className="etiqueta">Google Maps · 5 Estrelas</span>
          <h2 id="avaliacoes-linkbio-titulo" className="linkbio-reviews-title">
            O que os clientes falam da estufa
          </h2>
        </div>

        <a
          href={BRAND.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="linkbio-reviews-badge"
        >
          <ReviewStars size={13} />
          <span>
            <strong data-reviews-rating="">{BRAND.rating.value}</strong> (<span data-reviews-count="">{BRAND.rating.count}</span>)
          </span>
        </a>
      </div>

      <div className="marquee-wrapper marquee-wrapper--compact" role="region" aria-label="Faixa contínua de depoimentos no Google">
        <div className="marquee-row marquee-rtl" data-reviews-row="1">
          <div className="marquee-track">
            {trackRow.map((entry, idx) => (
              <ReviewCardItem
                key={`lb-r1-${entry.key}`}
                review={entry.item}
                colorIndex={idx}
                isClone={entry.isClone}
                compact
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
