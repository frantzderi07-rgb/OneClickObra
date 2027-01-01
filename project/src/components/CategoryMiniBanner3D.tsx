import { useEffect, useState } from 'react';
import NavItemIcon from './NavItemIcon';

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
      { label: 'Home', route: 'home' },
      { label: 'Sobre Nós', route: 'sobre-nos' },
      { label: 'Nossos Serviços', route: 'servicos' },
      { label: 'Cadastro', route: 'cadastro' },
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
      { label: 'Início', route: 'home' },
      { label: 'Profissionais', route: 'sou-profissional' },
      { label: 'Mapa & Vagas', route: 'vagas' },
      { label: 'Materiais', route: 'materiais' },
      { label: 'Comunidade', route: 'comunidade' },
      { label: 'Regiões & Cidades', route: 'vagas' },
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
      { label: 'Contratos', route: 'contratos' },
      { label: 'Calculadora de Obra', route: 'calculadora' },
      { label: 'Guias & Dicas', route: 'guias' },
      { label: 'Orçamentos', route: 'orcamentos' },
      { label: 'Aprender', route: 'aprender' },
    ],
  },
];

interface CategoryMiniBanner3DProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  activeSlideIndex?: number;
  onSlideChange?: (index: number) => void;
}

export default function CategoryMiniBanner3D({
  currentRoute,
  onNavigate,
  activeSlideIndex = 0,
  onSlideChange,
}: CategoryMiniBanner3DProps) {
  const normalizedIndex = activeSlideIndex === 0 || activeSlideIndex === 1 || activeSlideIndex === 2
    ? activeSlideIndex
    : 0;
  const activeIndex = normalizedIndex;
  const [bgPhotoIdx, setBgPhotoIdx] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setBgPhotoIdx(0);
    setImgError(false);
  }, [currentRoute, activeIndex]);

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
    onSlideChange?.(previousIndex);
    setBgPhotoIdx(0);
    setImgError(false);
    onNavigate(CATEGORIES[previousIndex].defaultRoute);
  };

  const handleNextSlide = () => {
    const nextIndex = (activeIndex + 1) % CATEGORIES.length;
    onSlideChange?.(nextIndex);
    setBgPhotoIdx(0);
    setImgError(false);
    onNavigate(CATEGORIES[nextIndex].defaultRoute);
  };

  const handleBannerClick = () => {
    console.log('Banner clicked:', activeCategory.title);
    onSlideChange?.(activeIndex);
    if (activeIndex === 0) onNavigate('sobre-nos');
    else if (activeIndex === 1) onNavigate('sou-profissional');
    else onNavigate('contratar');
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
          cursor: pointer;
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
          pointer-events: none;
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
          pointer-events: none;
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
        .oco-full-click-badge {
          display: inline-flex;
          align-items: center;
          margin-top: 14px;
          padding: 7px 12px;
          border: 1px solid rgba(255, 255, 255, 0.28);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.14);
          color: #fff;
          font-size: 0.78rem;
          font-weight: 700;
          text-shadow: 0 1px 6px rgba(0, 0, 0, 0.45);
        }
        .oco-full-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 14px;
        }
        .oco-full-tab {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          border: 1px solid rgba(255, 255, 255, 0.24);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.12);
          color: #fff;
          padding: 7px 12px;
          font-size: 0.76rem;
          font-weight: 700;
          cursor: pointer;
          pointer-events: auto;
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
          pointer-events: auto;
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

        @media (max-width: 768px) {
          .oco-full-hero { height: 360px; }
          .oco-full-hero-inner { padding: 0 56px; }
          .oco-full-title { font-size: 1.75rem; }
          .oco-full-desc { font-size: 0.9rem; }
          .oco-edge-arrow { width: 38px; height: 38px; font-size: 1.1rem; }
          .oco-edge-prev { left: 12px; }
          .oco-edge-next { right: 12px; }
        }
      `}</style>

      <div
        className="oco-full-hero"
        style={{ backgroundColor: '#0f1713' }}
        onClick={handleBannerClick}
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
          <span className="oco-full-click-badge">Clique na imagem para explorar →</span>
          <div className="oco-full-tabs">
            {activeCategory.tabs.map((tab) => (
              <button
                key={tab.label}
                type="button"
                className="oco-full-tab"
                onClick={(event) => {
                  event.stopPropagation();
                  onNavigate(tab.route);
                }}
              >
                <NavItemIcon route={tab.route} label={tab.label} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="oco-edge-arrow oco-edge-prev"
          onClick={(event) => {
            event.stopPropagation();
            handlePrevSlide();
          }}
          aria-label="Slide anterior"
        >
          &lt;
        </button>
        <button
          type="button"
          className="oco-edge-arrow oco-edge-next"
          onClick={(event) => {
            event.stopPropagation();
            handleNextSlide();
          }}
          aria-label="Próximo slide"
        >
          &gt;
        </button>
      </div>

    </>
  );
}
