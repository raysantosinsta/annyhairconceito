export type ServiceCategory = 'todos' | 'loiros' | 'alisamentos' | 'tratamentos';

export interface LengthTier {
  label: string;
  bookingValue: string;
  price: string;
}

export interface ServiceItem {
  id: string;
  category: Exclude<ServiceCategory, 'todos'>;
  kicker: string;
  kickerTone: 'secondary' | 'muted';
  title: string;
  priceSummaryLines: [string, string];
  description: string;
  tiers: LengthTier[];
  footerNote: string;
  footerNoteTone: 'secondary' | 'muted';
  ctaLabel: string;
  bookingServiceValue: string;
  featured?: boolean;
  fullWidth?: boolean;
  whatsappMessage: string;
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  imageUrl: string;
  alt: string;
  bookingServiceValue: string;
  details: string[];
}

export interface TestimonialItem {
  id: string;
  initials: string;
  name: string;
  service: string;
  quote: string;
  rating: number;
}

export const WHATSAPP_PHONE = '5585997697005';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export const SALON_IMAGES = {
  heroBlonde:
    'https://lh3.googleusercontent.com/aida/ALJJyrDfM-yuMs_aFgV5OahUsNmsve-b1X4FsxW3Nrmqc7qv5DpGVnQNW6QvBNncN0bs-F3K003BkWDPIQtEOkzMaLFnUqVH5kltwSdHZPgU97KY77i51ukzVXx80E_okluRsNBJ27IkhFhpJJCaIpppBI9GS-cbLM78YKdwTumtvwBcbpIPnJkpHYeFEIzzM1hcXWZNdIzZ7pAIGo16xoxGxazv0EqCsq1FSIcl-ts9KlkxK3n04MY66va7-FSBZD0',
  beforeAfterBlonde:
    'https://lh3.googleusercontent.com/aida/ALJJyrDT_QZinLW8H-TY1BQ3NIl8yYCHoPlfv3giLQACI4RH2VCOx7FxR1Fdt070GQhaGP8Ec_yEWLnxxidYjZA8upyMWnxLyl8Nx__keFFZOjqcMTR4sVMxWgTmDEbYzzlDCzAabf3j6ksploosq4eVT9eyL59qUJH6zjQixlaLU8XC_F6odNYa1FuBdDkmzyCstWA0-2VkpUYlnB7d-a8LXg9ZlaTcqziB4evB-pYsr7P_7ngYieYEnZLn7dqqX74',
  beforeAfterStraight:
    'https://lh3.googleusercontent.com/aida/ALJJyrASOBCQZfHFoRwoF9yQT_2j8U5wxX4WoDtcK-7i7yvEi9bwORGg6AYnwoTX60bCNttms_MnzC8crUJEp8W9zjxZkN-GCguKISGTe9aVaxIT05HJIZttD7ZYbPUasstXeY_6kxZsRp2LsSCQxVjdov4ngmqIGn9RhmA1_4Gpp5INsWi6oJhvdYp8pRO7cUDxsCemjgjDP8Mhui_bl0OC-Q_Msn8cIoZLuxiJTr2YgrUA3dpzpS-MjgTgfOxSoIKqug',
  beforeAfterColor:
    'https://lh3.googleusercontent.com/aida/ALJJyrDc-fyqaAUXjMlPREB0LDZMet3RVVmkKDyH5Uux0kbkWIXDY02lr_4L5WoX1cRuydY7jUYxlXOxyNznbH3o9r3SszW4YTjrZt52VlTjhLeeBHrG52fNbT-dtxor8bWgYZ_XUrF2mMUxVCknz6d3s7VPO5Y-tIIwfzwBsBu0o0FD2SqgO9vfTynbdI1sfTtn4khaH3Cao6uM41746RQ8dItOyIOuHNRHhX02ykNTA2DU0EQWrj8f44-Ae4YnNA',
  productsGlowHair:
    'https://lh3.googleusercontent.com/aida/ALJJyrCjkny8-UQGcI1_hSwraKkzhcLoxndtleqMx2DFlmqxhiLTwalFfzLkWJqrfglFHS7SG60RnD4nMROqBciUkfDe_b1WtyvhKHD5zEggK6fBcIGNDDlO1JJlYLUZT4IoofKrPT5Qg13UxBOlGSr-RM54veQbVLUAL_0zHMkJSJDkRUXMTMBCZamejJXqsTlcPmcUyLhpARZzfut1xORj0jiWn4QdNdQtGF_NF5-9cJ5mo4GjfMqOmpir5V7VKw',
  trainingMasterclass:
    'https://lh3.googleusercontent.com/aida/ALJJyrAftpywVdozSI90QRSxBBQQzdq4iJ8EvdHv4eYnCDvRdO-ZhKCa9-TCbF4RMvRpgfCh5RHQVy5cOzVUSvAD6evUZhCju6ipoMZGuOL2guWq-D7mPcl0bincfqiUomcHqAhskJvHoY3lyl0iTM7JcoEKm-rCqeh6fBK7UyjhQEloxyVwfETlHU12TZ8lTzHC39MGHe2pyjj5g8azl8za9qlakW7vdJEcaTOE43paMVeoxxKmtkChO1298BxTlNs',
  annePortrait:
    'https://lh3.googleusercontent.com/aida/ALJJyrAO5pSD0JZU23lhMEcFDlNlxdYMHv9Xfs69G4g_wNBa75hLzxrl0yhuj4JttWSBk-VXHHUCAQBjgKRwtGV6OBv4CNPldNrSqLVyj5YVJu0iD0_CJOIg3YgR6MwpYFk9r2HELPxIX2jba6mxRuvQJYuCyvqE1d_IMScdFpMrOro1XZKFb9V7Bd_Qta7e820FSaWKkdHn43m5pzUonO0lYaVzfi9AxoUunl50L3GopufRmIxAVtK3AQ',
} as const;

