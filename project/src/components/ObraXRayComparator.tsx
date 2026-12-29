import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  Calculator,
  CalendarCheck2,
  CheckCircle2,
  FileWarning,
  HardHat,
  ScrollText,
  ShieldCheck,
  Timer,
} from 'lucide-react';
import { useNav, type Page } from '@/lib/nav';

interface ComparatorItem {
  title: string;
  detail: string;
  icon: React.ElementType;
  target?: Page;
  cta?: string;
}

const BEFORE_ITEMS: ComparatorItem[] = [
  {
    title: 'Orçamento no papel',
    detail: 'Cálculos aproximados sem margem técnica nem BDI definido.',
    icon: FileWarning,
  },
  {
    title: 'Acordo verbal sem garantia',
    detail: 'Risco de mudanças de escopo, retrabalhos e cobranças inesperadas.',
    icon: AlertTriangle,
  },
  {
    title: 'Falta de EPIs',
    detail: 'Execução sem checklists nem conformidade com normas de segurança.',
    icon: HardHat,
  },
  {
    title: 'Atrasos',
    detail: 'Cronograma perdido por falta de alinhamento entre etapas e equipe.',
    icon: Timer,
  },
];

const AFTER_ITEMS: (ComparatorItem & { target: Page; cta: string })[] = [
  {
    title: 'Profissionais verificados na região',
    detail: 'Compare perfis, avaliações e chame diretamente quem atende sua cidade.',
    icon: ShieldCheck,
    target: { name: 'professionals' },
    cta: 'Explorar',
  },
  {
    title: 'BDI calculado',
    detail: 'Orçamento exato em PDF e estimativa de materiais com margem segura.',
    icon: Calculator,
    target: { name: 'tools' },
    cta: 'Calcular',
  },
  {
    title: 'Contrato Blindado emitido',
    detail: 'Modelos PF, B2B e Subempreitada prontos para assinatura.',
    icon: ScrollText,
    target: { name: 'contracts' },
    cta: 'Gerar',
  },
  {
    title: 'Cronograma sob controle',
    detail: 'Capacitação técnica, checklists de segurança e selo digital.',
    icon: CalendarCheck2,
    target: { name: 'learn' },
    cta: 'Aprender',
  },
];

export default function ObraXRayComparator() {
  const { navigate } = useNav();
  const [splitPercent, setSplitPercent] = useState(50);

  return (
    <section
      aria-labelledby="obra-xray-title"
      className="border-y border-[#D6CFC7] bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#B88A44]/40 bg-[#F5F2EB] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#9E472A]">
            <ArrowLeftRight size={14} />
            Raio-X da Obra
          </p>
          <h2
            id="obra-xray-title"
            className="mt-3 text-2xl font-extrabold tracking-tight text-[#1B302C] sm:text-3xl lg:text-4xl"
          >
            Antes vs. Depois com a OneClickObra
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5C4033] sm:text-base">
            Arraste a barra divisória para comparar o risco do improviso com a segurança de uma obra
            planejada e clique em qualquer recurso para abrir em 1 toque.
          </p>
        </div>

        {/* Container do comparador interativo */}
        <div className="relative mt-10 select-none overflow-hidden rounded-3xl border border-[#D6CFC7] shadow-xl">
          {/* CAMADA BASE: LADO DIREITO (Com OneClickObra) */}
          <div className="min-h-[430px] bg-[#1B302C] p-6 text-[#F5F2EB] sm:min-h-[400px] sm:p-10">
            <div className="ml-auto max-w-md lg:max-w-lg">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B88A44]/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#B88A44]">
                <CheckCircle2 size={14} />
                Com OneClickObra
              </span>
              <h3 className="mt-3 text-xl font-extrabold text-[#F5F2EB] sm:text-2xl">
                Engenharia, previsibilidade e proteção jurídica
              </h3>

              <div className="mt-6 space-y-3">
                {AFTER_ITEMS.map(({ title, detail, icon: Icon, target, cta }) => (
                  <button
                    key={title}
                    type="button"
                    onClick={() => navigate(target)}
                    className="relative z-20 group flex w-full items-center justify-between gap-3 rounded-2xl border border-[#5C4033] bg-[#243E39] p-3.5 text-left transition hover:border-[#B88A44] hover:bg-[#2A4943]"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#9E472A] text-[#F5F2EB]">
                        <Icon size={17} />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#F5F2EB]">{title}</p>
                        <p className="mt-0.5 text-xs leading-snug text-[#F5F2EB]/75">{detail}</p>
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#B88A44] px-3 py-1 text-[11px] font-bold text-[#1B302C] transition group-hover:translate-x-0.5">
                      {cta}
                      <ArrowRight size={12} />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* CAMADA SOBREPOSTA (CLIPADA): LADO ESQUERDO (Sem Método) */}
          <div
            aria-hidden={splitPercent < 10}
            style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
            className="pointer-events-none absolute inset-0 z-20 min-h-[430px] bg-[#EDE7DC] p-6 text-[#1E1E1E] sm:min-h-[400px] sm:p-10"
          >
            <div className="max-w-md lg:max-w-lg">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5C4033]/30 bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#5C4033]">
                <AlertTriangle size={14} className="text-[#9E472A]" />
                Sem Método
              </span>
              <h3 className="mt-3 text-xl font-extrabold text-[#1E1E1E] sm:text-2xl">
                Improviso, incerteza e prejuízos ocultos
              </h3>

              <div className="mt-6 space-y-3">
                {BEFORE_ITEMS.map(({ title, detail, icon: Icon }) => (
                  <div
                    key={title}
                    className="flex items-start gap-3 rounded-2xl border border-[#D6CFC7] bg-white/90 p-3.5"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#D6CFC7]/60 text-[#5C4033]">
                      <Icon size={17} />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#1E1E1E]">{title}</p>
                      <p className="mt-0.5 text-xs leading-snug text-[#5C4033]">{detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Linha divisória visual + alça central */}
          <div
            aria-hidden="true"
            style={{ left: `${splitPercent}%` }}
            className="pointer-events-none absolute inset-y-0 z-30 w-0.5 -translate-x-1/2 bg-[#B88A44] shadow-lg"
          >
            <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#F5F2EB] bg-[#9E472A] text-[#F5F2EB] shadow-xl">
              <ArrowLeftRight size={18} />
            </div>
          </div>

          {/* Controle acessível (arrastar / teclado / toque) */}
          <input
            type="range"
            min={5}
            max={95}
            value={splitPercent}
            onChange={(e) => setSplitPercent(Number(e.target.value))}
            aria-label="Comparar obra sem método e com OneClickObra"
            className="absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>

        {/* Atalhos rápidos 1-clique (especialmente úteis no celular) */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {AFTER_ITEMS.map(({ title, target, icon: Icon }) => (
            <button
              key={`shortcut-${title}`}
              type="button"
              onClick={() => navigate(target)}
              className="group flex items-center justify-between gap-2 rounded-2xl border border-[#D6CFC7] bg-[#F5F2EB] px-4 py-3 text-left text-xs font-bold text-[#1B302C] transition hover:border-[#9E472A] hover:bg-white sm:text-sm"
            >
              <span className="flex items-center gap-2.5">
                <Icon size={16} className="shrink-0 text-[#9E472A]" />
                <span>{title}</span>
              </span>
              <ArrowRight
                size={15}
                className="shrink-0 text-[#5C4033] transition group-hover:translate-x-0.5 group-hover:text-[#9E472A]"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
