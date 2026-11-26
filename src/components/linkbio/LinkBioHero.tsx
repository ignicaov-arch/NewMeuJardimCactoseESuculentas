import type { ReactNode } from 'react';
import { BRAND } from '../../data/brand';
import { LINKBIO_PROOFS } from '../../data/linkbioData';

interface LinkBioHeroProps {
  children: ReactNode;
}

export function LinkBioHero({ children }: LinkBioHeroProps) {
  return (
    <section className="linkbio-hero" aria-label="Apresentação oficial">
      <div className="linkbio-emblem">
        <img
          src="/img/logo-meujardim.webp"
          width="112"
          height="112"
          loading="eager"
          fetchPriority="high"
          alt="Selo botânico Meu Jardim Cactos e Suculentas"
          className="linkbio-emblem__img"
        />
      </div>

      <div className="linkbio-status" aria-live="polite">
        <span id="linkbio-status-dot" className="linkbio-status__dot" aria-hidden="true" />
        <span id="linkbio-status-label">Seg a Sex 09h às 18h30 · Sáb 09h às 18h</span>
      </div>

      {children}

      <p className="linkbio-hero__bio">
        {BRAND.tagline} Atendimento pessoal da {BRAND.founder} com novidades toda semana e vendas
        online pelo WhatsApp.
      </p>

      <ul className="linkbio-proofs">
        {LINKBIO_PROOFS.map((proof) => (
          <li key={proof} className="linkbio-proofs__item">
            {proof}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default LinkBioHero;
