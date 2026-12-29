import React, { useState } from 'react';
import { useNav } from '@/lib/nav';
import AuthModal from './AuthModal';

interface SubLink {
  label: string;
  route: string;
  variant?: 'default' | 'primary' | 'dark';
}

interface SlideItem {
  id: number;
  number: string;
  title: string;
  shortDesc: string;
  image: string;
  bgFallback: string;
  mainRoute: string;
  subLinks: SubLink[];
}

interface HeroCarousel3DProps {
  onNavigate?: (route: string) => void;
  onSelectSlideIndex?: (index: number) => void;
}

const SLIDES: SlideItem[] = [
  {
    id: 0,
    number: '01',
    title: 'Institucional',
    shortDesc: 'Conheça nossa história, missão e valores na construção civil.',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb1878d65?auto=format&fit=crop&w=800&q=80',
    bgFallback: 'linear-gradient(135deg, #1e2923 0%, #374151 100%)',
    mainRoute: 'sobre-nos',
    subLinks: [
      { label: 'Home', route: 'home' },
      { label: 'Sobre Nós', route: 'sobre-nos' },
      { label: 'Nossos Serviços', route: 'servicos' },
    ],
  },
  {
    id: 1,
    number: '02',
    title: 'Plataforma & Obras',
    shortDesc: 'Encontre profissionais verificados e gerencie sua obra em um só lugar.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
    bgFallback: 'linear-gradient(135deg, #a34d28 0%, #1e2923 100%)',
    mainRoute: 'servicos',
    subLinks: [
      { label: 'Cadastro', route: 'cadastro' },
      { label: 'Entrar', route: 'entrar' },
      { label: 'Sou Profissional', route: 'sou-profissional', variant: 'primary' },
      { label: 'Contratar', route: 'contratar', variant: 'dark' },
    ],
  },
  {
    id: 2,
    number: '03',
    title: 'Conteúdo & Contratos',
    shortDesc: 'Modelos de contratos digitais e segurança jurídica para seu serviço.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    bgFallback: 'linear-gradient(135deg, #292524 0%, #78350f 100%)',
    mainRoute: 'contratos',
    subLinks: [
      { label: 'Nossos Serviços', route: 'servicos' },
      { label: 'Cadastro', route: 'cadastro' },
      { label: 'Contratar', route: 'contratar', variant: 'dark' },
    ],
  },
];

export default function OneClickObraHomeCarousel({
  onNavigate,
  onSelectSlideIndex,
}: HeroCarousel3DProps) {
  const { navigate } = useNav();
  const [activeIndex, setActiveIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});
  const [authOpen, setAuthOpen] = useState(false);

  const goTo = (route: string) => {
    if (onNavigate) {
      onNavigate(route);
    } else if (route === 'entrar') {
      setAuthOpen(true);
    } else {
      switch (route) {
        case 'home': navigate({ name: 'home' }); break;
        case 'sobre-nos': navigate({ name: 'about' }); break;
        case 'servicos': navigate({ name: 'services' }); break;
        case 'cadastro': navigate({ name: 'register' }); break;
        case 'sou-profissional': navigate({ name: 'professionals' }); break;
        case 'contratar':
        case 'vagas': navigate({ name: 'jobs' }); break;
        case 'contratos': navigate({ name: 'contracts' }); break;
        case 'aprender': navigate({ name: 'learn' }); break;
        case 'comunidade': navigate({ name: 'community' }); break;
        default: navigate({ name: 'home' });
      }
    }
  };

  const handleSlideLeft = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setActiveIndex((previous) => {
      const next = previous < SLIDES.length - 1 ? previous + 1 : 0;
      onSelectSlideIndex?.(next);
      return next;
    });
  };

  const handleSlideRight = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setActiveIndex((previous) => {
      const next = previous > 0 ? previous - 1 : SLIDES.length - 1;
      onSelectSlideIndex?.(next);
      return next;
    });
  };

  const getCardClass = (index: number) => {
    if (index === activeIndex) return 'oco-card oco-card-center';
    const isLeft =
      (index < activeIndex && !(activeIndex === SLIDES.length - 1 && index === 0)) ||
      (activeIndex === 0 && index === SLIDES.length - 1);
    return isLeft ? 'oco-card oco-card-left' : 'oco-card oco-card-right';
  };

  return (
    <div className="w-full py-6">
      <main className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-6 px-4">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (searchQuery.trim()) goTo('sou-profissional');
          }}
          className="flex w-full max-w-[640px] items-center rounded-full border border-[#d6cfc7] bg-white px-4 py-2 shadow-sm"
        >
          <span className="mr-3">🔍</span>
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Buscar por profissão, cidade, preço..."
            className="min-w-0 flex-1 border-0 bg-transparent text-[0.95rem] text-[#1e2923] outline-none"
          />
          <button type="submit" className="rounded-full bg-[#9e472a] px-6 py-2.5 text-sm font-semibold text-white">
            Buscar
          </button>
        </form>

        <div className="oco-carousel-root">
          <style>{`
            .oco-carousel-root {
              position: relative;
              width: 100%;
              max-width: 1120px;
              margin: 12px auto 28px;
              padding: 0 12px;
              display: flex;
              align-items: center;
              justify-content: center;
              overflow: hidden;
            }
            .oco-stage {
              position: relative;
              width: 100%;
              max-width: 440px;
              height: 340px;
              perspective: 1100px;
              margin: 0 auto;
            }
            .oco-card {
              position: absolute;
              inset: 0;
              background: #fff;
              border-radius: 20px;
              overflow: hidden;
              box-shadow: 0 16px 36px rgba(30,41,35,.14);
              border: 1px solid rgba(0,0,0,.08);
              display: flex;
              flex-direction: column;
              justify-content: space-between;
              transition: transform .55s cubic-bezier(.22,1,.36,1), opacity .55s ease;
              cursor: pointer;
            }
            .oco-card-center { transform: translate3d(0,0,0) rotateY(0deg) scale(1); opacity: 1; z-index: 20; }
            .oco-card-left { transform: translate3d(-66%,0,-180px) rotateY(22deg) scale(.84); opacity:.45; z-index:5; }
            .oco-card-right { transform: translate3d(66%,0,-180px) rotateY(-22deg) scale(.84); opacity:.45; z-index:5; }
            .oco-banner { position:relative; height:130px; width:100%; display:flex; flex-direction:column; justify-content:flex-end; padding:14px 18px; }
            .oco-banner img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }
            .oco-banner-overlay { position:absolute; inset:0; background:linear-gradient(to top,rgba(30,41,35,.9) 15%,rgba(30,41,35,.2) 100%); }
            .oco-badge { position:relative; z-index:2; align-self:flex-start; background:#a34d28; color:#fff; font-size:.72rem; font-weight:700; padding:2px 10px; border-radius:999px; margin-bottom:4px; }
            .oco-title { position:relative; z-index:2; color:#fff; font-size:1.45rem; font-weight:800; margin:0; line-height:1.15; }
            .oco-body { padding:12px 18px 6px; }
            .oco-desc { font-size:.88rem; color:#374151; line-height:1.4; margin:0; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
            .oco-pills { display:flex; flex-wrap:wrap; gap:6px; padding:10px 18px 14px; border-top:1px solid rgba(0,0,0,.06); background:#faf8f5; }
            .oco-pill { border:none; font-size:.75rem; font-weight:600; padding:6px 12px; border-radius:999px; cursor:pointer; }
            .oco-arrow { position:absolute; top:50%; transform:translateY(-50%); width:38px; height:38px; border-radius:50%; border:none; color:#fff; font-size:1.1rem; font-weight:bold; cursor:pointer; z-index:60; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(0,0,0,.25); }
            .oco-arrow-left { left:6px; background:#1e2923; }
            .oco-arrow-right { right:6px; background:#a34d28; }
            @media(max-width:640px) {
              .oco-stage { max-width:74vw; height:315px; }
              .oco-card-left { transform:translate3d(-52%,0,-160px) rotateY(20deg) scale(.82); opacity:.35; }
              .oco-card-right { transform:translate3d(52%,0,-160px) rotateY(-20deg) scale(.82); opacity:.35; }
              .oco-banner { height:112px; padding:12px 14px; }
              .oco-title { font-size:1.25rem; }
              .oco-body { padding:10px 14px 4px; }
              .oco-desc { font-size:.82rem; }
              .oco-pills { padding:8px 14px 12px; gap:5px; }
              .oco-pill { font-size:.7rem; padding:5px 10px; }
            }
          `}</style>

          <button type="button" onClick={handleSlideLeft} className="oco-arrow oco-arrow-left" aria-label="Slide anterior">&lt;</button>

          <div className="oco-stage">
            {SLIDES.map((slide, index) => (
              <div
                key={slide.id}
                onClick={() => goTo(slide.mainRoute)}
                className={getCardClass(index)}
                role="button"
                tabIndex={0}
                aria-label={`${slide.title}: abrir seção`}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    goTo(slide.mainRoute);
                  }
                }}
              >
                <div className="oco-banner" style={{ background: slide.bgFallback }}>
                  {!imgErrors[slide.id] && (
                    <img
                      src={slide.image}
                      alt={slide.title}
                      onError={() => setImgErrors((previous) => ({ ...previous, [slide.id]: true }))}
                    />
                  )}
                  <div className="oco-banner-overlay" />
                  <span className="oco-badge">{slide.number}</span>
                  <h2 className="oco-title">{slide.title}</h2>
                </div>

                <div className="oco-body">
                  <p className="oco-desc">{slide.shortDesc}</p>
                </div>

                <div className="oco-pills">
                  {slide.subLinks.map((link) => {
                    const bg = link.variant === 'primary' ? '#a34d28' : link.variant === 'dark' ? '#1e2923' : '#ece7df';
                    const color = link.variant ? '#ffffff' : '#1e2923';
                    return (
                      <button
                        key={link.label}
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          goTo(link.route);
                        }}
                        className="oco-pill"
                        style={{ background: bg, color }}
                      >
                        {link.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <button type="button" onClick={handleSlideRight} className="oco-arrow oco-arrow-right" aria-label="Próximo slide">&gt;</button>
        </div>
      </main>

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        defaultMode="signin"
        defaultUserType="professional"
      />
    </div>
  );
}
