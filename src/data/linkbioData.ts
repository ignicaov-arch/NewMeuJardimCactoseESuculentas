import { BRAND } from './brand';

export interface LinkBioCardItem {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly badge?: string;
  readonly href: string;
  readonly external: boolean;
  readonly highlight?: boolean;
  readonly icon: 'whatsapp' | 'cactus' | 'pot' | 'gift' | 'leaf' | 'pin' | 'instagram';
}

export interface LinkBioShowcaseItem {
  readonly title: string;
  readonly caption: string;
  readonly src: string;
  readonly alt: string;
  readonly href: string;
}

const waBase = `https://wa.me/${BRAND.whatsappPrimary}?text=`;

export const LINKBIO_PROOFS: readonly string[] = [
  '4,9★ no Google (18 avaliações)',
  'Santa Eugênia II · Lagoa da Prata',
  'Raras, importadas e arranjos'
];

export const LINKBIO_CARDS: readonly LinkBioCardItem[] = [
  {
    id: 'whatsapp-vendas',
    title: 'Vendas online e novidades no WhatsApp',
    subtitle: 'Fale com a Elizangela, veja as novidades da semana e reserve suas mudas.',
    badge: 'Atendimento rápido',
    href: `${waBase}${encodeURIComponent(BRAND.defaultWhatsappMessage)}`,
    external: true,
    highlight: true,
    icon: 'whatsapp'
  },
  {
    id: 'raras-importadas',
    title: 'Cactos e suculentas raras e importadas',
    subtitle: 'Echeverias, espécies exóticas, rosas do deserto, orquídeas e Urban Jungle.',
    href: `${waBase}${encodeURIComponent('Olá! Quero ver os cactos e suculentas raras e importadas disponíveis esta semana.')}`,
    external: true,
    icon: 'cactus'
  },
  {
    id: 'mini-jardins',
    title: 'Mini Jardim na Taça e Vasos de Cerâmica',
    subtitle: 'Arranjos artesanais montados sob medida para decorar ou presentear.',
    href: `${waBase}${encodeURIComponent('Olá! Gostaria de encomendar um Mini Jardim na Taça ou em Vaso de Cerâmica.')}`,
    external: true,
    icon: 'pot'
  },
  {
    id: 'lembrancinhas',
    title: 'Lembrancinhas personalizadas e brindes',
    subtitle: 'Vasinhos vivos para eventos, casamentos, Dia das Mães e empresas.',
    href: `${waBase}${encodeURIComponent('Olá! Preciso de orçamento para lembrancinhas personalizadas de suculentas.')}`,
    external: true,
    icon: 'gift'
  },
  {
    id: 'substratos-insumos',
    title: 'Vasos, cuias, perlita, carvão e adubos',
    subtitle: 'Casca de arroz carbonizada, pedriscos, fertilizantes e orientações de cultivo.',
    href: `${waBase}${encodeURIComponent('Olá! Quero consultar preços de vasos, cuias e substratos para cactos e suculentas.')}`,
    external: true,
    icon: 'leaf'
  },
  {
    id: 'como-chegar',
    title: 'Como chegar · R. José de Castro Teixeira, 194',
    subtitle: 'Santa Eugênia II, Lagoa da Prata · Seg a Sex 09h às 18h30 · Sáb 09h às 18h.',
    href: BRAND.googleMapsUrl,
    external: true,
    icon: 'pin'
  }
];

export const LINKBIO_VITRINE: readonly LinkBioShowcaseItem[] = [
  {
    title: 'Raras & Importadas',
    caption: 'Novidades toda semana',
    src: '/img/obra-1-800.webp',
    alt: 'Roseta de Echeveria rara em vaso artesanal',
    href: '/#acervo'
  },
  {
    title: 'Mini Jardim em Vaso',
    caption: 'Arranjos em cerâmica',
    src: '/img/obra-2-800.webp',
    alt: 'Mini Jardim em vaso baixo com cactos e suculentas',
    href: '/#colecoes'
  },
  {
    title: 'Mini Jardim na Taça',
    caption: 'Camadas vivas em vidro',
    src: '/img/obra-3-800.webp',
    alt: 'Mini Jardim na Taça de vidro com suculentas e camadas de drenagem',
    href: '/#colecoes'
  },
  {
    title: 'Lembrancinhas',
    caption: 'Personalizadas para eventos',
    src: '/img/obra-7-800.webp',
    alt: 'Mini suculentas embaladas em linho para lembrancinhas',
    href: '/#encomenda'
  }
];
