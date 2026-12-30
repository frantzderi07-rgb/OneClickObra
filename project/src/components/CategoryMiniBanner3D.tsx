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
  image: string;
  bgFallback: string;
  defaultRoute: string;
  tabs: SubTab[];
}

const CATEGORIES: CategoryBannerItem[] = [
  {
    id: 0,
    number: '01 • Institucional',
    title: 'Institucional',
    desc: 'Conheca nossa historia, missao e valores na construcao civil.',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb1878d65?auto=format&fit=crop&w=800&q=80',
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
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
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
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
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
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setActiveIndex(getInitialIndex());
    setImgError(false);
  }, [currentRoute]);

  if (!currentRoute || currentRoute === 'home' || currentRoute === '/') {
    return null;
  }

  const activeCategory = CATEGORIES[activeIndex];

  const changeSlide = (direction: -1 | 1) => {
    const nextIndex =
      direction === 1
        ? (activeIndex + 1) % CATEGORIES.length
        : (activeIndex - 1 + CATEGORIES.length) % CATEGORIES.length;
    setActiveIndex(nextIndex);
    onNavigate(CATEGORIES[nextIndex].defaultRoute);
  };

  return (
    <section className="oco-mini-banner-wrap">
      <style>{`
        .oco-mini-banner-wrap {
          width: 100%;
          max-width: 1200px;
          margin: 14px auto 20px;
          padding: 0 16px;
          font-family: system-ui, -apple-system, sans-serif;
        }
        .oco-mini-hero {
          position: relative;
          width: 100%;
          min-height: 185px;
          border-radius: 20px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-shadow: 0 14px 32px rgba(15, 23, 19, 0.22);
          border: 1px solid rgba(255, 255, 255, 0.16);
        }
        .oco-mini-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: 1;
        }
        .oco-mini-overlay {
          position: absolute;
          inset: 0;
          z-index: 2;
          background: linear-gradient(90deg, rgba(15,23,19,.92) 0%, rgba(15,23,19,.72) 55%, rgba(15,23,19,.45) 100%);
        }
        .oco-mini-top {
          position: relative;
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 24px 10px;
          gap: 16px;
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
          font-size: 1.55rem;
          font-weight: 800;
          margin: 0 0 4px;
        }
        .oco-mini-desc {
          color: #e5e7eb;
          font-size: .88rem;
          margin: 0;
        }
        .oco-mini-arrows {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }
        .oco-mini-arrow-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,.3);
          color: #fff;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .oco-mini-tabs-bar {
          position: relative;
          z-index: 3;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 24px 14px;
          background: rgba(0,0,0,.35);
          backdrop-filter: blur(6px);
          border-top: 1px solid rgba(255,255,255,.14);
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
          .oco-mini-hero { min-height: 165px; }
          .oco-mini-top { padding: 14px 16px 8px; }
          .oco-mini-title { font-size: 1.25rem; }
          .oco-mini-desc { font-size: .78rem; }
          .oco-mini-tabs-bar { padding: 8px 16px 12px; }
        }
      `}</style>

      <div className="oco-mini-hero" style={{ background: activeCategory.bgFallback }}>
        {!imgError && (
          <img
            src={activeCategory.image}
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

          <div className="oco-mini-arrows">
            <button
              type="button"
              onClick={() => changeSlide(-1)}
              className="oco-mini-arrow-btn"
              style={{ backgroundColor: 'rgba(30,41,35,.85)' }}
              aria-label="Slide anterior"
            >
              &lt;
            </button>
            <button
              type="button"
              onClick={() => changeSlide(1)}
              className="oco-mini-arrow-btn"
              style={{ backgroundColor: 'rgba(163,77,40,.92)' }}
              aria-label="Proximo slide"
            >
              &gt;
            </button>
          </div>
        </div>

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
