import { BRAND } from '../data/brand';
import { FAQ_ITEMS } from '../data/socialProof';

export type SchemaPageKind = 'home' | 'linkbio' | 'privacy' | 'notfound';

/** Gera Schema.org JSON-LD unificado (@graph) para SEO e GEO 2026 sem expor tags brutas. */
export function buildSiteSchemaGraph(pageKind: SchemaPageKind): string {
  const canonicalMap: Record<SchemaPageKind, string> = {
    home: `${BRAND.siteUrl}/`,
    linkbio: `${BRAND.siteUrl}/linkbio`,
    privacy: `${BRAND.siteUrl}/politica-de-privacidade`,
    notfound: `${BRAND.siteUrl}/404`
  };
  const nameMap: Record<SchemaPageKind, string> = {
    home: 'Meu Jardim Cactos e Suculentas | Colecionáveis em Lagoa da Prata',
    linkbio: 'Meu Jardim Cactos e Suculentas | Links Oficiais e WhatsApp',
    privacy: 'Política de Privacidade e LGPD | Meu Jardim Cactos e Suculentas',
    notfound: 'Página não encontrada | Meu Jardim Cactos e Suculentas'
  };

  const canonicalUrl = canonicalMap[pageKind];
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: 'Início', item: `${BRAND.siteUrl}/` }
  ];
  if (pageKind !== 'home') {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: pageKind === 'linkbio' ? 'Links Oficiais' : pageKind === 'privacy' ? 'Privacidade' : 'Página não encontrada',
      item: canonicalUrl
    });
  }

  const graph: Record<string, unknown>[] = [
    {
      '@type': ['Florist', 'GardenStore', 'LocalBusiness'],
      '@id': `${BRAND.siteUrl}/#business`,
      name: BRAND.fullName,
      alternateName: ['Meu Jardim - Cactos e Suculentas', 'Meu Jardim Cactos, Suculentas e Afins'],
      url: `${BRAND.siteUrl}/`,
      logo: `${BRAND.siteUrl}/img/logo-meujardim.webp`,
      image: [
        `${BRAND.siteUrl}/img/hero.webp`,
        `${BRAND.siteUrl}/img/obra-1.webp`,
        `${BRAND.siteUrl}/img/obra-8.webp`
      ],
      description:
        'Loja especializada em cactos e suculentas raras e importadas em Lagoa da Prata, MG. Mini jardins na taça e cerâmica, lembrancinhas personalizadas, rosas do deserto, orquídeas, substratos técnicos e vendas online pelo WhatsApp.',
      telephone: `+${BRAND.whatsappPrimary}`,
      priceRange: '$$',
      founder: { '@id': `${BRAND.siteUrl}/#founder` },
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${BRAND.address.street} - ${BRAND.address.neighborhood}`,
        addressLocality: BRAND.address.city,
        addressRegion: BRAND.address.state,
        postalCode: BRAND.address.postalCode,
        addressCountry: BRAND.address.country
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: BRAND.geo.latitude,
        longitude: BRAND.geo.longitude
      },
      hasMap: BRAND.googleMapsUrl,
      sameAs: [BRAND.instagramUrl, BRAND.googleMapsUrl, BRAND.googleSearchUrl],
      areaServed: [
        { '@type': 'City', name: 'Lagoa da Prata', sameAs: 'https://www.wikidata.org/wiki/Q1756026' },
        { '@type': 'Place', name: 'Santa Eugênia II, Lagoa da Prata - MG' }
      ],
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: BRAND.rating.value,
        bestRating: BRAND.rating.best,
        worstRating: '1',
        ratingCount: BRAND.rating.count,
        reviewCount: BRAND.rating.count
      },
      openingHoursSpecification: BRAND.schedule.map((rule) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: rule.daysOfWeek,
        opens: rule.opens,
        closes: rule.closes
      })),
      about: [
        { '@type': 'Thing', name: 'Cactaceae', sameAs: 'https://www.wikidata.org/wiki/Q14560' },
        { '@type': 'Thing', name: 'Planta suculenta', sameAs: 'https://www.wikidata.org/wiki/Q189939' },
        { '@type': 'Thing', name: 'Echeveria', sameAs: 'https://www.wikidata.org/wiki/Q132506' }
      ]
    },
    {
      '@type': 'Person',
      '@id': `${BRAND.siteUrl}/#founder`,
      name: BRAND.founder,
      jobTitle: BRAND.founderRole,
      worksFor: { '@id': `${BRAND.siteUrl}/#business` },
      sameAs: [BRAND.instagramUrl]
    },
    {
      '@type': 'WebSite',
      '@id': `${BRAND.siteUrl}/#website`,
      url: `${BRAND.siteUrl}/`,
      name: BRAND.name,
      inLanguage: 'pt-BR',
      publisher: { '@id': `${BRAND.siteUrl}/#business` }
    },
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: nameMap[pageKind],
      inLanguage: 'pt-BR',
      datePublished: BRAND.publishedIso,
      dateModified: BRAND.updatedIso,
      isPartOf: { '@id': `${BRAND.siteUrl}/#website` },
      about: { '@id': `${BRAND.siteUrl}/#business` },
      author: { '@id': `${BRAND.siteUrl}/#founder` },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '.hero__lado', '.answer-first']
      }
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbItems
    }
  ];

  if (pageKind === 'home') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${BRAND.siteUrl}/#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer }
      }))
    });
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}
