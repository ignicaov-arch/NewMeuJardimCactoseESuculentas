export function CookieConsent() {
  return (
    <aside
      id="cookie-banner"
      data-lenis-prevent
      role="region"
      aria-label="Preferências de privacidade e LGPD"
      hidden
      className="cookie-banner"
    >
      <p style={{ margin: '0 0 12px', fontSize: '14px', lineHeight: 1.5 }}>
        Utilizamos apenas registros essenciais para salvar suas preferências nesta página, em
        conformidade com a LGPD. Leia nossa{' '}
        <a href="/politica-de-privacidade" style={{ fontWeight: 500, textDecoration: 'underline' }}>
          Política de Privacidade
        </a>
        .
      </p>

      <div id="cookie-opcoes-extras" hidden style={{ marginBottom: '12px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            padding: '10px 12px',
            borderRadius: '14px',
            border: '1px solid rgba(19, 35, 27, 0.14)'
          }}
        >
          <span id="label-switch-analytics" style={{ fontSize: '13.5px', fontWeight: 500 }}>
            Métricas anônimas de visitação (opcional)
          </span>
          <button
            type="button"
            role="switch"
            id="switch-analytics"
            aria-checked="false"
            aria-labelledby="label-switch-analytics"
            className="cursor-pointer"
            style={{
              minHeight: '44px',
              minWidth: '68px',
              padding: '6px 12px',
              borderRadius: '999px',
              border: '1px solid #0B3D28',
              background: 'transparent',
              color: '#0B3D28',
              fontSize: '13px',
              fontWeight: 500,
              cursor: 'pointer'
            }}
          >
            Inativo
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        <button
          type="button"
          data-consent-action="accept"
          className="botao botao--pequeno cursor-pointer"
        >
          Aceitar
        </button>
        <button
          type="button"
          data-consent-action="essential"
          className="botao botao--linha botao--pequeno cursor-pointer"
        >
          Apenas essenciais
        </button>
        <button
          type="button"
          data-consent-action="customize"
          aria-expanded="false"
          aria-controls="cookie-opcoes-extras"
          className="botao botao--pequeno cursor-pointer"
          style={{ background: 'transparent', color: '#0B3D28', borderColor: 'transparent' }}
        >
          Personalizar
        </button>
      </div>
    </aside>
  );
}

export default CookieConsent;
