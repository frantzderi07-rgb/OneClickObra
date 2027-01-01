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
  highlightMetric: string;
  ctaLabel: string;
  targetRoute: string;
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
    badgeStatus: 'Proposta Enviada • Profissional Verificado',
    scenarioTitle: 'Exemplo Real: Carlos Mendes — Pedreiro Estrutural & Mestre de Obras',
    location: 'Três Lagoas - MS / Andradina - SP',
    timeline: 'Resposta enviada em 15 minutos',
    realDetails: [
      '⭐ Avaliação verificada: 4.9 / 5.0 (34 obras concluídas com fotos reais no portfólio).',
      '📄 Proposta enviada: "Faço a caixaria, ferragem, concretagem da laje e escoramento completo com contrato digital e garantia."',
      '🤝 Fechamento direto: Cliente e profissional combinam visita técnica sem intermediários cobrando comissão.',
    ],
    highlightMetric: 'Taxa de aprovação com portfólio completo: +78%',
    ctaLabel: 'Cadastrar meu perfil profissional →',
    targetRoute: 'sou-profissional',
  },
  3: {
    stepNumber: 'PASSO 03',
    title: 'Loja parceira fornece',
    cardDesc:
      'Marcas e fornecedores aproximam materiais e equipamentos certos de quem está construindo.',
    icon: '🏪',
    badgeStatus: 'Cotação Integrada • Entrega na Obra',
    scenarioTitle: 'Exemplo Real: Lista de materiais gerada para a laje e colunas',
    location: 'Ilha Solteira - SP / Andradina - SP',
    timeline: 'Entrega programada em até 24h no canteiro',
    realDetails: [
      '🧱 Lista cotada: 35 sacos de Cimento CP-II, 28 barras de Ferro 3/8", 3m³ de Areia Média, 3m³ de Brita 1 e lajotas.',
      '🚚 Logística direta: Loja parceira da região confirma estoque e entrega direto no endereço da obra.',
      '🔒 Segurança total: Contrato de serviço + nota fiscal dos materiais organizados em um só fluxo.',
    ],
    highlightMetric: 'Economia média comparando cotações locais: até 18%',
    ctaLabel: 'Cadastrar minha loja / solicitar materiais →',
    targetRoute: 'cadastro',
  },
};

interface HowItWorksInteractiveProps {
  onNavigate?: (route: string) => void;
}

export default function HowItWorksInteractive({ onNavigate }: HowItWorksInteractiveProps) {
  const [selectedStep, setSelectedStep] = useState<1 | 2 | 3>(1);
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
        <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#A34D28]">
          Um setor conectado
        </span>
        <h2 id="how-it-works-title" className="mt-2 text-2xl font-extrabold text-[#1E2923] sm:text-3xl">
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
                  ? '-translate-y-1 border-[#A34D28] bg-white shadow-lg'
                  : 'border-stone-200 bg-[#F6F3EE] hover:-translate-y-1 hover:border-[#A34D28]/50 hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`rounded-full px-3 py-1 text-xs font-extrabold ${isActive ? 'bg-[#A34D28] text-white' : 'border border-[#A34D28]/25 bg-white text-[#A34D28]'}`}>
                  {item.stepNumber}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6EBE4] text-lg">
                  {item.icon}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-[#1E2923]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.cardDesc}</p>
              <span className={`mt-4 inline-block text-sm font-bold ${isActive ? 'text-[#A34D28]' : 'text-slate-500'}`}>
                {isActive ? 'Cenário selecionado' : 'Ver exemplo prático'} →
              </span>
            </button>
          );
        })}
      </div>

      <div key={selectedStep} className="mt-6 rounded-2xl border border-[#A34D28]/30 border-l-4 border-l-[#A34D28] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-[#F6EBE4] px-3 py-1 text-xs font-extrabold text-[#A34D28]">
            {currentScenario.badgeStatus}
          </span>
          <span className="text-xs font-semibold text-slate-500">{currentScenario.location} • {currentScenario.timeline}</span>
        </div>

        <h3 className="mt-4 text-xl font-extrabold text-[#1E2923]">{currentScenario.scenarioTitle}</h3>
        <ul className="mt-4 space-y-2">
          {currentScenario.realDetails.map((detail) => (
            <li key={detail} className="rounded-xl border border-black/5 bg-[#FAF8F5] px-4 py-3 text-sm leading-relaxed text-[#1E2923]">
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
            className="rounded-full bg-[#A34D28] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#873D1E]"
          >
            {currentScenario.ctaLabel}
          </button>
        </div>
      </div>
    </section>
  );
}