export const SERVICE_FILTERS: { id: ServiceCategory; label: string }[] = [
  { id: 'todos', label: 'Todos (5)' },
  { id: 'loiros', label: 'Loiros' },
  { id: 'alisamentos', label: 'Alisamentos' },
  { id: 'tratamentos', label: 'Cor & Botox' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'loiros-mechas',
    category: 'loiros',
    kicker: 'Mais procurado',
    kickerTone: 'secondary',
    title: 'Loiros e Mechas',
    priceSummaryLines: ['A partir de', 'R$ 400,00'],
    description: 'Inclui teste de mecha, reposição de colágeno e finalização.',
    tiers: [
      { label: 'Curto', bookingValue: 'Pequeno / Curto', price: 'R$ 400' },
      { label: 'Médio', bookingValue: 'Médio', price: 'R$ 500' },
      { label: 'Longo', bookingValue: 'Grande / Longo', price: 'R$ 600' },
      { label: 'Extra', bookingValue: 'Extra Longo', price: 'R$ 700' },
    ],
    footerNote: 'Entrada de 50%',
    footerNoteTone: 'secondary',
    ctaLabel: 'Agendar mechas',
    bookingServiceValue: 'Loiros e Mechas (sinal de 50%)',
    featured: true,
    whatsappMessage: 'Olá Anne! Quero agendar Loiros e Mechas.',
  },
  {
    id: 'alisamento-organica',
    category: 'alisamentos',
    kicker: 'Linha Glow Hair',
    kickerTone: 'muted',
    title: 'Alisamento Orgânica',
    priceSummaryLines: ['R$ 140,00', 'a R$ 200,00'],
    description: 'Liso perfeito, redução de volume e fios alinhados com brilho espelhado.',
    tiers: [
      { label: 'Pequeno', bookingValue: 'Pequeno / Curto', price: 'R$ 140' },
      { label: 'Médio', bookingValue: 'Médio', price: 'R$ 150' },
      { label: 'Grande', bookingValue: 'Grande / Longo', price: 'R$ 160' },
      { label: 'Extra', bookingValue: 'Extra Longo', price: 'R$ 180-200' },
    ],
    footerNote: 'Sem formol',
    footerNoteTone: 'muted',
    ctaLabel: 'Agendar liso',
    bookingServiceValue: 'Alisamento Glow Hair Orgânica',
    whatsappMessage: 'Olá Anne! Quero agendar Alisamento Glow Hair Orgânica.',
  },
  {
    id: 'alisamento-inteligente',
    category: 'alisamentos',
    kicker: 'Linha Glow Hair',
    kickerTone: 'muted',
    title: 'Alisamento Inteligente',
    priceSummaryLines: ['R$ 120,00', 'a R$ 160,00'],
    description: 'Indicado para cabelos loiros, coloridos ou com química que buscam disciplina e maciez.',
    tiers: [
      { label: 'Pequeno', bookingValue: 'Pequeno / Curto', price: 'R$ 120' },
      { label: 'Médio', bookingValue: 'Médio', price: 'R$ 140' },
      { label: 'Grande', bookingValue: 'Grande / Longo', price: 'R$ 150' },
      { label: 'Extra', bookingValue: 'Extra Longo', price: 'R$ 160' },
    ],
    footerNote: 'Todos os fios',
    footerNoteTone: 'muted',
    ctaLabel: 'Agendar inteligente',
    bookingServiceValue: 'Alisamento Glow Hair Inteligente',
    whatsappMessage: 'Olá Anne! Quero agendar Alisamento Glow Hair Inteligente.',
  },
  {
    id: 'coloracao',
    category: 'tratamentos',
    kicker: 'Cor & Brilho',
    kickerTone: 'muted',
    title: 'Coloração',
    priceSummaryLines: ['A partir de', 'R$ 90,00'],
    description: 'Cor intensa e uniforme; todas as colorações incluem tratamento pós-cor.',
    tiers: [
      { label: 'Pequeno', bookingValue: 'Pequeno / Curto', price: 'R$ 90' },
      { label: 'Médio', bookingValue: 'Médio', price: 'R$ 100' },
      { label: 'Grande', bookingValue: 'Grande / Longo', price: 'R$ 140' },
      { label: 'Extra', bookingValue: 'Extra Longo', price: 'R$ 180' },
    ],
    footerNote: 'Pós-cor incluso',
    footerNoteTone: 'muted',
    ctaLabel: 'Agendar coloração',
    bookingServiceValue: 'Coloração',
    whatsappMessage: 'Olá Anne! Quero agendar Coloração.',
  },
  {
    id: 'botox-reducao',
    category: 'tratamentos',
    kicker: 'Preço Único',
    kickerTone: 'secondary',
    title: 'Botox Redução Capilar',
    priceSummaryLines: ['Apenas', 'R$ 100,00'],
    description:
      'Hidratação profunda, redução de volume, brilho intenso e fios alinhados com zero volume indesejado.',
    tiers: [],
    footerNote: 'Todos os tamanhos',
    footerNoteTone: 'muted',
    ctaLabel: 'Agendar botox',
    bookingServiceValue: 'Botox Redução Capilar',
    fullWidth: true,
    whatsappMessage: 'Olá Anne! Quero agendar Botox Redução Capilar.',
  },
];

