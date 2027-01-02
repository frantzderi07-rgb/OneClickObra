import { useState } from 'react';

interface StepScenario {
  stepNumber: string;
  title: string;
  cardDesc: string;
  icon: string;
  badgeStatus: string;
  scenarioTitle: string;
  location: string;
  timeline: string;
  realDetails: string[];
  professionals?: ProfessionalExample[];
  stores?: StoreExample[];
  highlightMetric: string;
  ctaLabel: string;
  targetRoute: string;
}

interface ProfessionalExample {
  name: string;
  role: string;
  city: string;
  rating: string;
  completedJobs: number;
  responseTime: string;
  quotePreview: string;
  avatar: string;
}

interface StoreExample {
  name: string;
  city: string;
  rating: string;
  deliveryTime: string;
  sameProductList: string;
  totalPrice: string;
  badge?: string;
  image: string;
}

const SCENARIOS: Record<1 | 2 | 3, StepScenario> = {
  1: {
    stepNumber: 'PASSO 01',
    title: 'Cliente ou empresa solicita',
    cardDesc:
      'A necessidade da obra encontra o canal certo para buscar soluções e profissionais qualificados.',
    icon: '👤',
    badgeStatus: 'Pedido Publicado • Gratuito',
    scenarioTitle: 'Exemplo Real: Reforma estrutural e bater laje (45m²)',
    location: 'Andradina - SP / Três Lagoas - MS',
    timeline: 'Início previsto: Próxima segunda-feira',
    realDetails: [
      '📋 Descrição enviada: "Preciso de pedreiro ou equipe estrutural para levantar 6 colunas, vigas e bater laje residencial."',
      '💰 Orçamento estimado pelo cliente: R$ 4.500 a R$ 6.000 (mão de obra).',
      '⚡ Resultado na OneClickObra: 4 profissionais verificados notificados em menos de 10 minutos.',
    ],
    highlightMetric: 'Tempo médio para receber o 1º contato: 12 minutos',
    ctaLabel: 'Publicar minha obra agora →',
    targetRoute: 'contratar',
  },
  2: {
    stepNumber: 'PASSO 02',
    title: 'Profissional atende',
    cardDesc:
      'Talentos apresentam seu trabalho, recebem contatos diretos e transformam oportunidades em serviços.',
    icon: '👷',
    badgeStatus: '3 Profissionais Responderam • Verificados',
    scenarioTitle: 'Exemplo Real: 3 profissionais qualificados prontos para atender sua obra',
    location: 'Andradina - SP • Três Lagoas - MS • Ilha Solteira - SP',
    timeline: 'Propostas enviadas em até 15 minutos',
    realDetails: [],
    professionals: [
      {
        name: 'Carlos Mendes',
        role: 'Pedreiro Estrutural & Mestre de Obras',
        city: 'Andradina - SP',
        rating: '4.9 ★',
        completedJobs: 34,
        responseTime: 'Respondeu em 12 min',
        quotePreview: '"Faço caixaria, ferragem, colunas e concretagem da laje com contrato digital e garantia."',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
      },
      {
        name: 'Rafael Oliveira',
        role: 'Eletricista Residencial & Predial',
        city: 'Três Lagoas - MS',
        rating: '4.8 ★',
        completedJobs: 27,
        responseTime: 'Respondeu em 15 min',
        quotePreview: '"Instalação de conduítes na laje, quadro de distribuição e proteção elétrica completa."',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      },
      {
        name: 'Marcos Santos',
        role: 'Pintor & Acabamento Fino',
        city: 'Ilha Solteira - SP',
        rating: '5.0 ★',
        completedJobs: 41,
        responseTime: 'Respondeu em 18 min',
        quotePreview: '"Reboco fino, massa corrida, textura e pintura interna e externa com entrega limpa."',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
      },
    ],
    highlightMetric: 'Compare avaliações reais e feche direto sem comissão abusiva',
    ctaLabel: 'Cadastrar meu perfil profissional →',
    targetRoute: 'sou-profissional',
  },
  3: {
    stepNumber: 'PASSO 03',
    title: 'Loja parceira fornece',
    cardDesc:
      'Marcas e fornecedores aproximam materiais e equipamentos certos de quem está construindo.',
    icon: '🏪',
    badgeStatus: '3 Lojas Cadastradas • Mesmo Kit de Materiais',
    scenarioTitle: 'Comparação Real: Mesmo pedido cotado em 3 lojas parceiras da região',
    location: 'Andradina - SP • Três Lagoas - MS • Ilha Solteira - SP',
    timeline: 'Entrega programada em até 24h no canteiro',
    realDetails: [],
    stores: [
      {
        name: 'Casa do Construtor Andradina',
        city: 'Andradina - SP',
        rating: '4.9 ★',
        deliveryTime: 'Entrega hoje em até 4h • Frete Grátis',
        sameProductList: '35 sacos Cimento CP-II + 28 barras Ferro 3/8" + Areia + Brita 1',
        totalPrice: 'R$ 3.180,00',
        badge: 'Melhor Preço ✓',
        image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=700&q=85',
      },
      {
        name: 'Depósito Três Lagoas Materiais',
        city: 'Três Lagoas - MS',
        rating: '4.8 ★',
        deliveryTime: 'Entrega em 24h no canteiro',
        sameProductList: '35 sacos Cimento CP-II + 28 barras Ferro 3/8" + Areia + Brita 1',
        totalPrice: 'R$ 3.340,00',
        badge: 'Estoque Completo',
        image: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=700&q=85',
      },
      {
        name: 'Central da Obra Ilha Solteira',
        city: 'Ilha Solteira - SP',
        rating: '4.7 ★',
        deliveryTime: 'Entrega agendada • Parcela em 6x',
        sameProductList: '35 sacos Cimento CP-II + 28 barras Ferro 3/8" + Areia + Brita 1',
        totalPrice: 'R$ 3.410,00',
        badge: 'Parcelamento Fácil',
        image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=700&q=85',
      },
    ],
    highlightMetric: 'Economia real de até R$ 230,00 comparando as 3 lojas parceiras',
    ctaLabel: 'Cadastrar minha loja / solicitar materiais →',
    targetRoute: 'cadastro',
  },
};

