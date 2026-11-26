export interface CultivationPrinciple {
  readonly num: string;
  readonly title: string;
  readonly body: string;
}

export interface EnvironmentRow {
  readonly ambiente: string;
  readonly luz: string;
  readonly rega: string;
  readonly indicadas: string;
}

export interface CollectionOffer {
  readonly kind: string;
  readonly title: string;
  readonly priceLead: string;
  readonly priceValue: string;
  readonly items: readonly string[];
  readonly whatsappMessage: string;
  readonly featured?: boolean;
}

export interface ProcessStep {
  readonly step: string;
  readonly title: string;
  readonly description: string;
}

export const PRINCIPIOS_CULTIVO: readonly CultivationPrinciple[] = [
  {
    num: 'I',
    title: 'Luz natural na medida',
    body: 'Suculentas raras e cactos pedem quatro a seis horas de sol suave ou muita claridade para manter rosetas compactas e coloração intensa.'
  },
  {
    num: 'II',
    title: 'Substrato realmente drenável',
    body: 'Usamos casca de arroz carbonizada, carvão triturado, perlita e pedriscos para a água escorrer rápido sem sufocar as raízes.'
  },
  {
    num: 'III',
    title: 'Rega só no substrato seco',
    body: 'Molhe apenas quando o solo estiver totalmente seco até o fundo do vaso, adaptando o intervalo conforme a estação e o vento.'
  }
];

export const TABELA_AMBIENTES: readonly EnvironmentRow[] = [
  {
    ambiente: 'Sol pleno (4h a 6h/dia)',
    luz: 'Quintais, muros e varandas abertas',
    rega: 'A cada 7 a 10 dias no verão',
    indicadas: 'Cactos raros, Rosa do Deserto, Agave e Echeverias de sol'
  },
  {
    ambiente: 'Meia-sombra luminosa',
    luz: 'Varandas cobertas e sol da manhã',
    rega: 'A cada 10 a 14 dias',
    indicadas: 'Echeverias importadas, Colar de Pérolas e Chifre de Veado'
  },
  {
    ambiente: 'Interno bem iluminado',
    luz: 'Próximo a janelas claras sem sol direto forte',
    rega: 'A cada 15 dias com pouca água',
    indicadas: 'Mini Jardim na Taça, Haworthia, Orquídeas e Urban Jungle'
  }
];

export const COLECOES: readonly CollectionOffer[] = [
  {
    kind: 'Para colecionadores',
    title: 'Raras & Importadas',
    priceLead: 'novidades toda semana',
    priceValue: 'Mudas selecionadas',
    items: [
      'Cactos e suculentas raras e importadas',
      'Echeverias exóticas, Rosas do Deserto e Orquídeas',
      'Chifre de Veado e folhagens Urban Jungle',
      'Substratos prontos: perlita, carvão e casca de arroz',
      'Preços acessíveis com orientação de cultivo'
    ],
    whatsappMessage: 'Olá, Elizangela! Quero ver as novidades da semana em suculentas raras e cactos.'
  },
  {
    kind: 'Mais procurado',
    title: 'Mini Jardins & Taças',
    priceLead: 'montagem artesanal',
    priceValue: 'Sob medida',
    featured: true,
    items: [
      'Mini Jardim em Vaso de Cerâmica personalizado',
      'Mini Jardim na Taça em vidro com camadas visíveis',
      'Cuias pendentes e arranjos prontos para presente',
      'Acabamento limpo com pedriscos e drenagem técnica',
      'Entrega cuidadosa ou retirada em Santa Eugênia II'
    ],
    whatsappMessage: 'Olá! Gostaria de encomendar um Mini Jardim na Taça ou em Vaso de Cerâmica.'
  },
  {
    kind: 'Datas especiais & loja',
    title: 'Lembrancinhas & Insumos',
    priceLead: 'eventos e cultivo',
    priceValue: 'Sob consulta',
    items: [
      'Lembrancinhas vivas para Dia das Mães e casamentos',
      'Brindes personalizados em vasos para empresas',
      'Vasos variados, cuias e cachepôs decorativos',
      'Fertilizantes, adubos, pedriscos e perlita',
      'Atendimento presencial e vendas online WhatsApp'
    ],
    whatsappMessage: 'Olá! Preciso de orçamento de lembrancinhas personalizadas ou vasos e substratos.'
  }
];

export const ETAPAS_PROCESSO: readonly ProcessStep[] = [
  {
    step: '01',
    title: 'Conversa direta no WhatsApp',
    description: 'Você conta se busca uma suculenta rara de coleção, um Mini Jardim na Taça, lembrancinhas ou substratos.'
  },
  {
    step: '02',
    title: 'Orientação sobre seu espaço',
    description: 'A Elizangela ajuda a escolher espécies ideais para a luz da sua casa, varanda ou jardim.'
  },
  {
    step: '03',
    title: 'Fotos das novidades da semana',
    description: 'Toda semana chegam exemplares novos; enviamos fotos reais para você escolher suas mudas e vasos.'
  },
  {
    step: '04',
    title: 'Montagem artesanal com técnica',
    description: 'Preparamos os arranjos com casca de arroz carbonizada, carvão triturado, perlita e pedriscos.'
  },
  {
    step: '05',
    title: 'Retirada em Santa Eugênia II ou entrega',
    description: 'Visite a R. José de Castro Teixeira, 194 com acesso para cadeira de rodas ou receba em Lagoa da Prata.'
  },
  {
    step: '06',
    title: 'Suporte pós-compra no cultivo',
    description: 'Ficou com dúvida sobre rega, adubação ou replantio? Nossa equipe orienta cada etapa pelo WhatsApp.'
  }
];