export const BEFORE_AFTER_ITEMS: BeforeAfterItem[] = [
  {
    id: 'correcao-loiro',
    title: 'Correção de Loiro',
    tag: 'Mechas',
    description: 'Remoção de manchas e iluminação uniforme com reposição de colágeno.',
    imageUrl: SALON_IMAGES.beforeAfterBlonde,
    alt: 'Transformação de antes e depois em loiro iluminado sem resíduos escuros',
    bookingServiceValue: 'Loiros e Mechas (sinal de 50%)',
    details: [
      'Teste de mecha prévio para preservar a elasticidade dos fios',
      'Neutralização de manchas antigas e transição suave da raiz',
      'Reposição de colágeno e finalização com brilho intenso',
    ],
  },
  {
    id: 'liso-espelhado',
    title: 'Liso Espelhado',
    tag: 'Glow Hair',
    description: 'Alinhamento imediato com balanço natural e proteção da fibra capilar.',
    imageUrl: SALON_IMAGES.beforeAfterStraight,
    alt: 'Transformação de antes e depois com liso espelhado Glow Hair Orgânica',
    bookingServiceValue: 'Alisamento Glow Hair Orgânica',
    details: [
      'Fórmula orgânica sem formol desenvolvida pela linha Glow Hair',
      'Redução de frizz e volume mantendo movimento leve nos fios',
      'Selagem térmica com acabamento espelhado desde o primeiro dia',
    ],
  },
  {
    id: 'cor-brilho',
    title: 'Cor & Brilho Intenso',
    tag: 'Coloração',
    description: 'Cobertura uniforme com tratamento pós-cor e selagem das cutículas.',
    imageUrl: SALON_IMAGES.beforeAfterColor,
    alt: 'Transformação de antes e depois com coloração e tratamento pós-cor',
    bookingServiceValue: 'Coloração',
    details: [
      'Cobertura homogênea da raiz às pontas com pigmentação luminosa',
      'Protocolo pós-cor incluso para equilibrar o pH dos fios',
      'Maciez prolongada e proteção contra desbotamento precoce',
    ],
  },
];

