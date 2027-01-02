import { lazy, Suspense, useEffect, useState } from 'react';
import { AuthProvider } from './lib/auth';
import { useAuth } from './lib/auth';
import { NavProvider, useNav } from './lib/nav';
import * as queries from './lib/queries';
import type { Job, ProfessionalWithStats } from './lib/types';
import Navbar from './components/Navbar';
import CategoryMiniBanner3D from './components/CategoryMiniBanner3D';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CookieConsentBanner from './components/CookieConsentBanner';
import AnalyticsManager from './components/AnalyticsManager';

const ProfessionalsPage = lazy(() => import('./pages/ProfessionalsPage'));
const ProfessionalDetailPage = lazy(() => import('./pages/ProfessionalDetailPage'));
const JobsPage = lazy(() => import('./pages/JobsPage'));
const JobDetailPage = lazy(() => import('./pages/JobDetailPage'));
const PostJobPage = lazy(() => import('./pages/PostJobPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const LearnPage = lazy(() => import('./pages/LearnPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PartnersPage = lazy(() => import('./pages/PartnersPage'));
const ToolsPage = lazy(() => import('./pages/ToolsPage'));
const ContractGeneratorPage = lazy(() => import('./pages/ContractGeneratorPage'));
const CommunityPage = lazy(() => import('./pages/CommunityPage'));
const BudgetsPage = lazy(() => import('./pages/BudgetsPage'));
const ResetPasswordPage = lazy(() => import('./pages/ResetPasswordPage'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function PageFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="h-64 animate-pulse rounded-2xl border border-stone-200 bg-[#FFFDF9]" />
    </div>
  );
}

const PAGE_META: Record<string, { title: string; description: string }> = {
  home: {
    title: 'OneClickObra — Quem entende de obra, encontra na OneClickObra',
    description: 'Conecte-se a profissionais verificados, vagas de obra, ferramentas de orçamento e capacitação técnica em todo o Brasil.',
  },
  professionals: {
    title: 'Profissionais da Construção | OneClickObra',
    description: 'Encontre pedreiros, eletricistas, encanadores, engenheiros e arquitetos avaliados perto da sua obra.',
  },
  'professional-detail': {
    title: 'Perfil Profissional | OneClickObra',
    description: 'Veja portfólio, avaliações reais e solicite orçamento direto pelo WhatsApp na OneClickObra.',
  },
  jobs: {
    title: 'Vagas e Oportunidades de Obra | OneClickObra',
    description: 'Confira frentes de trabalho, reformas e projetos abertos na construção civil em todo o Brasil.',
  },
  'job-detail': {
    title: 'Detalhes da Vaga | OneClickObra',
    description: 'Veja os detalhes da oportunidade e envie sua proposta pela OneClickObra.',
  },
  'post-job': {
    title: 'Publicar Vaga ou Orçamento | OneClickObra',
    description: 'Divulgue sua obra gratuitamente e receba propostas de profissionais qualificados.',
  },
  learn: {
    title: 'Aprender e Certificados | OneClickObra',
    description: 'Estude resumos técnicos práticos, faça avaliações rápidas e emita seu selo digital OneClickObra.',
  },
  tools: {
    title: 'Ferramentas da Obra e Orçamento PDF | OneClickObra',
    description: 'Calculadora de materiais por m², gerador de orçamento em PDF, checklist técnico e diário de obra.',
  },
  contracts: {
    title: 'Gerador de Contratos da Construção Civil | OneClickObra',
    description: 'Gere contratos completos para reformas PF, empreitada B2B e subempreitada com cláusulas de segurança e PDF pronto para assinatura.',
  },
  community: {
    title: 'Comunidade e Clube de Descontos | OneClickObra',
    description: 'Compartilhe obras reais, troque experiências técnicas e resgate cupons exclusivos com parceiros.',
  },
  budgets: {
    title: 'Orçamentos da Obra | OneClickObra',
    description: 'Peça orçamentos, compare propostas e avance para contratos da construção civil.',
  },
  about: {
    title: 'Sobre a OneClickObra | Missão, Visão e LGPD',
    description: 'Conheça a história da OneClickObra, nossos valores, gestão e compromisso com a transparência na construção civil.',
  },
  services: {
    title: 'Nossos Serviços | OneClickObra',
    description: 'Conheça todas as soluções da OneClickObra: profissionais, vagas, ferramentas, contratos e capacitação.',
  },
  register: {
    title: 'Cadastro Gratuito | OneClickObra',
    description: 'Crie sua conta como profissional, cliente ou empresa e conecte-se à construção civil.',
  },
  contact: {
    title: 'Fale Conosco e Cobertura | OneClickObra',
    description: 'Entre em contato com a OneClickObra e consulte o mapa dinâmico de cobertura a partir de Andradina - SP.',
  },
  partners: {
    title: 'Parceiros e Empresas | OneClickObra',
    description: 'Seja uma loja ou empresa parceira da OneClickObra e conecte sua marca às obras da região.',
  },
  dashboard: {
    title: 'Painel da Conta | OneClickObra',
    description: 'Gerencie seu perfil, portfólio, vagas, candidaturas e assinatura OneClickObra PRO.',
  },
  'reset-password': {
    title: 'Redefinir Senha | OneClickObra',
    description: 'Atualize sua senha de acesso com segurança na OneClickObra.',
  },
  privacy: {
    title: 'Política de Privacidade (LGPD) | OneClickObra',
    description: 'Saiba como a OneClickObra protege e trata seus dados pessoais conforme a LGPD (Lei nº 13.709/2018).',
  },
  terms: {
    title: 'Termos de Uso e Condições Gerais | OneClickObra',
    description: 'Leia os Termos de Uso e as diretrizes da plataforma OneClickObra.',
  },
  'not-found': {
    title: 'Página não encontrada (404) | OneClickObra',
    description: 'A página solicitada não foi encontrada na OneClickObra. Volte ao início ou busque profissionais.',
  },
};

function AppContent() {
  const { page, navigate } = useNav();
  const { user, profile, loading: authLoading } = useAuth();
  const [professionals, setProfessionals] = useState<ProfessionalWithStats[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [showQuickBar, setShowQuickBar] = useState(true);

  useEffect(() => {
    const meta = PAGE_META[page.name] ?? PAGE_META.home;
    document.title = meta.title;
    const setMetaTag = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };
    setMetaTag('meta[name="description"]', meta.description);
    setMetaTag('meta[property="og:title"]', meta.title);
    setMetaTag('meta[property="og:description"]', meta.description);
    setMetaTag('meta[name="twitter:title"]', meta.title);
    setMetaTag('meta[name="twitter:description"]', meta.description);
  }, [page.name]);

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        if (typeof queries.fetchProfessionals === 'function') {
          const profData = await queries.fetchProfessionals();
          if (Array.isArray(profData)) setProfessionals(profData);
        }
        const fetchJobsFn = (queries as Record<string, unknown>).fetchJobs;
        if (typeof fetchJobsFn === 'function') {
          const jobData = await (fetchJobsFn as () => Promise<Job[]>)();
          if (Array.isArray(jobData)) setJobs(jobData);
        }
      } catch (err) {
        console.warn('Aguardando configuração do Supabase:', err);
      }
    };
    void loadInitialData();
    window.addEventListener('OneClickObra:data-changed', loadInitialData);
    window.addEventListener('storage', loadInitialData);
    return () => {
      window.removeEventListener('OneClickObra:data-changed', loadInitialData);
      window.removeEventListener('storage', loadInitialData);
    };
  }, []);

  const renderPage = () => {
    if (page.name === 'dashboard' || page.name === 'post-job') {
      if (authLoading) return <PageFallback />;
      if (!user || !profile) {
        return (
          <div className="mx-auto max-w-lg px-4 py-16 text-center">
            <div className="rounded-2xl border border-stone-200 bg-white p-8">
              <h1 className="text-2xl font-bold text-navy-900">Acesso restrito</h1>
              <p className="mt-3 text-slate-600">Entre com sua conta antes de acessar esta página.</p>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('OneClickObra:open-auth'))}
                className="btn-primary mt-6"
              >
                Entrar
              </button>
            </div>
          </div>
        );
      }
      if (page.name === 'post-job' && profile.user_type !== 'company' && profile.user_type !== 'professional') {
        return (
          <div className="mx-auto max-w-lg px-4 py-16 text-center">
            <div className="rounded-2xl border border-stone-200 bg-white p-8">
              <h1 className="text-2xl font-bold text-navy-900">Perfil não permitido</h1>
              <p className="mt-3 text-slate-600">Somente profissionais e empresas podem publicar vagas.</p>
            </div>
          </div>
        );
      }
    }

    switch (page.name) {
      case 'home':
        return (
          <HomePage
            activeSlideIndex={activeSlideIndex}
            onActiveSlideIndexChange={setActiveSlideIndex}
          />
        );
      case 'professionals':
        return <ProfessionalsPage
          initialSpecialty={'specialty' in page ? page.specialty ?? 'all' : 'all'}
          initialCity={'city' in page ? page.city ?? 'all' : 'all'}
        />;
      case 'professional-detail':
        return <ProfessionalDetailPage id={'id' in page ? page.id : ''} />;
      case 'jobs':
        return <JobsPage
          initialSpecialty={'specialty' in page ? page.specialty ?? 'all' : 'all'}
          initialCity={'city' in page ? page.city ?? 'all' : 'all'}
        />;
      case 'job-detail':
        return <JobDetailPage id={'id' in page ? page.id : ''} />;
      case 'post-job':
        return <PostJobPage />;
      case 'dashboard':
        return <DashboardPage />;
      case 'reset-password':
        return <ResetPasswordPage />;
      case 'learn':
        return <LearnPage />;
      case 'tools':
        return <ToolsPage />;
      case 'contracts':
        return <ContractGeneratorPage />;
      case 'community':
        return <CommunityPage professionals={professionals} jobs={jobs} />;
      case 'budgets':
        return <BudgetsPage />;
      case 'about':
        return <AboutPage />;
      case 'services':
        return <ServicesPage />;
      case 'register':
        return <RegisterPage />;
      case 'contact':
        return <ContactPage professionals={professionals} />;
      case 'partners':
        return <PartnersPage />;
      case 'privacy':
        return <LegalPage mode="privacy" />;
      case 'terms':
        return <LegalPage mode="terms" />;
      case 'not-found':
        return <NotFoundPage />;
      default:
        return (
          <HomePage
            activeSlideIndex={activeSlideIndex}
            onActiveSlideIndexChange={setActiveSlideIndex}
          />
        );
    }
  };

  return (
    <div className="min-h-screen w-full max-w-none overflow-x-hidden flex flex-col bg-[#F5F2EB] text-[#1E1E1E]">
      <AnalyticsManager />
      <Navbar
        currentRoute={page.name}
        activeSlideIndex={activeSlideIndex}
        onSlideChange={setActiveSlideIndex}
        onNavigate={(route) => {
          switch (route) {
            case 'home':
              navigate({ name: 'home' });
              break;
            case 'sobre-nos':
              navigate({ name: 'about' });
              break;
            case 'servicos':
              navigate({ name: 'services' });
              break;
            case 'cadastro':
              navigate({ name: 'register' });
              break;
            case 'entrar':
              window.dispatchEvent(new CustomEvent('OneClickObra:open-auth'));
              break;
            case 'sou-profissional':
              navigate({ name: 'professionals' });
              break;
            case 'contratar':
              navigate({ name: 'jobs' });
              break;
            case 'vagas':
            case 'jobs':
              navigate({ name: 'jobs' });
              break;
            case 'materiais':
            case 'calculadora':
            case 'tools':
            case 'ferramentas':
              navigate({ name: 'tools' });
              break;
            case 'comunidade':
              navigate({ name: 'community' });
              break;
            case 'contratos':
            case 'contracts':
              navigate({ name: 'contracts' });
              break;
            case 'guias':
            case 'aprender':
              navigate({ name: 'learn' });
              break;
            case 'orcamentos':
            case 'budgets':
              navigate({ name: 'budgets' });
              break;
            case 'professionals':
            case 'profissionais':
              navigate({ name: 'professionals' });
              break;
            default:
              navigate({ name: 'home' });
          }
        }}
      />
      <CategoryMiniBanner3D
        currentRoute={page.name}
        activeSlideIndex={activeSlideIndex}
        onSlideChange={setActiveSlideIndex}
        onNavigate={(route) => {
          switch (route) {
            case 'home':
              navigate({ name: 'home' });
              break;
            case 'sobre-nos':
              navigate({ name: 'about' });
              break;
            case 'servicos':
              navigate({ name: 'services' });
              break;
            case 'cadastro':
              navigate({ name: 'register' });
              break;
            case 'entrar':
              window.dispatchEvent(new CustomEvent('OneClickObra:open-auth'));
              break;
            case 'sou-profissional':
              navigate({ name: 'professionals' });
              break;
            case 'contratar':
              navigate({ name: 'jobs' });
              break;
            case 'vagas':
              navigate({ name: 'jobs' });
              break;
            case 'materiais':
            case 'calculadora':
            case 'tools':
              navigate({ name: 'tools' });
              break;
            case 'comunidade':
              navigate({ name: 'community' });
              break;
            case 'contratos':
              navigate({ name: 'contracts' });
              break;
            case 'guias':
            case 'aprender':
              navigate({ name: 'learn' });
              break;
            case 'orcamentos':
              navigate({ name: 'budgets' });
              break;
            default:
              navigate({ name: 'home' });
          }
        }}
      />
      {!['home', 'professionals', 'jobs', 'tools', 'learn', 'community', 'budgets', 'about', 'services', 'register', 'contact', 'partners', 'not-found'].includes(page.name) && <Breadcrumbs />}
      <main className="flex-1">
        <Suspense fallback={<PageFallback />}>
          {renderPage()}
        </Suspense>
      </main>
      <Footer />
      {showQuickBar && (
        <aside className="fixed bottom-3 left-1/2 z-[65] w-[calc(100%-1.5rem)] max-w-5xl -translate-x-1/2 rounded-2xl border border-[#00D09C]/30 bg-[#162623]/95 px-3 py-3 text-white shadow-2xl backdrop-blur-md sm:px-4">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setShowQuickBar(false)} aria-label="Fechar barra rápida" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#94A3B8] transition hover:border-[#00D09C]/40 hover:text-white">
              ✕
            </button>
            <p className="hidden min-w-0 flex-1 text-sm text-[#94A3B8] sm:block">
              <strong className="text-white">Teste grátis</strong> — Peça seu primeiro orçamento ou gere uma prévia de contrato sem cartão
            </p>
            <div className="ml-auto flex shrink-0 items-center gap-2">
              <button type="button" onClick={() => navigate({ name: 'register' })} className="rounded-full bg-[#00D09C] px-4 py-2 text-xs font-extrabold text-[#0B1917] sm:text-sm">
                Começar grátis
              </button>
              <button type="button" onClick={() => navigate({ name: 'learn' })} className="hidden rounded-full border border-white/15 px-4 py-2 text-xs font-bold text-white sm:block">
                Ver planos
              </button>
            </div>
          </div>
        </aside>
      )}
      <CookieConsentBanner />
    </div>
  );
}

