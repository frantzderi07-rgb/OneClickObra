import { useEffect, useState } from 'react';
import Logo from './Logo';
import AuthModal from './AuthModal';
import type { UserType } from '@/lib/types';
import NavItemIcon from './NavItemIcon';
import { Building2, HardHat, LogIn } from 'lucide-react';

interface NavbarProps {
  currentRoute: string;
  activeSlideIndex?: number;
  onSlideChange?: (index: number) => void;
  onNavigate: (route: string) => void;
}

const SLIDE_MENUS: Record<0 | 1 | 2, { label: string; route: string }[]> = {
  0: [
    { label: 'Home', route: 'home' },
    { label: 'Sobre Nós', route: 'sobre-nos' },
    { label: 'Nossos Serviços', route: 'servicos' },
    { label: 'Cadastro', route: 'cadastro' },
  ],
  1: [
    { label: 'Início', route: 'home' },
    { label: 'Profissionais', route: 'professionals' },
    { label: 'Mapa & Vagas', route: 'vagas' },
    { label: 'Materiais', route: 'materiais' },
    { label: 'Comunidade', route: 'comunidade' },
  ],
  2: [
    { label: 'Contratos', route: 'contratos' },
    { label: 'Calculadora de Obra', route: 'calculadora' },
    { label: 'Guias & Dicas', route: 'guias' },
    { label: 'Orçamentos', route: 'orcamentos' },
    { label: 'Aprender', route: 'aprender' },
  ],
};

