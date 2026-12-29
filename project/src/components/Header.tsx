import { useState } from 'react';
import { ArrowLeft, Briefcase, LayoutDashboard, LogOut, Menu, Users, X } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { useNav, type Page } from '@/lib/nav';
import type { UserType } from '@/lib/types';
import Logo from './Logo';
import AuthModal from './AuthModal';

interface NavItem {
  label: string;
  page: Page;
}

const GROUP_1_LINKS: NavItem[] = [
  { label: 'Home', page: { name: 'home' } },
  { label: 'Sobre Nós', page: { name: 'about' } },
  { label: 'Nossos Serviços', page: { name: 'services' } },
  { label: 'Cadastro', page: { name: 'register' } },
];

const GROUP_2_LINKS: NavItem[] = [
  { label: 'Profissionais', page: { name: 'professionals' } },
  { label: 'Ferramentas', page: { name: 'tools' } },
  { label: 'Vagas', page: { name: 'jobs' } },
  { label: 'Parceiros', page: { name: 'partners' } },
];

const GROUP_3_LINKS: NavItem[] = [
  { label: 'Aprender', page: { name: 'learn' } },
  { label: 'Comunidade', page: { name: 'community' } },
  { label: 'Contratos', page: { name: 'contracts' } },
  { label: 'Fale Conosco', page: { name: 'contact' } },
];

type NavGroup = 1 | 2 | 3;

function getNavGroup(pageName: Page['name']): NavGroup {
  if (
    ['professionals', 'professional-detail', 'tools', 'jobs', 'job-detail', 'post-job', 'partners'].includes(
      pageName,
    )
  ) {
    return 2;
  }
  if (['learn', 'community', 'contracts', 'contact'].includes(pageName)) {
    return 3;
  }
  return 1;
}

