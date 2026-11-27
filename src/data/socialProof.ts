export interface GoogleReview {
  readonly id: string;
  readonly reviewId: string;
  readonly authorName: string;
  readonly authorUri: string;
  readonly authorPhoto: string;
  readonly guideBadge: string;
  readonly rating: 5;
  readonly text: string;
  readonly relativeTime: string;
  readonly publishTime: string;
}

export interface FaqEntry {
  readonly question: string;
  readonly answer: string;
}

export const GOOGLE_REVIEWS: readonly GoogleReview[] = [
  {
    id: 'rev-sergio',
    reviewId: 'gmn-sergio-paoliello',
    authorName: 'Sergio Paoliello',
    authorUri: 'https://www.google.com/maps/contrib/114485943815646585169/reviews',
    authorPhoto: '',
    guideBadge: 'Local Guide · 22 avaliações',
    rating: 5,
    text: 'Lindas suculentas e atendimento de excelência',
    relativeTime: '3 anos atrás',
    publishTime: '2023-06-15T12:00:00.000Z'
  },
  {
    id: 'rev-joao',
    reviewId: 'gmn-joao-kudo',
    authorName: 'Joao Kudo',
    authorUri: 'https://www.google.com/maps/contrib/106684170157764489855/reviews',
    authorPhoto: '',
    guideBadge: 'Local Guide · 21 avaliações',
    rating: 5,
    text: 'Minha esposa gosta de comprar suculentas',
    relativeTime: '3 anos atrás',
    publishTime: '2023-05-10T12:00:00.000Z'
  },
  {
    id: 'rev-small',
    reviewId: 'gmn-small-cactus',
    authorName: 'Small Cactus',
    authorUri: 'https://www.google.com/maps/contrib/103074793810745902399/reviews',
    authorPhoto: '',
    guideBadge: 'Local Guide · 37 avaliações · 97 fotos',
    rating: 5,
    text: 'Local excelente, fenomenal diversidade de plantas.',
    relativeTime: '4 anos atrás',
    publishTime: '2022-08-20T12:00:00.000Z'
  },
  {
    id: 'rev-clever',
    reviewId: 'gmn-clever-ferreira',
    authorName: 'Clever Ferreira',
    authorUri: 'https://www.google.com/maps/contrib/110145074220533659402/reviews',
    authorPhoto: '',
    guideBadge: 'Avaliação verificada · 5 avaliações',
    rating: 5,
    text: 'Ótima',
    relativeTime: '4 anos atrás',
    publishTime: '2022-05-12T12:00:00.000Z'
  },
  {
    id: 'rev-laila',
    reviewId: 'gmn-laila-oliveira',
    authorName: 'Laila Oliveira',
    authorUri: 'https://www.google.com/maps/contrib/117630823974168611045/reviews',
    authorPhoto: '',
    guideBadge: 'Local Guide · 42 avaliações · 170 fotos',
    rating: 5,
    text: 'Descobri esse paraíso das suculentas através do Patrocinados do Instagram... e que grata surpresa! O local é um charme e tem muita variedade de suculentas raras e importadas! Fui atendida pela Elizangela que é uma pessoa fantástica, muito educada, solícita e com vasto conhecimento acerca de suculentas e rosas do Deserto. A atenção com que fui atendida me encantou, principalmente quanto a explicação detalhadas dos cuidados no cultivo, esclarecendo todas as dúvidas e se dispondo a buscar exemplares raros para minha coleção. Me tornei cliente e recomedo a todos os colecionadores!',
    relativeTime: '5 anos atrás',
    publishTime: '2021-10-18T12:00:00.000Z'
  },
  {
    id: 'rev-ana',
    reviewId: 'gmn-ana-carolina-medeiros',
    authorName: 'Ana Carolina Medeiros',
    authorUri: 'https://www.google.com/maps/contrib/109468879119949155944/reviews',
    authorPhoto: '',
    guideBadge: 'Avaliação verificada · Google Maps',
    rating: 5,
    text: 'Excelente atendimento e cuidado, minhas plantas sempre vieram saudáveis! O atendimento da Elisangela é sem igual.',
    relativeTime: '5 anos atrás',
    publishTime: '2021-09-14T12:00:00.000Z'
  },
  {
    id: 'rev-hevelim',
    reviewId: 'gmn-hevelim-soares',
    authorName: 'Hevelim Soares',
    authorUri: 'https://www.google.com/maps/contrib/100449263809590635661/reviews',
    authorPhoto: '',
    guideBadge: 'Avaliação verificada · 2 avaliações',
    rating: 5,
    text: 'Excelente atendimento, suculenta de muito boa qualidade, e preços ótimos.',
    relativeTime: '5 anos atrás',
    publishTime: '2021-08-22T12:00:00.000Z'
  },
  {
    id: 'rev-guilherme',
    reviewId: 'gmn-guilherme-magno',
    authorName: 'Guilherme Magno',
    authorUri: 'https://www.google.com/maps/contrib/115469363317223384416/reviews',
    authorPhoto: '',
    guideBadge: 'Avaliação verificada · 6 avaliações · 2 fotos',
    rating: 5,
    text: 'Muito bonito as mudas, e o preço super em conta!',
    relativeTime: '5 anos atrás',
    publishTime: '2021-07-19T12:00:00.000Z'
  },
  {
    id: 'rev-sonia',
    reviewId: 'gmn-sonia-bueno',
    authorName: 'Sonia Bueno',
    authorUri: 'https://www.google.com/maps/contrib/100128824235557641217/reviews',
    authorPhoto: '',
    guideBadge: 'Local Guide · 37 avaliações · 23 fotos',
    rating: 5,
    text: 'Suculentas e cactos de várias vale a pena visitar.',
    relativeTime: '5 anos atrás',
    publishTime: '2021-06-15T12:00:00.000Z'
  },
  {
    id: 'rev-osvaldo',
    reviewId: 'gmn-osvaldo-costa',
    authorName: 'Osvaldo Costa',
    authorUri: 'https://www.google.com/maps/contrib/100779346820078449946/reviews',
    authorPhoto: '',
    guideBadge: 'Avaliação verificada · 9 avaliações · 2 fotos',
    rating: 5,
    text: 'Fomos muito bem tratados, a proprietária é muito atenciosa e muito cordial. Super indico!!!',
    relativeTime: '5 anos atrás',
    publishTime: '2021-05-11T12:00:00.000Z'
  },
  {
    id: 'rev-cj',
    reviewId: 'gmn-c-j',
    authorName: 'C J',
    authorUri: 'https://www.google.com/maps/contrib/106697367990167887515/reviews',
    authorPhoto: '',
    guideBadge: 'Avaliação verificada · 2 avaliações',
    rating: 5,
    text: 'Perfeito',
    relativeTime: '5 anos atrás',
    publishTime: '2021-04-08T12:00:00.000Z'
  }
];

