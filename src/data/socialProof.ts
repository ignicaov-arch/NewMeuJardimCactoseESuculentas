export interface GoogleReview {
  readonly id: string;
  readonly quote: string;
  readonly author: string;
  readonly role: string;
  readonly featured?: boolean;
}

export interface FaqEntry {
  readonly question: string;
  readonly answer: string;
}

export const GOOGLE_REVIEWS: readonly GoogleReview[] = [
  {
    id: 'rev-1',
    featured: true,
    quote:
      '“O local é um charme e tem muita variedade de suculentas raras e importadas! Fui atendida pela Elizangela que é fantástica e explica cada cuidado no cultivo.”',
    author: 'Laila Oliveira',
    role: 'Local Guide · 5 estrelas no Google'
  },
  {
    id: 'rev-2',
    quote:
      '“Excelente atendimento e cuidado, minhas plantas sempre vieram saudáveis! O atendimento da Elizangela é sem igual.”',
    author: 'Ana Carolina Medeiros',
    role: 'Avaliação verificada · 5 estrelas no Google'
  },
  {
    id: 'rev-3',
    quote:
      '“Excelente atendimento, suculenta de muito boa qualidade e preços ótimos.”',
    author: 'Hevelim Soares',
    role: 'Avaliação verificada · 5 estrelas no Google'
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