export default function Header() {
  const { user, signOut } = useAuth();
  const { page, navigate } = useNav();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signup');
  const [authUserType, setAuthUserType] = useState<UserType>('professional');

  const group = getNavGroup(page.name);
  const links = group === 2 ? GROUP_2_LINKS : group === 3 ? GROUP_3_LINKS : GROUP_1_LINKS;
  const showBackHome = group === 2 || group === 3;
  const showFullCtas = group === 1 || group === 2;

  const openAuth = (mode: 'signin' | 'signup', type: UserType) => {
    setAuthMode(mode);
    setAuthUserType(type);
    setAuthOpen(true);
    setMobileOpen(false);
  };

  const isActive = (target: Page) =>
    page.name === target.name ||
    (target.name === 'professionals' && page.name === 'professional-detail') ||
    (target.name === 'jobs' && ['job-detail', 'post-job'].includes(page.name));

  const goTo = (target: Page) => {
    navigate(target);
    setMobileOpen(false);
  };

  const renderNavLink = ({ label, page: target }: NavItem) => {
    const active = isActive(target);
    return (
      <button
        key={label}
        type="button"
        onClick={() => goTo(target)}
        aria-current={active ? 'page' : undefined}
        className={`group relative whitespace-nowrap py-2 text-sm font-semibold transition-colors duration-200 ${
          active ? 'text-[#9E472A]' : 'text-[#1B302C] hover:text-[#9E472A]'
        }`}
      >
        {label}
        <span
          className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-[#9E472A] transition-transform duration-300 ease-out ${
            active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
          }`}
        />
      </button>
    );
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#D6CFC7] bg-[#F5F2EB]/95 text-[#1B302C] shadow-sm backdrop-blur-md">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
          {/* Logo original adaptado ao fundo claro + retorno discreto nos Grupos 2 e 3 */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => goTo({ name: 'home' })}
              aria-label="OneClickObra - Início"
              className="focus:outline-none"
            >
              <Logo size="sm" variant="light" showSlogan={false} />
            </button>

            {showBackHome && (
              <button
                type="button"
                onClick={() => goTo({ name: 'home' })}
                className="hidden items-center gap-1 rounded-full border border-[#D6CFC7] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#5C4033] transition hover:border-[#9E472A] hover:text-[#9E472A] sm:inline-flex"
              >
                <ArrowLeft size={12} />
                <span>Home</span>
              </button>
            )}
          </div>

          {/* Navegação Contextual Desktop */}
          <nav
            aria-label={`Navegação principal — Grupo ${group}`}
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {links.map(renderNavLink)}
          </nav>

          {/* Ações Desktop */}
          <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
            {user ? (
              <>
                <button
                  type="button"
                  onClick={() => goTo({ name: 'dashboard' })}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D6CFC7] bg-white px-4 py-2 text-sm font-semibold text-[#1B302C] transition hover:border-[#1B302C]"
                >
                  <LayoutDashboard size={16} /> Painel
                </button>
                <button
                  type="button"
                  onClick={() => void signOut()}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-[#5C4033] transition hover:text-[#9E472A]"
                >
                  <LogOut size={16} /> Sair
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => openAuth('signin', 'professional')}
                  className={`whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                    showFullCtas
                      ? 'text-[#1B302C] hover:text-[#9E472A]'
                      : 'border border-[#1B302C] bg-transparent px-5 text-[#1B302C] hover:bg-[#1B302C] hover:text-[#F5F2EB]'
                  }`}
                >
                  Entrar
                </button>

                {showFullCtas && (
                  <>
                    <button
                      type="button"
                      onClick={() => openAuth('signup', 'professional')}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#9E472A] px-4 py-2 text-sm font-semibold text-[#F5F2EB] shadow-sm transition hover:bg-[#7D351E]"
                    >
                      <Users size={15} /> Sou Profissional
                    </button>
                    <button
                      type="button"
                      onClick={() => openAuth('signup', 'client')}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#1B302C] px-4 py-2 text-sm font-semibold text-[#F5F2EB] shadow-sm transition hover:bg-[#27433E]"
                    >
                      <Briefcase size={15} /> Contratar
                    </button>
                  </>
                )}
              </>
            )}
          </div>

          {/* Botão Mobile */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              className="rounded-lg border border-[#D6CFC7] bg-white p-2 text-[#1B302C] transition hover:border-[#9E472A] hover:text-[#9E472A]"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Faixa discreta de acesso rápido aos 3 grupos contextuais (Desktop) */}
        <div className="hidden border-t border-[#D6CFC7]/70 bg-white/80 lg:block">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-[11px] font-medium text-[#5C4033] sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B88A44]" aria-hidden="true" />
              Quem entende de obra, encontra na OneClickObra.
            </span>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => goTo({ name: 'home' })}
                className={`transition hover:text-[#9E472A] ${group === 1 ? 'font-bold text-[#9E472A]' : ''}`}
              >
                Institucional
              </button>
              <span className="text-[#D6CFC7]" aria-hidden="true">•</span>
              <button
                type="button"
                onClick={() => goTo({ name: 'professionals' })}
                className={`transition hover:text-[#9E472A] ${group === 2 ? 'font-bold text-[#9E472A]' : ''}`}
              >
                Plataforma &amp; Obras
              </button>
              <span className="text-[#D6CFC7]" aria-hidden="true">•</span>
              <button
                type="button"
                onClick={() => goTo({ name: 'learn' })}
                className={`transition hover:text-[#9E472A] ${group === 3 ? 'font-bold text-[#9E472A]' : ''}`}
              >
                Conteúdo &amp; Contratos
              </button>
            </div>
          </div>
        </div>

        {/* Drawer Mobile */}
        {mobileOpen && (
          <div className="border-t border-[#D6CFC7] bg-white px-4 py-4 shadow-lg lg:hidden">
            {showBackHome && (
              <button
                type="button"
                onClick={() => goTo({ name: 'home' })}
                className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#D6CFC7] bg-[#F5F2EB] px-3 py-1.5 text-xs font-semibold text-[#5C4033]"
              >
                <ArrowLeft size={13} />
                Voltar para Home
              </button>
            )}

            <nav aria-label="Navegação móvel" className="flex flex-col gap-2">
              {links.map(renderNavLink)}
            </nav>

            {/* Atalhos discretos para os demais grupos no mobile */}
            <div className="mt-4 flex flex-wrap gap-2 border-t border-[#D6CFC7]/70 pt-3">
              {group !== 1 && (
                <button
                  type="button"
                  onClick={() => goTo({ name: 'services' })}
                  className="rounded-full bg-[#F5F2EB] px-3 py-1 text-xs font-semibold text-[#5C4033]"
                >
                  Nossos Serviços
                </button>
              )}
              {group !== 2 && (
                <button
                  type="button"
                  onClick={() => goTo({ name: 'professionals' })}
                  className="rounded-full bg-[#F5F2EB] px-3 py-1 text-xs font-semibold text-[#5C4033]"
                >
                  Profissionais &amp; Ferramentas
                </button>
              )}
              {group !== 3 && (
                <button
                  type="button"
                  onClick={() => goTo({ name: 'contracts' })}
                  className="rounded-full bg-[#F5F2EB] px-3 py-1 text-xs font-semibold text-[#5C4033]"
                >
                  Contratos &amp; Aprender
                </button>
              )}
            </div>

            <div className="mt-4 flex flex-col gap-2 border-t border-[#D6CFC7]/70 pt-4">
              {user ? (
                <>
                  <button
                    type="button"
                    onClick={() => goTo({ name: 'dashboard' })}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#1B302C] px-4 py-2.5 text-sm font-semibold text-[#1B302C]"
                  >
                    <LayoutDashboard size={17} /> Painel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      void signOut();
                      setMobileOpen(false);
                    }}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D6CFC7] px-4 py-2.5 text-sm font-semibold text-[#5C4033]"
                  >
                    <LogOut size={17} /> Sair
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => openAuth('signin', 'professional')}
                    className="inline-flex w-full items-center justify-center rounded-full border border-[#1B302C] px-4 py-2.5 text-sm font-semibold text-[#1B302C]"
                  >
                    Entrar
                  </button>
                  {showFullCtas && (
                    <>
                      <button
                        type="button"
                        onClick={() => openAuth('signup', 'professional')}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#9E472A] px-4 py-3 text-sm font-semibold text-[#F5F2EB]"
                      >
                        <Users size={17} /> Sou Profissional
                      </button>
                      <button
                        type="button"
                        onClick={() => openAuth('signup', 'client')}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1B302C] px-4 py-3 text-sm font-semibold text-[#F5F2EB]"
                      >
                        <Briefcase size={17} /> Contratar
                      </button>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        defaultMode={authMode}
        defaultUserType={authUserType}
      />
    </>
  );
}