export const FAQ_ITEMS: readonly FaqEntry[] = [
  {
    question: 'Qual a frequência certa para regar cactos e suculentas?',
    answer:
      'Regue somente quando o substrato estiver completamente seco até o fundo do vaso, geralmente a cada 7 a 14 dias em locais quentes e a cada 15 a 25 dias no inverno. Água em excesso apodrece as raízes; intervalos regulares com solo drenável mantêm as rosetas firmes.'
  },
  {
    question: 'Onde fica o Meu Jardim e quais são os horários de atendimento?',
    answer:
      'Nossa loja e viveiro ficam na R. José de Castro Teixeira, 194, Bairro Santa Eugênia II, Lagoa da Prata - MG (CEP 35593-168), com entrada acessível para cadeira de rodas. Atendemos de segunda a sexta-feira das 09h às 18h30 e aos sábados das 09h às 18h.'
  },
  {
    question: 'Vocês trabalham com suculentas raras, importadas e outras plantas?',
    answer:
      'Sim. Somos especialistas em cactos e suculentas raras e importadas em Lagoa da Prata, recebendo novidades toda semana. Também trabalhamos com rosas do deserto, chifre de veado, orquídeas e folhagens Urban Jungle para ambientes internos e varandas.'
  },
  {
    question: 'Como funcionam os Mini Jardins na Taça, vasos de cerâmica e lembrancinhas?',
    answer:
      'Montamos artesanalmente Mini Jardins em vasos de cerâmica, arranjos na taça e lembrancinhas personalizadas para datas especiais como Dia das Mães, casamentos e brindes. Você escolhe o estilo pelo WhatsApp (37) 99946-8761 e preparamos com substrato técnico e acabamento em pedriscos.'
  },
  {
    question: 'Quais substratos e insumos encontro na loja para cuidar das minhas plantas?',
    answer:
      'Temos vasos variados, cuias, fertilizantes, adubos e todos os componentes para uma mistura aerada ideal: casca de arroz carbonizada, carvão triturado, perlita e pedriscos de acabamento, além de orientação presencial da Elizangela sobre adubação e replantio.'
  },
  {
    question: 'Vocês fazem vendas online pelo WhatsApp para Lagoa da Prata e região?',
    answer:
      'Sim. Fazemos vendas online diretamente pelo WhatsApp (37) 99946-8761. Enviamos fotos das mudas raras, arranjos artesanais e vasos disponíveis na semana para você selecionar os exemplares favoritos e combinar retirada em Santa Eugênia II ou entrega.'
  }
];
