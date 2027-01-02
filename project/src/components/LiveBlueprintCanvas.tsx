import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Briefcase, Compass, Layers, ShieldCheck, Users } from 'lucide-react';
import type { UserType } from '@/lib/types';

interface LiveBlueprintCanvasProps {
  onOpenSignup: (userType: UserType) => void;
}

// Casa moderna de alto padrão em tons bege areia, molduras de madeira/terracota e luz quente
const LUXURY_HOUSE_SRC =
  'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=85';

const BLUEPRINT_STAGES = [
  { id: 'fundacao', label: 'Fundação', threshold: 0.15 },
  { id: 'estrutura', label: 'Estrutura', threshold: 0.4 },
  { id: 'instalacoes', label: 'Instalações', threshold: 0.65 },
  { id: 'acabamento', label: 'Acabamento', threshold: 0.85 },
];

export default function LiveBlueprintCanvas({ onOpenSignup }: LiveBlueprintCanvasProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0.42);

  useEffect(() => {
    const updateProgress = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(rect.height * 0.9, 320);
      const scrolled = Math.max(0, -rect.top);
      // Começa com a planta parcialmente revelada e completa suavemente com o scroll
      const ratio = Math.min(1, 0.42 + (scrolled / totalScrollable) * 0.58);
      setScrollProgress(ratio);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  // Controla visibilidade de cada camada vetorial conforme o progresso
  const layerOpacity = (start: number, end: number) => {
    const normalized = (scrollProgress - start) / (end - start);
    return Math.max(0.25, Math.min(1, normalized));
  };

  // Fusão suave da casa renderizada conforme o usuário rola a página
  const houseOpacity = Math.max(0.62, Math.min(0.95, 0.55 + scrollProgress * 0.4));

  return (
    <section
      ref={sectionRef}
      aria-label="Planta Baixa Viva — OneClickObra"
      className="relative overflow-hidden border-b border-[#E5E0D8] bg-[#F7F5F0]"
    >
      {/* Textura sutil de papel técnico / prancheta arquitetônica */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(27,48,44,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(27,48,44,0.06) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:py-16 lg:px-8">
        {/* Coluna Esquerda: Headline Executiva & CTAs */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#B46528]/50 bg-white px-4 py-1.5 text-xs font-semibold text-[#4A5048] shadow-sm">
            <Compass size={15} className="text-[#B46528]" />
            <span>Planta Baixa Viva • Engenharia de Precisão</span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#2E4026] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]">
            Transforme o improviso da obra em{' '}
            <span className="text-[#B46528]">engenharia de precisão.</span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A5048] sm:text-lg">
            Da escolha do profissional ao contrato blindado e orçamento exato: tudo conectado
            antes mesmo do primeiro tijolo.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenSignup('professional')}
              className="inline-flex items-center gap-2 rounded-full bg-[#B46528] px-6 py-3.5 text-sm font-semibold text-[#F7F5F0] shadow-md transition hover:bg-[#7D351E] active:scale-[0.98]"
            >
              <Users size={17} />
              <span>Sou Profissional</span>
              <ArrowRight size={16} />
            </button>

            <button
              type="button"
              onClick={() => onOpenSignup('client')}
              className="inline-flex items-center gap-2 rounded-full bg-[#2E4026] px-6 py-3.5 text-sm font-semibold text-[#F7F5F0] shadow-md transition hover:bg-[#2E4026] active:scale-[0.98]"
            >
              <Briefcase size={17} />
              <span>Quero Contratar</span>
            </button>
          </div>

          {/* Indicador das 4 camadas da planta baixa traçadas com o scroll */}
          <div className="mt-8 rounded-2xl border border-[#E5E0D8] bg-white/90 p-4 shadow-sm backdrop-blur-sm">
            <div className="mb-2.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#4A5048]">
              <span className="inline-flex items-center gap-1.5">
                <Layers size={13} className="text-[#B46528]" />
                Evolução do Projeto
              </span>
              <span className="text-[#2E4026]">{Math.round(scrollProgress * 100)}% traçado</span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {BLUEPRINT_STAGES.map((stage) => {
                const active = scrollProgress >= stage.threshold;
                return (
                  <div
                    key={stage.id}
                    className={`rounded-lg border px-2.5 py-1.5 text-center text-[11px] font-semibold transition-all duration-300 ${
                      active
                        ? 'border-[#2E4026] bg-[#2E4026] text-[#F7F5F0]'
                        : 'border-[#E5E0D8] bg-[#F7F5F0] text-[#4A5048]'
                    }`}
                  >
                    {stage.label}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Coluna Direita: Fusão Render Casa de Alto Padrão + Planta Baixa SVG Animada */}
        <div className="relative lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-[#E5E0D8] bg-[#F7F5F0] shadow-2xl">
            {/* Render fotorrealista de casa moderna com fachadas claras, madeira e luz quente */}
            <img
              src={LUXURY_HOUSE_SRC}
              alt="Casa moderna de alto padrão com fachadas em bege areia, molduras de madeira e iluminação acolhedora"
              width={1400}
              height={933}
              decoding="async"
              fetchPriority="high"
              style={{ opacity: houseOpacity }}
              className="h-80 w-full object-cover transition-opacity duration-300 sm:h-[420px] lg:h-[470px]"
            />

            {/* Véu suave bege areia para integrar a planta vetorial com elegância */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#F7F5F0]/65 via-[#F7F5F0]/15 to-[#2E4026]/15"
            />

            {/* Planta Baixa SVG Vetorial animada (Fundação, Estrutura, Instalações, Acabamento) */}
            <svg
              viewBox="0 0 640 440"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {/* Camada 1: Fundação e eixos técnicos */}
              <g style={{ opacity: layerOpacity(0.1, 0.45) }} className="transition-opacity duration-500">
                <rect
                  x="48"
                  y="300"
                  width="544"
                  height="96"
                  stroke="#4A5048"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                  className="oco-bp-draw"
                />
                <line
                  x1="28"
                  y1="396"
                  x2="612"
                  y2="396"
                  stroke="#2E4026"
                  strokeWidth="1.8"
                  className="oco-bp-draw"
                />
                {/* Sapatas */}
                {[78, 210, 340, 470, 560].map((cx) => (
                  <g key={cx}>
                    <rect
                      x={cx - 10}
                      y="386"
                      width="20"
                      height="16"
                      stroke="#4A5048"
                      strokeWidth="1.4"
                      fill="rgba(245,242,235,0.45)"
                    />
                    <line
                      x1={cx}
                      y1="62"
                      x2={cx}
                      y2="408"
                      stroke="#2E4026"
                      strokeWidth="0.7"
                      strokeDasharray="3 5"
                      opacity="0.55"
                    />
                  </g>
                ))}
              </g>

              {/* Camada 2: Estrutura (pilares, vigas e volumetria) */}
              <g style={{ opacity: layerOpacity(0.28, 0.6) }} className="transition-opacity duration-500">
                <path
                  d="M78 300 V138 H340 V86 H560 V300"
                  stroke="#2E4026"
                  strokeWidth="2.4"
                  className="oco-bp-draw"
                />
                <path
                  d="M210 300 V138 M340 300 V138 M470 300 V86"
                  stroke="#2E4026"
                  strokeWidth="1.6"
                  className="oco-bp-draw"
                />
                <line
                  x1="78"
                  y1="218"
                  x2="560"
                  y2="218"
                  stroke="#2E4026"
                  strokeWidth="1.4"
                  className="oco-bp-draw"
                />
                {/* Pergolado frontal em madeira */}
                <path
                  d="M110 218 H320 M110 226 H320"
                  stroke="#4A5048"
                  strokeWidth="2"
                  className="oco-bp-draw"
                />
              </g>

              {/* Camada 3: Instalações (elétrica e hidráulica tracejadas) */}
              <g style={{ opacity: layerOpacity(0.45, 0.78) }} className="transition-opacity duration-500">
                <path
                  d="M126 176 H288 V264 H424 V142 H520"
                  stroke="#B46528"
                  strokeWidth="1.7"
                  strokeDasharray="8 5"
                  className="oco-bp-draw"
                />
                {[
                  [126, 176],
                  [288, 176],
                  [288, 264],
                  [424, 264],
                  [424, 142],
                  [520, 142],
                ].map(([cx, cy]) => (
                  <circle
                    key={`${cx}-${cy}`}
                    cx={cx}
                    cy={cy}
                    r="4.5"
                    fill="#F7F5F0"
                    stroke="#B46528"
                    strokeWidth="2"
                  />
                ))}
              </g>

              {/* Camada 4: Cotas de Acabamento e precisão */}
              <g style={{ opacity: layerOpacity(0.6, 0.95) }} className="transition-opacity duration-500">
                <line x1="78" y1="54" x2="560" y2="54" stroke="#4A5048" strokeWidth="1.2" />
                <line x1="78" y1="48" x2="78" y2="60" stroke="#4A5048" strokeWidth="1.4" />
                <line x1="560" y1="48" x2="560" y2="60" stroke="#4A5048" strokeWidth="1.4" />
                <rect x="275" y="42" width="90" height="20" rx="4" fill="#FFFFFF" stroke="#E5E0D8" />
                <text
                  x="320"
                  y="56"
                  textAnchor="middle"
                  fill="#2E4026"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="Inter, sans-serif"
                >
                  14.80 m • COTA
                </text>

                {/* Moldura técnica de canto */}
                <path d="M22 46 V22 H46" stroke="#B46528" strokeWidth="2.2" />
                <path d="M618 46 V22 H594" stroke="#B46528" strokeWidth="2.2" />
                <path d="M22 394 V418 H46" stroke="#B46528" strokeWidth="2.2" />
                <path d="M618 394 V418 H594" stroke="#B46528" strokeWidth="2.2" />
              </g>
            </svg>

            {/* Selo Flutuante 1: Perfis Verificados */}
            <div className="absolute left-4 top-5 inline-flex items-center gap-2 rounded-xl border border-[#E5E0D8] bg-white/95 px-3.5 py-2 shadow-md backdrop-blur-sm">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F7F5F0] text-[#2E4026]">
                <ShieldCheck size={16} />
              </span>
              <span className="text-xs font-semibold text-[#2E4026] sm:text-sm">
                Perfis Verificados
              </span>
            </div>

            {/* Selo Flutuante 2: Vagas e Obras Ativas */}
            <div className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-xl border border-[#E5E0D8] bg-[#2E4026]/95 px-4 py-2.5 shadow-md backdrop-blur-sm">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#B46528] text-[#F7F5F0]">
                <Briefcase size={15} />
              </span>
              <span className="text-xs font-semibold text-[#F7F5F0] sm:text-sm">
                Vagas e Obras Ativas
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
