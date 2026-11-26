import type { ReactNode } from 'react';
import { HERO_MEDIA } from '../data/catalog';

interface HeroSectionProps {
  children: ReactNode;
}

export function HeroSection({ children }: HeroSectionProps) {
  return (
    <section className="hero" id="inicio">
      <figure className="hero__foto">
        <img
          src={HERO_MEDIA.src}
          srcSet={`${HERO_MEDIA.src800} 800w, ${HERO_MEDIA.src} 1600w`}
          sizes="100vw"
          width={HERO_MEDIA.width}
          height={HERO_MEDIA.height}
          loading="eager"
          fetchPriority="high"
          alt={HERO_MEDIA.alt}
        />
      </figure>

      <div className="hero__conteudo">
        <div className="hero__texto">
          <p className="sobrelinha surge">Santa Eugênia II · Lagoa da Prata, MG</p>
          {children}
        </div>

        <div className="hero__lado surge">
          <p>
            Cactos e suculentas raras e importadas, arranjos artesanais, Mini Jardins na Taça e
            lembrancinhas vivas selecionadas pela Elizangela.
          </p>
          <a className="botao botao--claro" href="#encomenda">
            <span className="btn-rolling__wrap">
              <span className="btn-rolling__text">Pedir pelo WhatsApp</span>
              <span className="btn-rolling__text is-clone" aria-hidden="true">
                Pedir pelo WhatsApp
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
