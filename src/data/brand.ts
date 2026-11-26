export interface ScheduleRule {
  readonly label: string;
  readonly hours: string;
  readonly modality: string;
  readonly daysOfWeek: readonly string[];
  readonly opens: string;
  readonly closes: string;
}

export const BRAND = {
  name: 'Meu Jardim',
  subtitle: 'Cactos, Suculentas e Afins',
  fullName: 'Meu Jardim Cactos e Suculentas',
  founder: 'Elizangela',
  founderRole: 'Curadoria de Cactos e Suculentas Raras e Importadas',
  tagline: 'Especialistas em cactos e suculentas raras e importadas, arranjos artesanais e lembrancinhas em Lagoa da Prata.',
  siteUrl: 'https://newmeujardimcactoseesuculentas.pages.dev',
  whatsappPrimary: '5537999468761',
  phoneDisplay: '(37) 99946-8761',
  instagramHandle: '@meujardim.cactosesuculentas',
  instagramUrl: 'https://www.instagram.com/meujardim.cactosesuculentas/',
  googleMapsUrl:
    'https://www.google.com/maps/place/Meu+Jardim+-+Cactos+e+Suculentas/@-20.0140199,-45.5347005,17z/data=!3m1!4b1!4m6!3m5!1s0x94b3799026e64e77:0xd03471163b1eb199!8m2!3d-20.0140199!4d-45.5347005!16s%2Fg%2F11qqr32xn8',
  googleSearchUrl: 'https://www.google.com/search?kgmid=/g/11qqr32xn8',
  address: {
    street: 'R. José de Castro Teixeira, 194',
    neighborhood: 'Santa Eugênia II',
    city: 'Lagoa da Prata',
    state: 'MG',
    postalCode: '35593-168',
    country: 'BR',
    full: 'R. José de Castro Teixeira, 194 · Santa Eugênia II · Lagoa da Prata, MG · CEP 35593-168',
    accessibility: 'Entrada com acessibilidade para pessoas em cadeira de rodas'
  },
  geo: {
    latitude: -20.0140199,
    longitude: -45.5347005
  },
  rating: {
    value: '4.9',
    best: '5',
    count: '18'
  },
  publishedIso: '2026-11-26T09:00:00-03:00',
  updatedIso: '2026-11-26T11:20:00-03:00',
  updatedDisplay: '26 de novembro de 2026',
  defaultWhatsappMessage:
    'Olá, Elizangela! Vim pelo site do Meu Jardim Cactos e Suculentas e gostaria de ver as novidades.',
  schedule: [
    {
      label: 'Segunda a sexta',
      hours: '09:00 às 18:30',
      modality: 'Loja aberta e vendas online',
      daysOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:30'
    },
    {
      label: 'Sábado',
      hours: '09:00 às 18:00',
      modality: 'Atendimento presencial e entregas',
      daysOfWeek: ['Saturday'],
      opens: '09:00',
      closes: '18:00'
    }
  ] satisfies readonly ScheduleRule[]
} as const;
