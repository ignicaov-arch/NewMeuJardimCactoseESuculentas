import { getStoreStatus } from '../domain/schedule';
import { buildInquiryMessage, buildWhatsAppUrl, sanitizeUrl } from '../domain/whatsapp';
import { setupLgpdConsent } from './lgpdConsent';
import { setupGoogleReviewsMarquee } from './reviewsMarquee';

function setupHeaderNavigation(): void {
  const topo = document.getElementById('topo');
  const abrir = document.getElementById('abrir');
  const hero = document.getElementById('inicio');
  if (!topo || !abrir) return;

  const updateScrollState = () => {
    if (!hero) {
      topo.classList.add('is-rolou');
      return;
    }
    const threshold = Math.max(120, hero.offsetHeight - 100);
    topo.classList.toggle('is-rolou', window.scrollY > threshold);
  };

  updateScrollState();
  window.addEventListener('scroll', updateScrollState, { passive: true });
  window.addEventListener('resize', updateScrollState, { passive: true });

  const closeMenu = () => {
    topo.classList.remove('is-aberto');
    abrir.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  abrir.addEventListener('click', () => {
    const isOpen = topo.classList.toggle('is-aberto');
    abrir.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  document.querySelectorAll('#menu a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && topo.classList.contains('is-aberto')) {
      closeMenu();
    }
  });
}

function setupWhatsAppTriggers(): void {
  document.querySelectorAll<HTMLAnchorElement>('[data-whatsapp]').forEach((anchor) => {
    const safeHref = sanitizeUrl(buildWhatsAppUrl(anchor.dataset.whatsapp));
    anchor.href = safeHref;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
  });
}

function setupInquiryForm(): void {
  const form = document.getElementById('consulta') as HTMLFormElement | null;
  if (!form) return;
  const errorBox = document.getElementById('consulta-erro');
  const successBox = document.getElementById('consulta-sucesso');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const result = buildInquiryMessage({
      nome: String(data.get('nome') || ''),
      interesse: String(data.get('interesse') || ''),
      ambiente: String(data.get('ambiente') || ''),
      detalhes: String(data.get('detalhes') || '')
    });

    if (!result.ok) {
      if (errorBox) errorBox.textContent = result.error;
      if (successBox) successBox.textContent = '';
      form.querySelector<HTMLInputElement>('input[name="nome"]')?.focus();
      return;
    }

    if (errorBox) errorBox.textContent = '';
    if (successBox) {
      successBox.textContent = 'Atendimento preparado. Abrindo seu WhatsApp com o pedido pronto.';
    }
    const safeUrl = sanitizeUrl(result.url);
    window.open(safeUrl, '_blank', 'noopener,noreferrer');
  });
}

function setupLiveStoreBadge(): void {
  const statusEl = document.getElementById('linkbio-status-label');
  const dotEl = document.getElementById('linkbio-status-dot');
  if (!statusEl || !dotEl) return;

  const current = getStoreStatus(new Date());
  statusEl.textContent = `${current.label} · ${current.detail}`;
  dotEl.classList.toggle('is-fechado', !current.isOpen);
}

setupHeaderNavigation();
setupWhatsAppTriggers();
setupInquiryForm();
setupLiveStoreBadge();
setupLgpdConsent();
setupGoogleReviewsMarquee();
