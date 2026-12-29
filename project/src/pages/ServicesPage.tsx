import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Calculator,
  FileText,
  Handshake,
  MessageSquare,
  Users,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import { useNav, type Page } from '@/lib/nav';

interface ServiceItem {
  title: string;
  badge: string;
  description: string;
  cta: string;
  target: Page;
  icon: React.ElementType;
}

const SERVICES: ServiceItem[] = [
  {
    title: 'Profissionais Qualificados',
    badge: 'Equipe Técnica',
    description:
      'Conecte-se a engenheiros, arquitetos, mestres de obra e especialistas prontos para assumir seu projeto.',
    cta: 'Explorar profissionais',
    target: { name: 'professionals' },
    icon: Users,
  },
  {
    title: 'Vagas e Oportunidades',
    badge: 'Obras em Andamento',
    description:
      'Encontre obras ativas, frentes de trabalho e parcerias diretas com transparência e agilidade.',
    cta: 'Ver vagas abertas',
    target: { name: 'jobs' },
    icon: Briefcase,
  },
  {
    title: 'Ferramentas e Orçamentos',
    badge: 'Cálculo e Gestão',
    description:
      'Calculadora de materiais por m², gerador de orçamento em PDF, checklist técnico e diário de obra.',
    cta: 'Acessar ferramentas',
    target: { name: 'tools' },
    icon: Calculator,
  },
  {
    title: 'Contratos Blindados',
    badge: 'Proteção Jurídica',
    description:
      'Modelos para cliente PF, empreitada B2B/NRs e subempreitada com não-aliciamento prontos para assinatura.',
    cta: 'Gerar contrato',
    target: { name: 'contracts' },
    icon: FileText,
  },
  {
    title: 'Capacitação & Selos',
    badge: 'Aprender',
    description:
      'Resumos técnicos práticos, avaliações rápidas e emissão do selo digital OneClickObra.',
    cta: 'Ir para Aprender',
    target: { name: 'learn' },
    icon: BookOpen,
  },
  {
    title: 'Comunidade & Parceiros',
    badge: 'Ecossistema',
    description:
      'Compartilhe obras reais, troque experiências e conecte sua marca às obras da sua região.',
    cta: 'Conhecer comunidade',
    target: { name: 'community' },
    icon: MessageSquare,
  },
];

export default function ServicesPage() {
  const { navigate } = useNav();

  return (
    <div className="min-h-screen bg-[#F5F2EB] text-[#1E1E1E]">
      <PageHero
        section="about"
        badge="Nossos Serviços"
        title="Soluções completas da fundação à entrega da obra"
        subtitle="Tudo o que clientes, profissionais e empresas da construção civil precisam em um único ambiente claro, seguro e direto."
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ title, badge, description, cta, target, icon: Icon }) => (
            <button
              key={title}
              type="button"
              onClick={() => navigate(target)}
              className="group flex flex-col justify-between rounded-2xl border border-[#D6CFC7] bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-[#9E472A] hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F2EB] text-[#9E472A] transition group-hover:bg-[#9E472A] group-hover:text-[#F5F2EB]">
                    <Icon size={21} />
                  </span>
                  <span className="rounded-full border border-[#D6CFC7] bg-[#F5F2EB] px-2.5 py-1 text-[11px] font-semibold text-[#5C4033]">
                    {badge}
                  </span>
                </div>
                <h2 className="mt-4 text-lg font-bold text-[#1B302C]">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5C4033]">{description}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#9E472A]">
                {cta}
                <ArrowRight size={15} className="transition group-hover:translate-x-1" />
              </span>
            </button>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#D6CFC7] bg-[#1B302C] p-6 text-[#F5F2EB] sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#9E472A] text-[#F5F2EB]">
              <Handshake size={21} />
            </span>
            <div>
              <h3 className="text-lg font-bold text-[#F5F2EB]">
                Quer divulgar sua loja ou empresa na OneClickObra?
              </h3>
              <p className="mt-1 text-sm text-[#F5F2EB]/75">
                Conheça as cotas Bronze, Prata e Ouro e fale diretamente com nossa equipe.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate({ name: 'partners' })}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#B88A44] px-5 py-2.5 text-sm font-bold text-[#1B302C] transition hover:bg-[#cca059]"
          >
            Ver Parceiros <ArrowRight size={15} />
          </button>
        </div>
      </section>
    </div>
  );
}