function Breadcrumbs() {
  const { page, navigate } = useNav();
  const labels: Record<string, string> = {
    professionals: 'Profissionais',
    'professional-detail': 'Perfil profissional',
    jobs: 'Vagas & Imóveis',
    'job-detail': 'Detalhes da oportunidade',
    'post-job': 'Publicar vaga',
    dashboard: 'Painel',
    'reset-password': 'Redefinir senha',
    learn: 'Para Aprender',
    tools: 'Ferramentas da Obra',
    contracts: 'Gerador de Contratos',
    community: 'Comunidade',
    budgets: 'Orçamentos',
    about: 'Sobre Nós',
    services: 'Nossos Serviços',
    register: 'Cadastro',
    contact: 'Fale Conosco',
    partners: 'Lojas Parceiras',
    privacy: 'Política de Privacidade',
    terms: 'Termos de Uso',
  };
  const section = page.name === 'professional-detail' ? 'professionals'
    : page.name === 'job-detail' || page.name === 'post-job' ? 'jobs'
      : page.name;
  const sectionLabel = labels[section];
  const currentLabel = labels[page.name];
  const backPage = page.name === 'professional-detail' ? { name: 'professionals' as const }
    : page.name === 'job-detail' || page.name === 'post-job' ? { name: 'jobs' as const }
      : { name: 'home' as const };

  return (
    <nav aria-label="Caminho de navegação" className="border-b border-slate-100 bg-white">
      <ol className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 text-xs sm:px-6 lg:px-8">
        <li><button type="button" onClick={() => navigate(backPage)} className="inline-flex items-center gap-1 font-semibold text-[#9E472A] transition hover:text-[#9E472A]">← Voltar</button></li>
        <li aria-hidden="true" className="mr-1 text-slate-300">|</li>
        <li><button type="button" onClick={() => navigate({ name: 'home' })} className="font-medium text-slate-500 hover:text-orange-600">Início</button></li>
        <li aria-hidden="true" className="text-slate-300">›</li>
        {section !== page.name && <><li><button type="button" onClick={() => navigate(section === 'professionals' ? { name: 'professionals' } : { name: 'jobs' })} className="font-medium text-slate-500 hover:text-orange-600">{sectionLabel}</button></li><li aria-hidden="true" className="text-slate-300">›</li></>}
        <li aria-current="page" className="font-semibold text-navy-800">{currentLabel}</li>
      </ol>
    </nav>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NavProvider>
        <AppContent />
      </NavProvider>
    </AuthProvider>
  );
}
