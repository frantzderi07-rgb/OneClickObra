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
  bgFallback: string;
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
    bgFallback: 'linear-gradient(135deg, #1e2923 0%, #374151 100%)',
    defaultRoute: 'sobre-nos',
    tabs: [
      { label: 'Home', route: 'home' },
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
    bgFallback: 'linear-gradient(135deg, #a34d28 0%, #1e2923 100%)',
    defaultRoute: 'cadastro',
    tabs: [
      { label: 'Home', route: 'home' },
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
    bgFallback: 'linear-gradient(135deg, #292524 0%, #78350f 100%)',
    defaultRoute: 'contratar',
    tabs: [
      { label: 'Home', route: 'home' },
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

export default function CategoryMiniBanner3D({
  currentRoute,
  onNavigate,
}: CategoryMiniBanner3DProps) {
  const getInitialIndex = () => {
    if (
      currentRoute.includes('cadastro') ||
      currentRoute.includes('register') ||
      currentRoute.includes('entrar') ||
      currentRoute.includes('profissional') ||
      currentRoute.includes('professionals')
    ) {
      return 1;
    }
    if (
      currentRoute.includes('contratar') ||
      currentRoute.includes('jobs') ||
      currentRoute.includes('contrato') ||
      currentRoute.includes('contract')
    ) {
      return 2;
    }
    if (
      currentRoute.includes('sobre') ||
      currentRoute.includes('about') ||
      currentRoute.includes('servico') ||
      currentRoute.includes('service')
    ) {
      return 0;
    }
    return 0;
  };

  const [activeIndex, setActiveIndex] = useState(getInitialIndex);
  const [bgPhotoIdx, setBgPhotoIdx] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setActiveIndex(getInitialIndex());
    setBgPhotoIdx(0);
    setImgError(false);
  }, [currentRoute]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setBgPhotoIdx((previous) =>
        (previous + 1) % CATEGORIES[activeIndex].images.length
      );
      setImgError(false);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [activeIndex]);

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
    <section className="oco-sticky-banner-wrap">
      <style>{`
        .oco-sticky-banner-wrap {
          position: sticky;
          top: 76px;
          z-index: 80;
          width: 100%;
          max-width: 1200px;
          margin: 12px auto 22px;
          padding: 0 16px;
          font-family: system-ui, -apple-system, sans-serif;
        }
        .oco-mini-hero {
          position: relative;
          width: 100%;
          min-height: 235px;
          border-radius: 20px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-shadow: 0 16px 36px rgba(15, 23, 19, 0.28);
          border: 1px solid rgba(255, 255, 255, 0.18);
        }
        @keyframes ocoImageFade {
          0% {
            opacity: 0;
            transform: scale(1);
          }
          100% {
            opacity: 1;
            transform: scale(1.07);
          }
        }
        .oco-mini-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: 1;
          animation: ocoImageFade 5s ease-out forwards;
        }
        .oco-mini-overlay {
          position: absolute;
          inset: 0;
          z-index: 2;
          background: linear-gradient(90deg, rgba(15,23,19,.90) 0%, rgba(15,23,19,.68) 55%, rgba(15,23,19,.55) 100%);
        }
        .oco-mini-top {
          position: relative;
          z-index: 3;
          flex: 1;
          display: flex;
          align-items: center;
          padding: 20px 68px 14px;
        }
        .oco-mini-info { flex: 1; }
        .oco-mini-badge {
          display: inline-block;
          background: #a34d28;
          color: #fff;
          font-size: .72rem;
          font-weight: 700;
          padding: 3px 10px;
          border-radius: 999px;
          margin-bottom: 6px;
        }
        .oco-mini-title {
          color: #fff;
          font-size: 1.7rem;
          font-weight: 800;
          margin: 0 0 6px;
          text-shadow: 0 2px 8px rgba(0,0,0,.45);
        }
        .oco-mini-desc {
          color: #f3f4f6;
          font-size: .92rem;
          margin: 0;
          max-width: 680px;
          text-shadow: 0 1px 6px rgba(0,0,0,.5);
        }
        .oco-side-arrow {
          position: absolute;
          top: 42%;
          transform: translateY(-50%);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,.35);
          color: #fff;
          font-size: 1.15rem;
          font-weight: bold;
          cursor: pointer;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 14px rgba(0,0,0,.35);
          transition: transform .2s ease;
        }
        .oco-side-arrow:hover { transform: translateY(-50%) scale(1.08); }
        .oco-arrow-prev { left: 16px; background: rgba(30,41,35,.9); }
        .oco-arrow-next { right: 16px; background: rgba(163,77,40,.94); }
        .oco-mini-tabs-bar {
          position: relative;
          z-index: 3;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 24px 14px;
          background: rgba(0,0,0,.38);
          backdrop-filter: blur(8px);
          border-top: 1px solid rgba(255,255,255,.16);
          overflow-x: auto;
          white-space: nowrap;
          scrollbar-width: none;
        }
        .oco-mini-tabs-bar::-webkit-scrollbar { display: none; }
        .oco-mini-tab {
          border: 1px solid rgba(255,255,255,.25);
          background: rgba(255,255,255,.14);
          color: #fff;
          font-size: .78rem;
          font-weight: 600;
          padding: 6px 14px;
          border-radius: 999px;
          cursor: pointer;
          flex-shrink: 0;
          transition: all .2s ease;
        }
        .oco-mini-tab:hover { background: rgba(255,255,255,.28); }
        .oco-mini-tab.active {
          background: #fff;
          color: #1e2923;
          border-color: #fff;
          font-weight: 700;
        }
        @media (max-width: 640px) {
          .oco-sticky-banner-wrap { top: 68px; padding: 0 10px; }
          .oco-mini-hero { min-height: 205px; }
          .oco-mini-top { padding: 16px 52px 10px; }
          .oco-mini-title { font-size: 1.32rem; }
          .oco-mini-desc { font-size: .78rem; }
          .oco-side-arrow { width: 34px; height: 34px; font-size: 1rem; }
          .oco-arrow-prev { left: 10px; }
          .oco-arrow-next { right: 10px; }
          .oco-mini-tabs-bar { padding: 8px 16px 12px; }
        }
      `}</style>

      <div className="oco-mini-hero" style={{ background: activeCategory.bgFallback }}>
        {!imgError && (
          <img
            key={`${activeCategory.id}-${bgPhotoIdx}`}
            src={activeCategory.images[bgPhotoIdx]}
            alt={activeCategory.title}
            className="oco-mini-bg"
            onError={() => setImgError(true)}
          />
        )}
        <div className="oco-mini-overlay" />

        <div className="oco-mini-top">
          <div className="oco-mini-info">
            <span className="oco-mini-badge">{activeCategory.number}</span>
            <h1 className="oco-mini-title">{activeCategory.title}</h1>
            <p className="oco-mini-desc">{activeCategory.desc}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handlePrevSlide}
          className="oco-side-arrow oco-arrow-prev"
          aria-label="Slide anterior"
        >
          &lt;
        </button>
        <button
          type="button"
          onClick={handleNextSlide}
          className="oco-side-arrow oco-arrow-next"
          aria-label="Próximo slide"
        >
          &gt;
        </button>

        <div className="oco-mini-tabs-bar">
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
                className={`oco-mini-tab ${isActive ? 'active' : ''}`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
