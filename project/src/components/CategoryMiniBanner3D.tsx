import { useEffect, useState } from 'react';

interface SubTab {
  label: string;
  route: string;
}

interface CategoryBannerItem {
  id: number;
  number: string;
  title: string;
  desc: string;
  images: string[];
  defaultRoute: string;
  tabs: SubTab[];
}

const CATEGORIES: CategoryBannerItem[] = [
  {
    id: 0,
    number: '01 • Institucional',
    title: 'Institucional',
    desc: 'Conheça nossa história, missão e valores na construção civil.',
    images: [
      'https://images.unsplash.com/photo-1541888946425-d0fbb1878d65?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1400&q=85',
    ],
    defaultRoute: 'sobre-nos',
    tabs: [
      { label: '🏠 Home', route: 'home' },
      { label: 'Sobre Nós', route: 'sobre-nos' },
      { label: 'Nossos Serviços', route: 'servicos' },
    ],
  },
  {
    id: 1,
    number: '02 • Plataforma & Obras',
    title: 'Plataforma & Obras',
    desc: 'Encontre profissionais verificados e gerencie sua obra em um só lugar.',
    images: [
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=85',
    ],
    defaultRoute: 'cadastro',
    tabs: [
      { label: '🏠 Home', route: 'home' },
      { label: 'Cadastro', route: 'cadastro' },
      { label: 'Entrar', route: 'entrar' },
      { label: 'Sou Profissional', route: 'sou-profissional' },
      { label: 'Contratar', route: 'contratar' },
    ],
  },
  {
    id: 2,
    number: '03 • Conteúdo & Contratos',
    title: 'Conteúdo & Contratos',
    desc: 'Modelos de contratos digitais, artigos e segurança jurídica para sua obra.',
    images: [
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=85',
    ],
    defaultRoute: 'contratar',
    tabs: [
      { label: '🏠 Home', route: 'home' },
      { label: 'Nossos Serviços', route: 'servicos' },
      { label: 'Cadastro', route: 'cadastro' },
      { label: 'Contratar', route: 'contratar' },
    ],
  },
];

interface CategoryMiniBanner3DProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
}

function getInitialIndex(currentRoute: string): number {
  if (currentRoute.includes('cadastro') || currentRoute.includes('register')) return 1;
  if (currentRoute.includes('entrar')) return 1;
  if (currentRoute.includes('profissional') || currentRoute.includes('professionals')) return 1;
  if (currentRoute.includes('contratar') || currentRoute.includes('jobs')) return 2;
  if (currentRoute.includes('contrato') || currentRoute.includes('contract')) return 2;
  if (currentRoute.includes('sobre') || currentRoute.includes('about')) return 0;
  if (currentRoute.includes('servico') || currentRoute.includes('service')) return 0;
  return 0;
}

