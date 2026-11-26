export interface GalleryItem {
  readonly id: string;
  readonly cls: string;
  readonly src: string;
  readonly src800: string;
  readonly sizes: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
  readonly caption: string;
}

export const HERO_MEDIA = {
  src: '/img/hero.webp',
  src800: '/img/hero-800.webp',
  width: 1600,
  height: 900,
  alt: 'Bancada do viveiro com rosetas de Echeveria e cactos raros em vasos sob luz dourada do fim de tarde'
} as const;

export const ABOUT_MEDIA = {
  src: '/img/sobre.webp',
  src800: '/img/sobre-800.webp',
  width: 800,
  height: 1067,
  alt: 'Mesa de preparo artesanal com vasos de cerâmica, substrato leve com perlita e carvão e suculentas selecionadas'
} as const;

export const OBRAS_ACERVO: readonly GalleryItem[] = [
  {
    id: 'obra-1',
    cls: 'obra--1',
    src: '/img/obra-1.webp',
    src800: '/img/obra-1-800.webp',
    sizes: '(max-width: 760px) 92vw, 40vw',
    width: 800,
    height: 1200,
    alt: 'Roseta de Echeveria rara em vaso artesanal sob luz suave da manhã',
    caption: 'Echeverias raras · seleção de coleção'
  },
  {
    id: 'obra-2',
    cls: 'obra--2',
    src: '/img/obra-2.webp',
    src800: '/img/obra-2-800.webp',
    sizes: '(max-width: 760px) 92vw, 55vw',
    width: 800,
    height: 533,
    alt: 'Mini Jardim em bacia baixa de cerâmica com cactos, Haworthia e pedriscos naturais',
    caption: 'Mini Jardim em vaso · arranjo artesanal'
  },
  {
    id: 'obra-3',
    cls: 'obra--3',
    src: '/img/obra-3.webp',
    src800: '/img/obra-3-800.webp',
    sizes: '(max-width: 760px) 92vw, 55vw',
    width: 800,
    height: 533,
    alt: 'Montagem manual de mini jardim com carvão triturado, perlita, casca de arroz carbonizada e rosetas',
    caption: 'Substrato técnico · montagem à mão'
  },
  {
    id: 'obra-4',
    cls: 'obra--4',
    src: '/img/obra-4.webp',
    src800: '/img/obra-4-800.webp',
    sizes: '(max-width: 760px) 92vw, 32vw',
    width: 800,
    height: 1067,
    alt: 'Cacto escultural em vaso minimalista com sombra suave na parede clara',
    caption: 'Cactos exóticos · presença botânica'
  },
  {
    id: 'obra-5',
    cls: 'obra--5',
    src: '/img/obra-5.webp',
    src800: '/img/obra-5-800.webp',
    sizes: '(max-width: 760px) 92vw, 100vw',
    width: 1600,
    height: 900,
    alt: 'Viveiro de plantas e folhagens Urban Jungle em Santa Eugênia II, Lagoa da Prata',
    caption: 'Nosso viveiro · Santa Eugênia II, Lagoa da Prata'
  },
  {
    id: 'obra-6',
    cls: 'obra--6',
    src: '/img/obra-6.webp',
    src800: '/img/obra-6-800.webp',
    sizes: '(max-width: 760px) 92vw, 32vw',
    width: 800,
    height: 1200,
    alt: 'Suculenta pendente em cuia suspensa iluminada em varanda tranquila',
    caption: 'Cuias pendentes · cultivo fácil'
  },
  {
    id: 'obra-7',
    cls: 'obra--7',
    src: '/img/obra-7.webp',
    src800: '/img/obra-7-800.webp',
    sizes: '(max-width: 760px) 92vw, 40vw',
    width: 800,
    height: 533,
    alt: 'Lembrancinhas personalizadas de mini suculentas envoltas em linho e cordão rústico',
    caption: 'Lembrancinhas vivas · eventos e brindes'
  },
  {
    id: 'obra-8',
    cls: 'obra--8',
    src: '/img/obra-8.webp',
    src800: '/img/obra-8-800.webp',
    sizes: '(max-width: 760px) 92vw, 26vw',
    width: 800,
    height: 1200,
    alt: 'Orquídeas, flores selecionadas e folhagens Urban Jungle do viveiro Meu Jardim',
    caption: 'Orquídeas & Urban Jungle · coleções vivas'
  }
];
