import { BRAND } from '../data/brand';

export interface InquiryFormInput {
  readonly nome: string;
  readonly interesse: string;
  readonly ambiente: string;
  readonly detalhes?: string;
}

export type InquiryResult =
  | { readonly ok: true; readonly url: string; readonly message: string }
  | { readonly ok: false; readonly error: string };

/** Sanitiza texto livre removendo tags/controles e limitando tamanho. */
export function cleanTextField(raw: string, maxLen = 160): string {
  const safeChars = Array.from(String(raw || '')).filter((ch) => {
    const code = ch.charCodeAt(0);
    return code >= 32 && code !== 127 && ch !== '<' && ch !== '>';
  });
  return safeChars
    .join('')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

/** Valida URL externa permitindo apenas https:// ou caminhos relativos seguros. */
export function sanitizeUrl(rawUrl: string): string {
  const trimmed = String(rawUrl || '').trim();
  if (!trimmed) return '#';
  if (trimmed.startsWith('/')) return trimmed.startsWith('//') ? '/' : trimmed;
  if (trimmed.startsWith('#')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:') return parsed.toString();
    return '#';
  } catch {
    return '#';
  }
}

/** Monta URL oficial de WhatsApp da loja com mensagem codificada. */
export function buildWhatsAppUrl(message?: string): string {
  const safeMsg = cleanTextField(message || BRAND.defaultWhatsappMessage, 480) || BRAND.defaultWhatsappMessage;
  return `https://wa.me/${BRAND.whatsappPrimary}?text=${encodeURIComponent(safeMsg)}`;
}

/** Valida os campos do formulário de consulta e gera a URL formatada do WhatsApp. */
export function buildInquiryMessage(input: InquiryFormInput): InquiryResult {
  const nome = cleanTextField(input.nome, 80);
  if (nome.length < 2) {
    return { ok: false, error: 'Informe seu nome para preparar o atendimento.' };
  }
  const interesse = cleanTextField(input.interesse, 90) || 'Cactos e suculentas raras';
  const ambiente = cleanTextField(input.ambiente, 90) || 'Meia-sombra (sol da manhã)';
  const detalhes = cleanTextField(input.detalhes || '', 240);

  const parts = [
    `Olá, ${BRAND.founder} do Meu Jardim! Meu nome é ${nome}.`,
    `Tenho interesse em: ${interesse}.`,
    `Ambiente / iluminação: ${ambiente}.`
  ];
  if (detalhes) {
    parts.push(`Observações: ${detalhes}.`);
  }

  const message = parts.join(' ');
  return {
    ok: true,
    message,
    url: buildWhatsAppUrl(message)
  };
}
