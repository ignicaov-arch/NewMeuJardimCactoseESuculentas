import { OBRAS_ACERVO } from '../data/catalog';

export function PortfolioGallery() {
  return (
    <section className="secao" id="acervo">
      <div className="wrap">
        <div className="cabeca cabeca--lado">
          <div>
            <p className="sobrelinha">Acervo botânico</p>
            <h2 className="titulo-l">
              Formas vivas <em>de perto</em>
            </h2>
          </div>
          <p className="cabeca__texto">
            Suculentas raras e importadas, cactos de coleção, arranjos na taça e lembrancinhas
            preparadas com cuidado artesanal na R. José de Castro Teixeira, 194.
          </p>
        </div>

        <div className="portfolio">
          {OBRAS_ACERVO.map((obra) => (
            <figure key={obra.id} className={`obra ${obra.cls} revela`}>
              <img
                src={obra.src800}
                srcSet={`${obra.src800} 800w, ${obra.src} 1600w`}
                sizes={obra.sizes}
                width={obra.width}
                height={obra.height}
                loading="lazy"
                decoding="async"
                alt={obra.alt}
              />
              <figcaption>{obra.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PortfolioGallery;
