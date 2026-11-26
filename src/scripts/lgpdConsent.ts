const CONSENT_KEY = 'mj_lgpd_consent_v1';

interface StoredConsent {
  readonly essential: true;
  readonly analytics: boolean;
  readonly decidedAt: string;
}

function saveConsent(analytics: boolean): void {
  try {
    const payload: StoredConsent = {
      essential: true,
      analytics,
      decidedAt: new Date().toISOString()
    };
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(payload));
  } catch {
    // Armazenamento indisponível em navegação restrita
  }
}

function readConsent(): StoredConsent | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredConsent>;
    if (typeof parsed.analytics !== 'boolean') return null;
    return {
      essential: true,
      analytics: parsed.analytics,
      decidedAt: String(parsed.decidedAt || '')
    };
  } catch {
    return null;
  }
}

/** Inicializa o controle granular de privacidade e cookies LGPD (opt-in explícito). */
export function setupLgpdConsent(): void {
  const banner = document.getElementById('cookie-banner');
  const extras = document.getElementById('cookie-opcoes-extras');
  const analyticsSwitch = document.getElementById('switch-analytics');
  const openBtn = document.getElementById('btn-preferencias-cookies');
  if (!banner) return;

  let analyticsEnabled = false;
  const syncSwitchUi = () => {
    if (!analyticsSwitch) return;
    analyticsSwitch.setAttribute('aria-checked', String(analyticsEnabled));
    analyticsSwitch.textContent = analyticsEnabled ? 'Ativo' : 'Inativo';
  };

  const existing = readConsent();
  if (existing) {
    analyticsEnabled = existing.analytics;
    syncSwitchUi();
    banner.hidden = true;
  } else {
    banner.hidden = false;
  }

  analyticsSwitch?.addEventListener('click', () => {
    analyticsEnabled = !analyticsEnabled;
    syncSwitchUi();
  });

  banner.querySelectorAll<HTMLButtonElement>('[data-consent-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.consentAction;
      if (action === 'customize' && extras) {
        const nextHidden = !extras.hidden;
        extras.hidden = nextHidden;
        btn.setAttribute('aria-expanded', String(!nextHidden));
        return;
      }
      if (action === 'accept') {
        analyticsEnabled = true;
      } else if (action === 'essential') {
        analyticsEnabled = false;
      }
      syncSwitchUi();
      saveConsent(analyticsEnabled);
      banner.hidden = true;
    });
  });

  openBtn?.addEventListener('click', () => {
    syncSwitchUi();
    banner.hidden = false;
  });
}
