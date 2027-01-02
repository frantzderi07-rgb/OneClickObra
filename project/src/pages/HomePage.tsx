import React, { useState } from 'react';
import OneClickObraHomeCarousel from '../components/OneClickObraHomeCarousel';
import { SecoesComplementares } from '../components/SecoesComplementares';
import LiveBlueprintCanvas from '../components/LiveBlueprintCanvas';
import ObraXRayComparator from '../components/ObraXRayComparator';
import Faq3DAndWhy from '../components/Faq3DAndWhy';
import AuthModal from '../components/AuthModal';
import HowItWorksInteractive from '../components/HowItWorksInteractive';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Layers,
  Users,
  Wrench,
} from 'lucide-react';
import { useNav, type Page } from '@/lib/nav';
import type { UserType } from '@/lib/types';

interface PillarCard {
  badge: string;
  cta: string;
  target: Page;
  icon: React.ElementType;
  title: string;
  description: string;
}

const pillars: PillarCard[] = [
  {
    badge: 'Equipe técnica',
    cta: 'Explorar profissionais',
    target: { name: 'professionals' },
    icon: Users,
    title: 'Profissionais Qualificados',
    description:
      'Conecte-se a engenheiros, arquitetos, mestres de obra e especialistas prontos para assumir seu projeto.',
  },
  {
    badge: 'Obras em andamento',
    cta: 'Ver vagas abertas',
    target: { name: 'jobs' },
    icon: Briefcase,
    title: 'Vagas e Oportunidades',
    description:
      'Encontre obras ativas, frentes de trabalho e parcerias diretas com transparência e agilidade.',
  },
  {
    badge: 'Cálculo e gestão',
    cta: 'Acessar ferramentas',
    target: { name: 'tools' },
    icon: Wrench,
    title: 'Ferramentas e Planejamento',
    description:
      'Organize etapas, calcule necessidades e acompanhe o andamento da obra em um único lugar.',
  },
  {
    badge: 'Passo a passo',
    cta: 'Iniciar meu projeto',
    target: { name: 'learn' },
    icon: Layers,
    title: 'Da Primeira Busca à Entrega',
    description:
      'Acompanhe cada fase com clareza, do estudo inicial e contratação até o acabamento final.',
  },
];

interface HomePageProps {
  activeSlideIndex?: number;
  onActiveSlideIndexChange?: (index: number) => void;
}

export default function HomePage({
  activeSlideIndex,
  onActiveSlideIndexChange,
}: HomePageProps) {
  const { navigate } = useNav();
  const [authOpen, setAuthOpen] = useState(false);
  const [authUserType, setAuthUserType] = useState<UserType>('professional');

  const handleOpenSignup = (userType: UserType) => {
    setAuthUserType(userType);
    setAuthOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#1E1E1E]">
      <OneClickObraHomeCarousel
        activeSlideIndex={activeSlideIndex}
        onSlideChange={onActiveSlideIndexChange}
        onNavigate={(route) => {
          if (route === 'entrar') {
            setAuthOpen(true);
          } else if (route === 'sobre-nos') {
            navigate({ name: 'about' });
          } else if (route === 'servicos') {
            navigate({ name: 'services' });
          } else if (route === 'contratos') {
            navigate({ name: 'contracts' });
          } else if (route === 'contratar') {
            navigate({ name: 'jobs' });
          } else if (route === 'cadastro') {
            navigate({ name: 'register' });
          } else if (route === 'sou-profissional') {
            navigate({ name: 'professionals' });
          } else if (route === 'aprender') {
            navigate({ name: 'learn' });
          } else if (route === 'comunidade') {
            navigate({ name: 'community' });
          } else if (route === 'materiais' || route === 'calculadora') {
            navigate({ name: 'tools' });
          } else if (route === 'orcamentos') {
            navigate({ name: 'budgets' });
          } else if (route === 'guias') {
            navigate({ name: 'learn' });
          } else {
            navigate({ name: 'home' });
          }
        }}
      />

      {/* SECTION 1: PLANTA BAIXA VIVA (HERO + SCROLL-DRIVEN BLUEPRINT) */}
      <LiveBlueprintCanvas onOpenSignup={handleOpenSignup} />

      <HowItWorksInteractive
        onNavigate={(route) => {
          if (route === 'sou-profissional') {
            setAuthUserType('professional');
            setAuthOpen(true);
          } else if (route === 'contratar') {
            navigate({ name: 'jobs' });
          } else if (route === 'cadastro') {
            navigate({ name: 'register' });
          } else {
            navigate({ name: 'home' });
          }
        }}
      />

      {/* SECTION 2: UMA PLATAFORMA PARA CONSTRUIR JUNTO */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#B46528] sm:text-sm">
            UMA PLATAFORMA PARA CONSTRUIR JUNTO
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#2E4026] sm:text-3xl lg:text-4xl">
            Da primeira busca à entrega da obra.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
            Reunimos clientes, profissionais e oportunidades da construção civil em um ambiente
            simples, confiável e feito para acompanhar cada decisão do projeto.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ badge, cta, target, icon: Icon, title, description }) => (
            <button
              key={title}
              type="button"
              onClick={() => navigate(target)}
              className="group flex flex-col justify-between rounded-2xl border border-[#E5E0D8] bg-white p-6 text-left shadow-sm transition-all duration-200 hover:-translate-y-1.5 hover:border-[#B46528] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#B46528]/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F7F5F0] text-[#B46528] transition group-hover:bg-[#96511D] group-hover:text-[#F7F5F0]">
                    <Icon size={22} />
                  </div>
                  <span className="rounded-full border border-[#E5E0D8] bg-[#F7F5F0] px-2.5 py-1 text-[11px] font-semibold text-[#64748B] group-hover:border-[#B46528] group-hover:text-[#2E4026]">
                    {badge}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold text-[#2E4026] transition group-hover:text-[#B46528]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {description}
                </p>
              </div>

              <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B46528]">
                <span>{cta}</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2 text-xs font-medium text-[#64748B] sm:text-sm">
          <CheckCircle2 size={16} className="text-[#B46528]" />
          <span>OneClickObra — Quem entende de obra, encontra na OneClickObra.</span>
        </div>
      </section>

      {/* SECTION 3: COMPARADOR INTERATIVO "RAIO-X DA OBRA" */}
      <ObraXRayComparator />

      <Faq3DAndWhy />

      {/* SEÇÕES COMPLEMENTARES ORIGINAIS PRESERVADAS */}
      <SecoesComplementares />

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        defaultMode="signup"
        defaultUserType={authUserType}
      />
    </div>
  );
}
