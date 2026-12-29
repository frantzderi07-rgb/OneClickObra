import { useState } from 'react';
import { Briefcase, LayoutDashboard, LogOut, Menu, Users, X } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { useNav, type Page } from '@/lib/nav';
import type { UserType } from '@/lib/types';
import Logo from './Logo';
import AuthModal from './AuthModal';

export default function Header() {
  const { user, signOut } = useAuth();
  const { navigate } = useNav();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signup');
  const [authUserType, setAuthUserType] = useState<UserType>('professional');

  const openAuth = (mode: 'signin' | 'signup', type: UserType) => {
    setAuthMode(mode);
    setAuthUserType(type);
    setAuthOpen(true);
    setMobileOpen(false);
  };

  const goTo = (target: Page) => {
    navigate(target);
    setMobileOpen(false);
  };

  return (
    <>
      <style>{`
        @keyframes sloganCleanOrbit {
          0% {
            left: 24px;
            transform: translate3d(0, -27px, 0);
          }
          45% {
            left: calc(100% - 365px);
            transform: translate3d(0, -27px, 0);
          }
          50% {
            left: calc(100% - 365px);
            transform: translate3d(0, 27px, 0);
          }
          95% {
            left: 24px;
            transform: translate3d(0, 27px, 0);
          }
          100% {
            left: 24px;
            transform: translate3d(0, -27px, 0);
          }
        }
        .oneclick-clean-orbit-track {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }
        .oneclick-clean-slogan {
          position: absolute;
          top: 50%;
          margin-top: -9px;
          white-space: nowrap;
          font-size: 0.82rem;
          font-weight: 500;
          color: #111827;
          letter-spacing: 0.2px;
          will-change: left, transform;
          animation: sloganCleanOrbit 16s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .oneclick-clean-slogan {
            animation: none;
            left: 24px;
            transform: translate3d(0, -27px, 0);
          }
        }
      `}</style>

      <header className="sticky top-0 z-40 h-[82px] overflow-hidden border-b border-[#D6CFC7] bg-[#F5F2EB]/95 text-[#1B302C] shadow-sm backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div
            className="relative z-[15] flex h-full items-center"
          >
            <button
              type="button"
              onClick={() => goTo({ name: 'home' })}
              aria-label="OneClickObra - Início"
              className="shrink-0 focus:outline-none"
            >
              <Logo size="sm" variant="light" showSlogan={false} />
            </button>
          </div>

          <div className="oneclick-clean-orbit-track hidden md:block" aria-label="Slogan OneClickObra">
            <span className="oneclick-clean-slogan">
              Quem entende de obra, encontra na OneClickObra.
            </span>
          </div>

          <div
            className="relative z-[15] hidden h-full shrink-0 items-center gap-2.5 lg:flex"
          >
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
                  className="whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold text-[#1B302C] transition hover:text-[#9E472A]"
                >
                  Entrar
                </button>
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
          </div>

          <button
            type="button"
            className="relative z-[15] rounded-lg border border-[#D6CFC7] bg-white p-2 text-[#1B302C] transition hover:border-[#9E472A] hover:text-[#9E472A] lg:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-[#D6CFC7] bg-white px-4 py-4 shadow-lg lg:hidden">
            <div className="mb-3 overflow-hidden rounded-full bg-[#F5F2EB] px-3 py-2 text-center text-xs font-semibold text-[#5C4033]">
              Quem entende de obra, encontra na OneClickObra.
            </div>
            <div className="flex flex-col gap-2">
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