export interface GlowHairProduct {
  id: string;
  name: string;
  line: string;
  benefit: string;
  description: string;
  imageUrl: string;
  alt: string;
  whatsappMessage: string;
}

export const GLOW_HAIR_PRODUCTS: GlowHairProduct[] = [
  {
    id: 'glow-hair-organica',
    name: 'Glow Hair Orgânica',
    line: 'Alinhamento Profissional · Sem formol',
    benefit: 'Liso espelhado duradouro',
    description:
      'Redução de volume com brilho espelhado e maciez intensa para uso profissional ou manutenção autorizada.',
    imageUrl: '/src/assets/images/glow_hair_organica_1796861969451.jpg',
    alt: 'Frasco Glow Hair Orgânica Anne Cosméticos para alinhamento capilar sem formol',
    whatsappMessage:
      'Olá Anne! Quero saber mais e comprar o produto Glow Hair Orgânica.',
  },
  {
    id: 'glow-hair-inteligente',
    name: 'Glow Hair Inteligente',
    line: 'Alinhamento Suave · Loiros e Químicas',
    benefit: 'Disciplina sem pesar os fios',
    description:
      'Desenvolvida especialmente para cabelos loiros, coloridos ou com química que precisam de controle de frizz.',
    imageUrl: '/src/assets/images/glow_hair_inteligente_1796861970006.jpg',
    alt: 'Frasco Glow Hair Inteligente Anne Cosméticos para cabelos loiros e coloridos',
    whatsappMessage:
      'Olá Anne! Quero saber mais e comprar o produto Glow Hair Inteligente.',
  },
  {
    id: 'kit-cronograma-capilar',
    name: 'Kit Cronograma Capilar',
    line: 'Tratamento Completo · 3 Etapas',
    benefit: 'Hidratação, nutrição e reconstrução',
    description:
      'Trio de máscaras para repor água, lipídios e massa capilar entre as visitas ao salão.',
    imageUrl: '/src/assets/images/glow_hair_cronograma_1796861970489.jpg',
    alt: 'Kit Cronograma Capilar Anne Cosméticos com três máscaras de tratamento',
    whatsappMessage:
      'Olá Anne! Quero comprar o Kit Cronograma Capilar da linha Glow Hair.',
  },
  {
    id: 'glow-protect-serum',
    name: 'Glow Protect & Sérum 30ml',
    line: 'Finalização · Proteção Térmica',
    benefit: 'Escudo contra calor e antifrizz',
    description:
      'Protege os fios do secador e chapinha enquanto sela pontas duplas com toque leve e luminoso.',
    imageUrl: '/src/assets/images/glow_hair_serum_1796861969782.jpg',
    alt: 'Dupla Glow Protect protetor térmico e Sérum 30ml Anne Cosméticos',
    whatsappMessage:
      'Olá Anne! Quero comprar o Glow Protect e Sérum 30ml da linha Glow Hair.',
  },
  {
    id: 'linha-completa-glow-hair',
    name: 'Linha Completa Glow Hair',
    line: 'Anne Cosméticos · Rotina em Casa',
    benefit: 'Combo personalizado',
    description:
      'Monte seu combo completo com indicação direta da Anne para o seu tipo de fio e procedimento.',
    imageUrl: SALON_IMAGES.productsGlowHair,
    alt: 'Linha completa de produtos Anne Cosméticos Glow Hair',
    whatsappMessage:
      'Olá Anne! Quero ajuda para escolher o combo completo da linha Glow Hair.',
  },
];

