import React, { useState } from 'react';
import { useNav } from '@/lib/nav';
import AuthModal from './AuthModal';
import NavItemIcon from './NavItemIcon';

interface SubLink {
  label: string;
  route: string;
  variant?: 'default' | 'primary' | 'light';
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
  onSlideChange?: (index: number) => void;
  activeSlideIndex?: number;
}

const SLIDES: SlideItem[] = [
  {
    id: 0,
    number: '01 • Institucional',
    title: 'Institucional',
    shortDesc: 'Conheça nossa história, missão e valores para modernizar a construção civil.',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb1878d65?auto=format&fit=crop&w=800&q=80',
    bgFallback: 'linear-gradient(135deg, #263026 0%, #374151 100%)',
    mainRoute: 'sobre-nos',
    subLinks: [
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
    shortDesc: 'Encontre profissionais verificados e gerencie sua obra em um só lugar.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
    bgFallback: 'linear-gradient(135deg, #9E472A 0%, #263026 100%)',
    mainRoute: 'cadastro',
    subLinks: [
      { label: 'Início', route: 'home' },
      { label: 'Profissionais', route: 'sou-profissional' },
      { label: 'Mapa & Vagas', route: 'vagas' },
      { label: 'Materiais', route: 'materiais', variant: 'primary' },
      { label: 'Comunidade', route: 'comunidade', variant: 'light' },
      { label: 'Regiões & Cidades', route: 'vagas' },
    ],
  },
  {
    id: 2,
    number: '03 • Conteúdo & Contratos',
    title: 'Conteúdo & Contratos',
    shortDesc: 'Modelos de contratos digitais e segurança jurídica para seu serviço.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    bgFallback: 'linear-gradient(135deg, #292524 0%, #78350f 100%)',
    mainRoute: 'contratar',
    subLinks: [
      { label: 'Contratos', route: 'contratos' },
      { label: 'Calculadora de Obra', route: 'calculadora' },
      { label: 'Guias & Dicas', route: 'guias' },
      { label: 'Orçamentos', route: 'orcamentos', variant: 'light' },
      { label: 'Aprender', route: 'aprender' },
    ],
  },
];

export default function OneClickObraHomeCarousel({
  onNavigate,
  onSlideChange,
  activeSlideIndex,
}: HeroCarousel3DProps) {
  const { navigate } = useNav();
  const activeIndex = activeSlideIndex ?? 1;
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
        case 'materiais':
        case 'calculadora': navigate({ name: 'tools' }); break;
        case 'comunidade': navigate({ name: 'community' }); break;
        case 'orcamentos': navigate({ name: 'budgets' }); break;
        case 'guias': navigate({ name: 'learn' }); break;
        case 'sou-profissional': navigate({ name: 'professionals' }); break;
        case 'contratar':
        case 'vagas': navigate({ name: 'jobs' }); break;
        case 'contratos': navigate({ name: 'contracts' }); break;
        case 'aprender': navigate({ name: 'learn' }); break;
        default: navigate({ name: 'home' });
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCardClick = (slide: SlideItem) => {
    console.log('Carousel clicked:', slide.title);
    onSlideChange?.(slide.id);
    goTo(slide.mainRoute);
  };

  const handleSlideLeft = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    const next = activeIndex < SLIDES.length - 1 ? activeIndex + 1 : 0;
    onSlideChange?.(next);
  };

  const handleSlideRight = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    const next = activeIndex > 0 ? activeIndex - 1 : SLIDES.length - 1;
    onSlideChange?.(next);
  };

  const getCardClass = (index: number) => {
    if (index === activeIndex) return 'oco-hero-card oco-hero-center';
    const isLeft =
      (index < activeIndex && !(activeIndex === SLIDES.length - 1 && index === 0)) ||
      (activeIndex === 0 && index === SLIDES.length - 1);
    return isLeft ? 'oco-hero-card oco-hero-left' : 'oco-hero-card oco-hero-right';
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
            className="min-w-0 flex-1 border-0 bg-transparent text-[0.95rem] text-[#263026] outline-none"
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
              max-width: 520px;
              height: 360px;
              perspective: 1200px;
              margin: 0 auto;
            }
            .oco-hero-card {
              position: absolute;
              inset: 0;
              border-radius: 22px;
              overflow: hidden;
              box-shadow: 0 22px 45px rgba(15,23,19,.28);
              border: 1px solid rgba(255,255,255,.18);
              transition: transform .55s cubic-bezier(.22,1,.36,1), opacity .55s ease;
              cursor: pointer;
            }
            .oco-hero-center { transform: translate3d(0,0,0) rotateY(0deg) scale(1); opacity:1; z-index:20; }
            .oco-hero-left { transform: translate3d(-66%,0,0) rotateY(22deg) scale(1); opacity:.55; z-index:5; }
            .oco-hero-right { transform: translate3d(66%,0,0) rotateY(-22deg) scale(1); opacity:.55; z-index:5; }
            .oco-bg-img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; z-index:1; }
            .oco-bg-overlay { position:absolute; inset:0; z-index:2; background:linear-gradient(to top,rgba(15,23,19,.95) 18%,rgba(15,23,19,.62) 58%,rgba(15,23,19,.28) 100%); }
            .oco-foreground { position:relative; z-index:3; height:100%; padding:22px 24px; display:flex; flex-direction:column; justify-content:flex-end; }
            .oco-hero-badge { align-self:flex-start; background:rgba(163,77,40,.92); color:#fff; font-size:.74rem; font-weight:700; padding:4px 12px; border-radius:999px; margin-bottom:8px; letter-spacing:.3px; }
            .oco-hero-title { color:#fff; font-size:1.85rem; font-weight:800; margin:0 0 8px; line-height:1.15; text-shadow:0 2px 10px rgba(0,0,0,.45); }
            .oco-hero-desc { color:#f3f4f6; font-size:.94rem; line-height:1.45; margin:0 0 18px; max-width:95%; text-shadow:0 1px 6px rgba(0,0,0,.5); }
            .oco-bottom-tabs { display:flex; flex-wrap:wrap; align-items:center; gap:8px; padding-top:14px; border-top:1px solid rgba(255,255,255,.18); }
            .oco-pill { display:inline-flex; align-items:center; gap:6px; border:none; font-size:.78rem; font-weight:600; padding:7px 14px; border-radius:999px; cursor:pointer; transition:transform .2s ease; }
            .oco-pill:hover { transform:translateY(-1px); }
            .oco-pill { border:none; font-size:.75rem; font-weight:600; padding:6px 12px; border-radius:999px; cursor:pointer; }
            .oco-arrow { position:absolute; top:50%; transform:translateY(-50%); width:38px; height:38px; border-radius:50%; border:none; color:#fff; font-size:1.1rem; font-weight:bold; cursor:pointer; z-index:60; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(0,0,0,.25); }
            .oco-arrow-left { left:6px; background:#263026; }
            .oco-arrow-right { right:6px; background:#9E472A; }
            .oco-hero-arrow { position:absolute; top:50%; transform:translateY(-50%); width:42px; height:42px; border-radius:50%; border:1px solid rgba(255,255,255,.25); color:#fff; font-size:1.15rem; font-weight:bold; cursor:pointer; z-index:60; display:flex; align-items:center; justify-content:center; box-shadow:0 6px 16px rgba(0,0,0,.3); }
            .oco-hero-arrow-left { left:4px; background:rgba(30,41,35,.9); }
            .oco-hero-arrow-right { right:4px; background:rgba(163,77,40,.92); }
            @media(max-width:640px) {
              .oco-stage { max-width:78vw; height:310px; }
              .oco-hero-left { transform:translate3d(-50%,0,0) rotateY(20deg) scale(1); opacity:.4; }
              .oco-hero-right { transform:translate3d(50%,0,0) rotateY(-20deg) scale(1); opacity:.4; }
              .oco-foreground { padding:16px; }
              .oco-hero-title { font-size:1.4rem; }
              .oco-hero-desc { font-size:.82rem; margin-bottom:12px; }
              .oco-bottom-tabs { gap:6px; padding-top:10px; }
              .oco-pill { font-size:.72rem; padding:6px 11px; }
              .oco-hero-arrow { width:36px; height:36px; left:4px; }
              .oco-hero-arrow-right { left:auto; right:4px; }
            }
          `}</style>

          <button type="button" onClick={handleSlideLeft} className="oco-hero-arrow oco-hero-arrow-left" aria-label="Anterior">&lt;</button>

          <div className="oco-stage">
            {SLIDES.map((slide, index) => (
              <div
                key={slide.id}
                onClick={() => handleCardClick(slide)}
                className={getCardClass(index)}
                role="button"
                tabIndex={0}
                aria-label={`${slide.title}: abrir seção`}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handleCardClick(slide);
                  }
                }}
              >
                <div style={{ position: 'absolute', inset: 0, background: slide.bgFallback }} />
                {!imgErrors[slide.id] && (
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="oco-bg-img"
                    onError={() => setImgErrors((previous) => ({ ...previous, [slide.id]: true }))}
                  />
                )}
                <div className="oco-bg-overlay" />
                <div className="oco-foreground">
                  <span className="oco-hero-badge">{slide.number}</span>
                  <h2 className="oco-hero-title">{slide.title}</h2>
                  <p className="oco-hero-desc">{slide.shortDesc}</p>
                  <div className="oco-bottom-tabs">
                  {slide.subLinks.map((link) => {
                    const bg =
                      link.variant === 'primary'
                        ? '#9E472A'
                        : link.variant === 'light'
                          ? '#f5f2eb'
                          : '#FFFDF9';
                    const color = link.variant === 'light' ? '#263026' : link.variant ? '#ffffff' : '#263026';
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
                        <NavItemIcon route={link.route} label={link.label} />
                        {link.label}
                      </button>
                    );
                  })}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button type="button" onClick={handleSlideRight} className="oco-hero-arrow oco-hero-arrow-right" aria-label="Próximo">&gt;</button>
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
