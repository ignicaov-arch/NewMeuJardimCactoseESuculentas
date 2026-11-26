import { BRAND } from '../data/brand';
import { GOOGLE_REVIEWS } from '../data/socialProof';
import { sanitizeUrl } from '../domain/whatsapp';

export function TestimonialsSection() {
  const mapsHref = sanitizeUrl(BRAND.googleMapsUrl);

  return (
    <section className="secao" id="avaliacoes">
      <div className="wrap">
        <p className="sobrelinha sobrelinha--centro">
          Avaliação {BRAND.rating.value} de 5 no Google ({BRAND.rating.count} avaliações)
        </p>

        <div className="depoimentos">
          {GOOGLE_REVIEWS.map((review) => (
            <blockquote
              key={review.id}
              className={`depo revela${review.featured ? ' depo--grande' : ''}`}
            >
              <p>{review.quote}</p>
              <footer>
                {review.author} · {review.role}
              </footer>
            </blockquote>
          ))}
        </div>

        <div style={{ marginTop: '38px', textAlign: 'center' }}>
          <a
            className="botao botao--linha text-current"
            href={mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#0B3D28' }}
          >
            Ver 18 avaliações no Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