export const PRODUCT_HIGHLIGHTS = [
  {
    title: 'Glow Hair Orgânica & Inteligente:',
    detail: 'alinhamento profissional',
  },
  {
    title: 'Kit Cronograma Capilar:',
    detail: 'hidratação, nutrição e reconstrução',
  },
  {
    title: 'Glow Protect & Sérum 30ml:',
    detail: 'proteção térmica e antifrizz',
  },
];

export const ABOUT_PILLARS = [
  {
    title: 'Luxo Acessível',
    description: 'Padrão editorial sem mistério nos valores.',
  },
  {
    title: 'Saúde Capilar',
    description: 'Teste de mecha e proteção em cada etapa.',
  },
  {
    title: 'Método Próprio',
    description: 'Fórmulas Glow Hair e ensino na prática.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'camila-ferreira',
    initials: 'CF',
    name: 'Camila Ferreira',
    service: 'Mechas',
    quote:
      '"Fiz minhas mechas com a Anne depois de tentar tirar resíduo escuro em outros lugares. O cabelo ficou intacto e super iluminado."',
    rating: 5,
  },
  {
    id: 'juliana-moura',
    initials: 'JM',
    name: 'Juliana Moura',
    service: 'Glow Hair',
    quote:
      '"O liso da Glow Hair Orgânica dura meses e não deixa o cabelo pesado. Já levei o Sérum também para manter em casa."',
    rating: 5,
  },
  {
    id: 'larissa-costa',
    initials: 'LC',
    name: 'Larissa Costa',
    service: 'Botox Capilar',
    quote:
      '"Atendimento pontual, ambiente acolhedor e preço justo desde o primeiro contato no WhatsApp."',
    rating: 5,
  },
];

export const BOOKING_SERVICE_OPTIONS = [
  { value: 'Loiros e Mechas (sinal de 50%)', label: 'Loiros e Mechas (sinal de 50%)' },
  { value: 'Alisamento Glow Hair Orgânica', label: 'Alisamento Glow Hair Orgânica' },
  { value: 'Alisamento Glow Hair Inteligente', label: 'Alisamento Glow Hair Inteligente' },
  { value: 'Coloração', label: 'Coloração (a partir de R$ 90)' },
  { value: 'Botox Redução Capilar', label: 'Botox Redução Capilar (R$ 100)' },
  { value: 'Treinamento VIP', label: 'Treinamento VIP com a Anne' },
];

export const BOOKING_LENGTH_OPTIONS = [
  { value: 'Pequeno / Curto', label: 'Pequeno / Curto' },
  { value: 'Médio', label: 'Médio' },
  { value: 'Grande / Longo', label: 'Grande / Longo' },
  { value: 'Extra Longo', label: 'Extra Longo' },
];

export const BOOKING_SHIFT_OPTIONS = [
  { value: 'Manhã (09h às 12h)', label: 'Manhã (09h às 12h)' },
  { value: 'Tarde (13h às 19h)', label: 'Tarde (13h às 19h)' },
  { value: 'Qualquer horário disponível', label: 'Qualquer horário disponível' },
];