interface HowItWorksInteractiveProps {
  onNavigate?: (route: string) => void;
}

export default function HowItWorksInteractive({ onNavigate }: HowItWorksInteractiveProps) {
  const [selectedStep, setSelectedStep] = useState<1 | 2 | 3>(3);
  const currentScenario = SCENARIOS[selectedStep];

  const handleAction = (route: string) => {
    if (onNavigate) {
      onNavigate(route);
    } else {
      window.location.hash = route;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8" aria-labelledby="how-it-works-title">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9E472A]">
          Um setor conectado
        </span>
        <h2 id="how-it-works-title" className="mt-2 text-2xl font-extrabold text-[#263026] sm:text-3xl">
          Como a OneClickObra funciona na prática
        </h2>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Clique em cada passo para ver um exemplo real de como a conexão acontece do pedido à entrega.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {([1, 2, 3] as const).map((stepNumber) => {
          const item = SCENARIOS[stepNumber];
          const isActive = selectedStep === stepNumber;

          return (
            <button
              key={stepNumber}
              type="button"
              onClick={() => setSelectedStep(stepNumber)}
              aria-pressed={isActive}
              className={`rounded-2xl border p-5 text-left transition-all ${
                isActive
                  ? '-translate-y-1 border-[#9E472A] bg-white shadow-lg'
                  : 'border-stone-200 bg-[#FFFDF9] hover:-translate-y-1 hover:border-[#9E472A]/50 hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`rounded-full px-3 py-1 text-xs font-extrabold ${isActive ? 'bg-[#9E472A] text-white' : 'border border-[#9E472A]/25 bg-white text-[#9E472A]'}`}>
                  {item.stepNumber}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F2EB] text-lg">
                  {item.icon}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-[#263026]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.cardDesc}</p>
              <span className={`mt-4 inline-block text-sm font-bold ${isActive ? 'text-[#9E472A]' : 'text-slate-500'}`}>
                {isActive ? 'Cenário selecionado' : 'Ver exemplo prático'} →
              </span>
            </button>
          );
        })}
      </div>

      <div key={selectedStep} className="mt-6 rounded-2xl border border-[#9E472A]/30 border-l-4 border-l-[#9E472A] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-[#F5F2EB] px-3 py-1 text-xs font-extrabold text-[#9E472A]">
            {currentScenario.badgeStatus}
          </span>
          <span className="text-xs font-semibold text-slate-500">{currentScenario.location} • {currentScenario.timeline}</span>
        </div>

        <h3 className="mt-4 text-xl font-extrabold text-[#263026]">{currentScenario.scenarioTitle}</h3>

        {currentScenario.professionals && (
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {currentScenario.professionals.map((professional) => (
              <article key={professional.name} className="overflow-hidden rounded-2xl border border-stone-200 bg-[#FFFDF9]">
                <div className="flex items-center gap-3 p-4">
                  <img
                    src={professional.avatar}
                    alt={professional.name}
                    className="h-16 w-16 rounded-full object-cover"
                  />
                  <div className="min-w-0">
                    <h4 className="font-extrabold text-[#263026]">{professional.name}</h4>
                    <p className="text-xs text-slate-600">{professional.role}</p>
                  </div>
                </div>
                <div className="border-t border-stone-200 px-4 py-3">
                  <p className="text-xs font-bold text-[#9E472A]">{professional.city}</p>
                  <p className="mt-1 text-sm font-bold text-[#263026]">{professional.rating} • {professional.completedJobs} obras</p>
                  <p className="mt-1 text-xs text-slate-600">{professional.responseTime}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">{professional.quotePreview}</p>
                  <button
                    type="button"
                    onClick={() => handleAction('sou-profissional')}
                    className="mt-4 w-full rounded-full border border-[#9E472A] px-4 py-2 text-sm font-bold text-[#9E472A] transition hover:bg-[#9E472A] hover:text-white"
                  >
                    Ver profissional →
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {currentScenario.stores && (
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {currentScenario.stores.map((store) => (
              <article key={store.name} className="overflow-hidden rounded-2xl border border-stone-200 bg-[#FFFDF9]">
                <div className="relative h-40">
                  <img src={store.image} alt={store.name} className="h-full w-full object-cover" />
                  {store.badge && (
                    <span className="absolute right-3 top-3 rounded-full bg-[#9E472A] px-3 py-1 text-xs font-extrabold text-white shadow">
                      {store.badge}
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <h4 className="font-extrabold text-[#263026]">{store.name}</h4>
                  <p className="mt-1 text-xs font-bold text-[#9E472A]">{store.city} • {store.rating}</p>
                  <p className="mt-3 text-sm font-extrabold text-[#166534]">{store.totalPrice}</p>
                  <p className="mt-2 text-xs font-semibold text-slate-700">{store.deliveryTime}</p>
                  <p className="mt-3 rounded-xl bg-white p-3 text-xs leading-relaxed text-slate-600">
                    <span className="font-bold text-[#263026]">Mesmo kit:</span> {store.sameProductList}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleAction(store.badge === 'Melhor Preço ✓' ? 'contratar' : 'cadastro')}
                    className="mt-4 w-full rounded-full bg-[#6E7F6B] px-4 py-2.5 text-sm font-bold text-[#0B1917] transition hover:bg-[#4A5848]"
                  >
                    {store.badge === 'Melhor Preço ✓' ? 'Contratar loja →' : 'Solicitar cotação →'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        <ul className="mt-4 space-y-2">
          {currentScenario.realDetails.map((detail) => (
            <li key={detail} className="rounded-xl border border-black/5 bg-[#FFFDF9] px-4 py-3 text-sm leading-relaxed text-[#263026]">
              {detail}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4">
          <span className="rounded-full bg-green-100 px-3 py-1.5 text-sm font-bold text-green-800">
            {currentScenario.highlightMetric}
          </span>
          <button
            type="button"
            onClick={() => handleAction(currentScenario.targetRoute)}
            className="rounded-full bg-[#6E7F6B] px-5 py-3 text-sm font-bold text-[#0B1917] transition hover:bg-[#4A5848]"
          >
            {currentScenario.ctaLabel}
          </button>
        </div>
      </div>
    </section>
  );
}
