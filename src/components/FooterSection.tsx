import { BRAND } from '../data/brand';
import { buildWhatsAppUrl, sanitizeUrl } from '../domain/whatsapp';

interface FooterSectionProps {
  isHome?: boolean;
}

export function FooterSection({ isHome = true }: FooterSectionProps) {
  const prefix = isHome ? '' : '/';
  const safeWaHref = sanitizeUrl(buildWhatsAppUrl(BRAND.defaultWhatsappMessage));
  const safeIgHref = sanitizeUrl(BRAND.instagramUrl);
  const safeMapsHref = sanitizeUrl(BRAND.googleMapsUrl);

  return (
    <div className="wrap">
      <div className="rodape__grade">
        <a
          className="marca marca--grande text-current"
          href={isHome ? '#inicio' : '/'}
          style={{ color: '#0B3D28', textDecoration: 'none' }}
        >
          <span>
            Meu <em>Jardim</em>
          </span>
        </a>

        <address className="rodape__contato">
          <p>
            {BRAND.fullName}
            <br />
            {BRAND.address.full}
            <br />
            Seg a Sex 09h às 18h30 · Sáb 09h às 18h
          </p>
          <p>
            <a href={safeWaHref} target="_blank" rel="noopener noreferrer">
              {BRAND.phoneDisplay}
            </a>{' '}
            ·{' '}
            <a href={safeIgHref} target="_blank" rel="noopener noreferrer">
              {BRAND.instagramHandle}
            </a>{' '}
            ·{' '}
            <a href={safeMapsHref} target="_blank" rel="noopener noreferrer">
              Google Maps
            </a>
          </p>
        </address>

        <nav className="rodape__links" aria-label="Links do rodapé">
          <a href={`${prefix}#acervo`}>Acervo</a>
          <a href={`${prefix}#colecoes`}>Coleções</a>
          <a href={`${prefix}#duvidas`}>Dúvidas</a>
          <a href="/linkbio">Links Oficiais</a>
          <a href="/politica-de-privacidade">Privacidade</a>
          <button type="button" id="btn-preferencias-cookies" className="cursor-pointer">
            Preferências LGPD
          </button>
        </nav>
      </div>

      <div className="rodape__base">
        <span>
          © 2026 {BRAND.name} · {BRAND.subtitle} · Lagoa da Prata, MG.
        </span>
        <span>
          Catálogo atualizado em <time dateTime={BRAND.updatedIso}>{BRAND.updatedDisplay}</time>
        </span>
      </div>
    </div>
  );
}

export default FooterSection;
