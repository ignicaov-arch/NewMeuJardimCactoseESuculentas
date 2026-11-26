import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { BRAND } from '../src/data/brand';
import { OBRAS_ACERVO } from '../src/data/catalog';
import { LINKBIO_CARDS, LINKBIO_VITRINE } from '../src/data/linkbioData';
import { COLECOES, ETAPAS_PROCESSO, PRINCIPIOS_CULTIVO, TABELA_AMBIENTES } from '../src/data/services';
import { FAQ_ITEMS, GOOGLE_REVIEWS } from '../src/data/socialProof';

const ROOT = path.resolve('.');

describe('integridade de catalogo, midias e dados reais Meu Jardim', () => {
  it('comprova existencia fisica de todas as imagens referenciadas no acervo e linkbio', () => {
    for (const item of OBRAS_ACERVO) {
      expect(fs.existsSync(path.join(ROOT, 'public', item.src))).toBe(true);
      expect(fs.existsSync(path.join(ROOT, 'public', item.src800))).toBe(true);
    }
    for (const card of LINKBIO_VITRINE) {
      expect(fs.existsSync(path.join(ROOT, 'public', card.src))).toBe(true);
    }
    expect(fs.existsSync(path.join(ROOT, 'public/img/hero.webp'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT, 'public/img/sobre.webp'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT, 'public/img/logo-meujardim.webp'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT, 'public/img/og-meujardim-1200x630.webp'))).toBe(true);
  });

  it('mantem dados reais verificados sem resquicios anteriores, infraestrutura ou travessoes', () => {
    const serialized = JSON.stringify({
      BRAND,
      OBRAS_ACERVO,
      PRINCIPIOS_CULTIVO,
      TABELA_AMBIENTES,
      COLECOES,
      ETAPAS_PROCESSO,
      LINKBIO_CARDS,
      GOOGLE_REVIEWS,
      FAQ_ITEMS
    });
    expect(serialized).not.toContain(' — ');
    expect(serialized).not.toContain(' – ');
    expect(serialized).not.toMatch(/\b(?:cloudflare|astro|vercel|hetzner|upward academy)\b/i);
    expect(serialized).not.toMatch(/green vidal|alagoas|99824|11hcjtf44m|35590-000/i);
    expect(BRAND.whatsappPrimary).toBe('5537999468761');
    expect(FAQ_ITEMS).toHaveLength(6);
    expect(LINKBIO_CARDS.length).toBeGreaterThanOrEqual(5);
    expect(COLECOES).toHaveLength(3);
  });
});