export default function CategoryMiniBanner3D({
  currentRoute,
  onNavigate,
}: CategoryMiniBanner3DProps) {
  const [activeIndex, setActiveIndex] = useState(() => getInitialIndex(currentRoute));
  const [bgPhotoIdx, setBgPhotoIdx] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setActiveIndex(getInitialIndex(currentRoute));
    setBgPhotoIdx(0);
    setImgError(false);
  }, [currentRoute]);

  useEffect(() => {
    if (!currentRoute || currentRoute === 'home' || currentRoute === '/') return;

    const timer = window.setInterval(() => {
      setBgPhotoIdx((previous) =>
        (previous + 1) % CATEGORIES[activeIndex].images.length
      );
      setImgError(false);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [activeIndex, currentRoute]);

  if (!currentRoute || currentRoute === 'home' || currentRoute === '/') {
    return null;
  }

  const activeCategory = CATEGORIES[activeIndex];

  const handlePrevSlide = () => {
    const previousIndex =
      (activeIndex - 1 + CATEGORIES.length) % CATEGORIES.length;
    setActiveIndex(previousIndex);
    setBgPhotoIdx(0);
    setImgError(false);
    onNavigate(CATEGORIES[previousIndex].defaultRoute);
  };

  const handleNextSlide = () => {
    const nextIndex = (activeIndex + 1) % CATEGORIES.length;
    setActiveIndex(nextIndex);
    setBgPhotoIdx(0);
    setImgError(false);
    onNavigate(CATEGORIES[nextIndex].defaultRoute);
  };

  return (
    <>
      <style>{`
        .oco-full-hero {
          position: relative;
          width: 100%;
          height: 500px;
          background-color: #0f1713;
          overflow: hidden;
          display: flex;
          align-items: center;
          font-family: system-ui, -apple-system, sans-serif;
        }
        @keyframes ocoHeroZoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.06); }
        }
        .oco-full-hero-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: 1;
          transition: opacity 0.9s ease-in-out;
          animation: ocoHeroZoom 5s ease-out infinite alternate;
        }
        .oco-full-hero-mask {
          position: absolute;
          inset: 0;
          z-index: 2;
          background: linear-gradient(
            90deg,
            rgba(15, 23, 19, 0.92) 0%,
            rgba(15, 23, 19, 0.65) 55%,
            rgba(15, 23, 19, 0.48) 100%
          );
        }
        .oco-full-hero-inner {
          position: relative;
          z-index: 3;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 84px;
        }
        .oco-full-badge {
          display: inline-block;
          background-color: #a34d28;
          color: #fff;
          font-size: 0.8rem;
          font-weight: 700;
          padding: 5px 14px;
          border-radius: 999px;
          margin-bottom: 14px;
        }
        .oco-full-title {
          color: #fff;
          font-size: 2.6rem;
          font-weight: 800;
          margin: 0 0 12px;
          line-height: 1.15;
          text-shadow: 0 2px 12px rgba(0, 0, 0, 0.5);
        }
        .oco-full-desc {
          color: #f3f4f6;
          font-size: 1.08rem;
          line-height: 1.5;
          margin: 0;
          max-width: 640px;
          text-shadow: 0 1px 8px rgba(0, 0, 0, 0.5);
        }
        .oco-edge-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 48px;
          height: 48px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.35);
          color: #fff;
          font-size: 1.3rem;
          font-weight: bold;
          cursor: pointer;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.4);
          transition: transform 0.2s ease;
        }
        .oco-edge-arrow:hover { transform: translateY(-50%) scale(1.08); }
        .oco-edge-prev { left: 24px; background-color: rgba(30, 41, 35, 0.92); }
        .oco-edge-next { right: 24px; background-color: rgba(163, 77, 40, 0.95); }

        .oco-sticky-subnav {
          position: sticky;
          top: 68px;
          z-index: 85;
          width: 100%;
          background-color: #161d19;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
          border-bottom: 1px solid rgba(0, 0, 0, 0.25);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.18);
          font-family: system-ui, -apple-system, sans-serif;
        }
        .oco-sticky-subnav-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 12px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          overflow-x: auto;
          white-space: nowrap;
          scrollbar-width: none;
        }
        .oco-sticky-subnav-inner::-webkit-scrollbar { display: none; }
        .oco-subnav-tabs {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .oco-subnav-pill {
          border: 1px solid rgba(255, 255, 255, 0.24);
          background-color: rgba(255, 255, 255, 0.1);
          color: #fff;
          font-size: 0.84rem;
          font-weight: 600;
          padding: 7px 16px;
          border-radius: 999px;
          cursor: pointer;
          flex-shrink: 0;
          transition: all 0.2s ease;
        }
        .oco-subnav-pill:hover { background-color: rgba(255, 255, 255, 0.22); }
        .oco-subnav-pill.active {
          background-color: #fff;
          color: #161d19;
          border-color: #fff;
          font-weight: 700;
        }

        @media (max-width: 768px) {
          .oco-full-hero { height: 360px; }
          .oco-full-hero-inner { padding: 0 56px; }
          .oco-full-title { font-size: 1.75rem; }
          .oco-full-desc { font-size: 0.9rem; }
          .oco-edge-arrow { width: 38px; height: 38px; font-size: 1.1rem; }
          .oco-edge-prev { left: 12px; }
          .oco-edge-next { right: 12px; }
          .oco-sticky-subnav { top: 68px; }
          .oco-sticky-subnav-inner { padding: 10px 12px; }
          .oco-subnav-pill { font-size: 0.78rem; padding: 7px 12px; }
        }
      `}</style>

      <div
        className="oco-full-hero"
        style={{ backgroundColor: '#0f1713' }}
      >
        {!imgError && (
          <img
            key={`${activeCategory.id}-${bgPhotoIdx}`}
            src={activeCategory.images[bgPhotoIdx]}
            alt={activeCategory.title}
            className="oco-full-hero-img"
            onError={() => setImgError(true)}
          />
        )}
        <div className="oco-full-hero-mask" />

        <div className="oco-full-hero-inner">
          <span className="oco-full-badge">{activeCategory.number}</span>
          <h1 className="oco-full-title">{activeCategory.title}</h1>
          <p className="oco-full-desc">{activeCategory.desc}</p>
        </div>

        <button
          type="button"
          className="oco-edge-arrow oco-edge-prev"
          onClick={handlePrevSlide}
          aria-label="Slide anterior"
        >
          &lt;
        </button>
        <button
          type="button"
          className="oco-edge-arrow oco-edge-next"
          onClick={handleNextSlide}
          aria-label="Próximo slide"
        >
          &gt;
        </button>
      </div>

      <nav className="oco-sticky-subnav" aria-label="Categorias e páginas">
        <div className="oco-sticky-subnav-inner">
          <div className="oco-subnav-tabs">
            {activeCategory.tabs.map((tab) => {
              const isActive =
                (tab.route === 'sobre-nos' && currentRoute === 'about') ||
                (tab.route === 'servicos' && currentRoute === 'services') ||
                (tab.route === 'cadastro' && currentRoute === 'register') ||
                (tab.route === 'sou-profissional' && currentRoute === 'professionals') ||
                (tab.route === 'contratar' && currentRoute === 'jobs') ||
                tab.route === currentRoute;

              return (
                <button
                  key={tab.route}
                  type="button"
                  onClick={() => onNavigate(tab.route)}
                  className={`oco-subnav-pill ${isActive ? 'active' : ''}`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}