export default function Navbar({ currentRoute, activeSlideIndex = 1, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signup');
  const [authUserType, setAuthUserType] = useState<UserType>('professional');
  const normalizedSlideIndex = (activeSlideIndex === 0 || activeSlideIndex === 1 || activeSlideIndex === 2)
    ? activeSlideIndex
    : 1;

  useEffect(() => {
    const handleOpenAuth = () => {
      setAuthMode('signin');
      setAuthUserType('professional');
      setAuthOpen(true);
    };
    window.addEventListener('OneClickObra:open-auth', handleOpenAuth);
    return () => window.removeEventListener('OneClickObra:open-auth', handleOpenAuth);
  }, []);

  const handleNav = (route: string) => {
    setMobileMenuOpen(false);
    if (route === 'entrar') {
      setAuthMode('signin');
      setAuthUserType('professional');
      setAuthOpen(true);
      return;
    }
    if (route === 'sou-profissional') {
      setAuthMode('signup');
      setAuthUserType('professional');
      setAuthOpen(true);
      return;
    }
    if (route === 'contratar') {
      setAuthMode('signup');
      setAuthUserType('client');
      setAuthOpen(true);
      return;
    }
    onNavigate(route);
  };

  return (
    <>
    <header className="oco-unified-header">
      <style>{`
        .oco-unified-header {
          position: sticky;
          top: 0;
          z-index: 40;
          width: 100%;
          background-color: #ffffff;
          border-bottom: 1px solid rgba(30, 41, 35, 0.1);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
          font-family: system-ui, -apple-system, sans-serif;
        }
        .oco-top-slogan-strip {
          width: 100%;
          height: 26px;
          padding-left: 16px;
          background-color: #FFFDF9;
          border-bottom: 1px solid rgba(30, 41, 35, 0.06);
          overflow: hidden;
          display: flex;
          align-items: center;
          position: relative;
        }
        @keyframes ocoSmoothMarquee {
          0% { transform: translateX(100vw); }
          100% { transform: translateX(-100%); }
        }
        @media (max-width: 640px) {
          @keyframes ocoSmoothMarqueeMobile {
            0% { transform: translateX(100%); }
            100% { transform: translateX(-100%); }
          }
          .oco-slogan-runner {
            animation-name: ocoSmoothMarqueeMobile;
            animation-duration: 14s;
          }
        }
        .oco-slogan-runner {
          white-space: nowrap;
          font-size: 0.78rem;
          font-weight: 500;
          color: #111827;
          display: inline-block;
          animation: ocoSmoothMarquee 18s linear infinite;
        }
        .oco-nav-main {
          max-width: 1280px;
          margin: 0 auto;
          height: 68px;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }
        .oco-brand-btn {
          display: flex;
          align-items: center;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
          flex-shrink: 0;
        }
        .oco-center-tabs {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .oco-nav-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: transparent;
          border: none;
          color: #374151;
          font-size: 0.88rem;
          font-weight: 600;
          padding: 8px 14px;
          border-radius: 999px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .oco-nav-link:hover {
          background-color: #f3f4f6;
          color: #9E472A;
        }
        .oco-nav-link.active {
          background-color: #F5F2EB;
          color: #9E472A;
          font-weight: 700;
        }
        .oco-right-actions {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }
        .oco-btn-entrar {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: none;
          border: none;
          color: #1B302C;
          font-weight: 600;
          font-size: 0.9rem;
          padding: 8px 12px;
          cursor: pointer;
        }
        .oco-btn-entrar:hover { color: #9E472A; }
        .oco-btn-pro {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background-color: #9E472A;
          color: #fff;
          border: none;
          padding: 8px 16px;
          border-radius: 999px;
          font-size: 0.86rem;
          font-weight: 600;
          cursor: pointer;
        }
        .oco-btn-contratar {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background-color: #1B302C;
          color: #fff;
          border: none;
          padding: 8px 16px;
          border-radius: 999px;
          font-size: 0.86rem;
          font-weight: 600;
          cursor: pointer;
        }
        .oco-mobile-toggle {
          display: none;
          background: #f3f4f6;
          border: none;
          border-radius: 8px;
          padding: 8px 12px;
          font-size: 1.1rem;
          cursor: pointer;
          color: #1B302C;
        }
        .oco-mobile-drawer {
          display: none;
          flex-direction: column;
          gap: 6px;
          padding: 12px 20px 18px;
          background-color: #fff;
          border-top: 1px solid rgba(0, 0, 0, 0.08);
        }
        @media (max-width: 960px) {
          .oco-center-tabs, .oco-right-actions { display: none; }
          .oco-mobile-toggle { display: block; }
          .oco-mobile-drawer.open { display: flex; }
        }
      `}</style>

      <div className="oco-top-slogan-strip" aria-hidden="true">
        <span className="oco-slogan-runner">
          Quem entende de obra, encontra na OneClickObra.
        </span>
      </div>

      <div className="oco-nav-main">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="oco-brand-btn"
          aria-label="OneClickObra - Inicio"
        >
          <Logo size="sm" variant="light" showSlogan={false} />
        </button>

        <nav className="oco-center-tabs" aria-label="Menu principal">
          {SLIDE_MENUS[normalizedSlideIndex].map((item) => (
            <button
              key={item.route}
              type="button"
              onClick={() => handleNav(item.route)}
              className={`oco-nav-link ${currentRoute === item.route ? 'active' : ''}`}
            >
              <NavItemIcon route={item.route} label={item.label} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="oco-right-actions">
          <button type="button" onClick={() => handleNav('entrar')} className="oco-btn-entrar">
            <LogIn size={15} strokeWidth={2} aria-hidden="true" /> Entrar
          </button>
          <button type="button" onClick={() => handleNav('sou-profissional')} className="oco-btn-pro">
            <HardHat size={15} strokeWidth={2} aria-hidden="true" /> Sou Profissional
          </button>
          <button type="button" onClick={() => handleNav('contratar')} className="oco-btn-contratar">
            <Building2 size={15} strokeWidth={2} aria-hidden="true" /> Contratar
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="oco-mobile-toggle"
          aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      <div className={`oco-mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        {SLIDE_MENUS[normalizedSlideIndex].map((item) => (
          <button
            key={item.route}
            type="button"
            onClick={() => handleNav(item.route)}
            className={`oco-nav-link ${currentRoute === item.route ? 'active' : ''}`}
            style={{ textAlign: 'left' }}
          >
            <NavItemIcon route={item.route} label={item.label} />
            {item.label}
          </button>
        ))}
        <hr style={{ border: 'none', borderTop: '1px solid #e5e7eb', margin: '6px 0' }} />
        <button type="button" onClick={() => handleNav('entrar')} className="oco-btn-entrar" style={{ textAlign: 'left' }}>
          <LogIn size={15} strokeWidth={2} aria-hidden="true" /> Entrar
        </button>
        <button type="button" onClick={() => handleNav('sou-profissional')} className="oco-btn-pro">
          <HardHat size={15} strokeWidth={2} aria-hidden="true" /> Sou Profissional
        </button>
        <button type="button" onClick={() => handleNav('contratar')} className="oco-btn-contratar">
          <Building2 size={15} strokeWidth={2} aria-hidden="true" /> Contratar
        </button>
      </div>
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
