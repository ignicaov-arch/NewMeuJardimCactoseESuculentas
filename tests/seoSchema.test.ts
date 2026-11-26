import { describe, expect, it } from 'vitest';
import { buildSiteSchemaGraph } from '../src/domain/seoSchema';

describe('Schema.org @graph SEO/GEO 2026', () => {
  it('gera JSON-LD valido com dados reais do Meu Jardim, GPS -20.0140199 e FAQPage na home', () => {
    const raw = buildSiteSchemaGraph('home');
    expect(raw).not.toContain('<');
    const parsed = JSON.parse(raw) as { '@graph': Array<Record<string, unknown>> };
    const types = parsed['@graph'].map((node) => node['@type']);

    expect(types).toContainEqual(['Florist', 'GardenStore', 'LocalBusiness']);
    expect(types).toContain('WebSite');
    expect(types).toContain('WebPage');
    expect(types).toContain('BreadcrumbList');
    expect(types).toContain('FAQPage');

    const business = parsed['@graph'][0];
    expect(business.telephone).toBe('+5537999468761');
    expect((business.aggregateRating as Record<string, unknown>).ratingValue).toBe('4.9');
    expect((business.aggregateRating as Record<string, unknown>).ratingCount).toBe('18');
    expect((business.geo as Record<string, unknown>).latitude).toBe(-20.0140199);
  });

  it('gera grafo valido para linkbio, privacidade e 404 sem FAQPage duplicado', () => {
    for (const kind of ['linkbio', 'privacy', 'notfound'] as const) {
      const parsed = JSON.parse(buildSiteSchemaGraph(kind)) as {
        '@graph': Array<Record<string, unknown>>;
      };
      const types = parsed['@graph'].map((node) => node['@type']);
      expect(types).toContain('BreadcrumbList');
      expect(types).not.toContain('FAQPage');
    }
  });
});
