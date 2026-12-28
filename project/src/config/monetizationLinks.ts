/**
 * Configuração centralizada de links de monetização e afiliação.
 * Preencha com os URLs reais assim que as ferramentas estiverem disponíveis.
 */

export const MERCADOPAGO_PRO_CHECKOUT_URL = 'https://mercadopago.com.br';
export const KIWIFY_CHECKOUT_URL = 'https://kiwify.app';
export const STRIPE_CHECKOUT_URL = 'https://stripe.com';
export const HOTMART_CHECKOUT_URL = 'https://hotmart.com';
export const EDUZZ_CHECKOUT_URL = 'https://eduzz.com';
export const UDEMY_CHECKOUT_URL = 'https://udemy.com';
export const AMAZON_AFFILIATE_URL = 'https://amazon.com.br';
export const MERCADOLIVRE_AFFILIATE_URL = 'https://mercadolivre.com.br';

export const MONETIZATION_LINKS = {
  kiwify: KIWIFY_CHECKOUT_URL,
  hotmart: HOTMART_CHECKOUT_URL,
  mercadoPago: MERCADOPAGO_PRO_CHECKOUT_URL,
  eduzz: EDUZZ_CHECKOUT_URL,
  udemy: UDEMY_CHECKOUT_URL,
  stripe: STRIPE_CHECKOUT_URL,
  amazon: AMAZON_AFFILIATE_URL,
  mercadoLivre: MERCADOLIVRE_AFFILIATE_URL,
};

export const AFFILIATE_LINKS: Record<string, string> = {
  'NR-10': EDUZZ_CHECKOUT_URL,
  'NR-35': MERCADOLIVRE_AFFILIATE_URL,
  'Planejamento e Gestão de Obra': HOTMART_CHECKOUT_URL,
};

export interface MonetizationLinkItem {
  id: string;
  name: string;
  platform: 'Kiwify' | 'Mercado Pago' | 'Stripe' | 'Hotmart' | 'Eduzz' | 'Udemy' | 'Amazon' | 'Mercado Livre Afiliados';
  url: string;
  description: string;
  price?: string;
  badge?: string;
}

export interface MonetizationCategory {
  id: string;
  title: string;
  subtitle: string;
  platforms: string[];
  items: MonetizationLinkItem[];
}

export const MONETIZATION_CATEGORIES: MonetizationCategory[] = [
  {
    id: 'planilhas-ferramentas',
    title: 'Ferramentas e Planilhas OneClickObra',
    subtitle: 'Planilhas prontas de orçamento, diário de obra e controle de custos (Kiwify / Mercado Pago / Stripe)',
    platforms: ['Kiwify', 'Mercado Pago', 'Stripe'],
    items: [
      {
        id: 'planilha-orcamento',
        name: 'Planilha Mestre de Orçamento e BDI',
        platform: 'Kiwify',
        url: MONETIZATION_LINKS.kiwify,
        description: 'Composição automática de custos diretos e indiretos, cálculo de BDI e resumo para cliente.',
        price: 'R$ 47,00',
        badge: 'Mais Vendido',
      },
      {
        id: 'assinatura-pro-mp',
        name: 'Plano Profissional OneClickObra Pro',
        platform: 'Mercado Pago',
        url: MONETIZATION_LINKS.mercadoPago,
        description: 'Acesso às ferramentas avançadas de gestão e relatórios completos em PDF.',
        price: 'R$ 29,90/mês',
        badge: 'Recomendado',
      },
      {
        id: 'kit-gestao-stripe',
        name: 'Kit Completo de Gestão de Canteiro',
        platform: 'Stripe',
        url: MONETIZATION_LINKS.stripe,
        description: 'Pacote com modelos contratuais, checklists de fiscalização e cronograma físico-financeiro.',
        price: 'R$ 97,00',
        badge: 'Completo',
      },
    ],
  },
  {
    id: 'cursos-certificado',
    title: 'Cursos com Certificado',
    subtitle: 'Capacitações técnicas e normas da construção civil (Hotmart / Eduzz / Udemy)',
    platforms: ['Hotmart', 'Eduzz', 'Udemy'],
    items: [
      {
        id: 'curso-planejamento',
        name: 'Curso de Gestão e Planejamento de Obras',
        platform: 'Hotmart',
        url: MONETIZATION_LINKS.hotmart,
        description: 'Aprenda cronogramas, controle de insumos e gestão de canteiro com certificado reconhecido.',
        price: 'R$ 197,00',
        badge: 'Certificado',
      },
      {
        id: 'curso-nr10',
        name: 'Curso de Segurança em Instalações Elétricas (NR-10)',
        platform: 'Eduzz',
        url: MONETIZATION_LINKS.eduzz,
        description: 'Treinamento completo das normas técnicas de segurança elétrica com selo de aprovação.',
        price: 'R$ 147,00',
        badge: 'Norma Técnica',
      },
      {
        id: 'curso-projetos-udemy',
        name: 'Leitura e Interpretação de Projetos de Construção',
        platform: 'Udemy',
        url: MONETIZATION_LINKS.udemy,
        description: 'Curso prático para leitura de projetos arquitetônicos, estruturais e hidráulicos.',
        price: 'R$ 89,90',
        badge: 'Iniciante ao Avançado',
      },
    ],
  },
  {
    id: 'epis-ferramentas',
    title: 'EPIs e Ferramentas Recomendadas',
    subtitle: 'Equipamentos de proteção individual e ferramentas profissionais (Amazon / Mercado Livre Afiliados)',
    platforms: ['Amazon', 'Mercado Livre Afiliados'],
    items: [
      {
        id: 'epi-kit-amazon',
        name: 'Kit de Proteção Individual (EPI Completo NR-18)',
        platform: 'Amazon',
        url: MONETIZATION_LINKS.amazon,
        description: 'Capacete com jugular, óculos de proteção, protetor auricular e luvas de alta resistência.',
        price: 'R$ 129,90',
        badge: 'Segurança',
      },
      {
        id: 'cinto-nr35-ml',
        name: 'Cinto Paraquedista NR-35 com Talabarte Duplo em Y',
        platform: 'Mercado Livre Afiliados',
        url: MONETIZATION_LINKS.mercadoLivre,
        description: 'Cinto de segurança reforçado para trabalho em altura com selo de conformidade INMETRO.',
        price: 'R$ 189,00',
        badge: 'NR-35',
      },
      {
        id: 'trena-laser-amazon',
        name: 'Trena Laser Digital de Precisão 40m',
        platform: 'Amazon',
        url: MONETIZATION_LINKS.amazon,
        description: 'Medição rápida de ambientes para elaboração ágil de orçamentos no canteiro.',
        price: 'R$ 159,00',
        badge: 'Tecnologia',
      },
    ],
  },
];

