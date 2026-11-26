import { describe, expect, it } from 'vitest';
import { buildInquiryMessage, buildWhatsAppUrl, cleanTextField, sanitizeUrl } from '../src/domain/whatsapp';

describe('whatsapp domain rules', () => {
  it('permite apenas URLs https ou caminhos relativos seguros', () => {
    expect(sanitizeUrl('https://wa.me/5537999468761')).toBe('https://wa.me/5537999468761');
    expect(sanitizeUrl('/linkbio')).toBe('/linkbio');
    expect(sanitizeUrl('#encomenda')).toBe('#encomenda');
    expect(sanitizeUrl('javascript:alert(1)')).toBe('#');
    expect(sanitizeUrl('http://inseguro.com')).toBe('#');
    expect(sanitizeUrl('nao-e-url-valida')).toBe('#');
    expect(sanitizeUrl('//evil.example')).toBe('/');
    expect(sanitizeUrl('')).toBe('#');
  });

  it('gera URL wa.me oficial com numero verificado do cliente', () => {
    const url = buildWhatsAppUrl('Quero ver Echeverias raras');
    expect(url).toContain('https://wa.me/5537999468761?text=');
    expect(decodeURIComponent(url.split('?text=')[1])).toBe('Quero ver Echeverias raras');
    expect(buildWhatsAppUrl()).toContain('https://wa.me/5537999468761?text=');
    expect(buildWhatsAppUrl('<>')).toContain('https://wa.me/5537999468761?text=');
  });

  it('rejeita envio sem nome valido e higieniza payload hostil', () => {
    const invalid = buildInquiryMessage({
      nome: ' ',
      interesse: 'Cactos',
      ambiente: 'Sol pleno'
    });
    expect(invalid.ok).toBe(false);

    const minimal = buildInquiryMessage({
      nome: 'Laila',
      interesse: '',
      ambiente: ''
    });
    expect(minimal.ok).toBe(true);
    if (minimal.ok) {
      expect(minimal.message).toContain('Cactos e suculentas raras');
      expect(minimal.message).not.toContain('Observações:');
    }

    const valid = buildInquiryMessage({
      nome: 'Ana Carolina<script>',
      interesse: 'Mini Jardim na Taça',
      ambiente: 'Meia-sombra',
      detalhes: 'Para presente\namanha'
    });
    expect(valid.ok).toBe(true);
    if (valid.ok) {
      expect(valid.message).not.toContain('<');
      expect(valid.message).toContain('Ana Carolina');
      expect(valid.url).toContain('https://wa.me/5537999468761?text=');
    }
    expect(cleanTextField('  oi   mundo  ', 20)).toBe('oi mundo');
  });
});
