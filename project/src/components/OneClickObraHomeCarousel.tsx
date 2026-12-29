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
  description: string;
  image: string;
  subLinks: SubLink[];
}

const SLIDES: SlideItem[] = [
  {
    id: 0,
    number: '01',
    title: 'Institucional',
    description: 'Conheça nossa história, missão e valores.',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb1878d65?auto=format&fit=crop&w=800&q=80',
    subLinks: [
      { label: 'Home', route: '/' },
      { label: 'Sobre Nós', route: '/sobre-nos' },
      { label: 'Nossos Serviços', route: '/servicos' },
    ],
  },
  {
    id: 1,
    number: '02',
    title: 'Plataforma & Obras',
    description: 'Encontre profissionais e gerencie sua obra em um só lugar.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
    subLinks: [
      { label: 'Home', route: '/' },
      { label: 'Sobre Nós', route: '/sobre-nos' },
      { label: 'Nossos Serviços', route: '/servicos' },
      { label: 'Cadastro', route: '/cadastro' },
      { label: 'Entrar', route: '/entrar' },
      { label: 'Sou Profissional →', route: '/sou-profissional', variant: 'primary' },
      { label: 'Contratar', route: '/contratar', variant: 'dark' },
    ],
  },
  {
    id: 2,
    number: '03',
    title: 'Conteúdo & Contratos',
    description: 'Modelos de contratos, artigos e segurança jurídica.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    subLinks: [
      { label: 'Aprender', route: '/aprender' },
      { label: 'Comunidade', route: '/comunidade', variant: 'primary' },
      { label: 'Contratos', route: '/contratos', variant: 'dark' },
    ],
  },
];

export default function OneClickObraHomeCarousel({
  onSelectSlideIndex,
}: {
  onSelectSlideIndex?: (index: number) => void;
}) {
  const { navigate } = useNav();
  const [activeIndex, setActiveIndex] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [authOpen, setAuthOpen] = useState(false);

  const handleSlideLeft = () => {
    setActiveIndex((prev) => {
      const next = prev < SLIDES.length - 1 ? prev + 1 : 0;
      onSelectSlideIndex?.(next);
      return next;
    });
  };

  const handleSlideRight = () => {
    setActiveIndex((prev) => {
      const next = prev > 0 ? prev - 1 : SLIDES.length - 1;
      onSelectSlideIndex?.(next);
      return next;
    });
  };

  const selectIndex = (index: number) => {
    setActiveIndex(index);
    onSelectSlideIndex?.(index);
  };

  const handleRouteClick = (e: React.MouseEvent<HTMLAnchorElement>, route: string) => {
    e.preventDefault();
    if (route === '/' || route === '/sobre-nos' || route === '/servicos') {
      if (route === '/') navigate({ name: 'home' });
      else if (route === '/sobre-nos') navigate({ name: 'about' });
      else if (route === '/servicos') navigate({ name: 'services' });
    } else if (route === '/cadastro') {
      navigate({ name: 'register' });
    } else if (route === '/entrar') {
      setAuthOpen(true);
    } else if (route === '/sou-profissional') {
      navigate({ name: 'professionals' });
    } else if (route === '/contratar') {
      navigate({ name: 'jobs' });
    } else if (route === '/aprender') {
      navigate({ name: 'learn' });
    } else if (route === '/comunidade') {
      navigate({ name: 'community' });
    } else if (route === '/contratos') {
      navigate({ name: 'contracts' });
    } else {
      navigate({ name: 'home' });
    }
  };

  const getCardStyle = (index: number): React.CSSProperties => {
    if (index === activeIndex) {
      return {
        transform: 'translate3d(0, 0, 0) rotateY(0deg) scale(1)',
        opacity: 1,
        zIndex: 10,
      };
    }

    const isLeft =
      (index < activeIndex && !(activeIndex === SLIDES.length - 1 && index === 0)) ||
      (activeIndex === 0 && index === SLIDES.length - 1);

    if (isLeft) {
      return {
        transform: 'translate3d(-68%, 0, -160px) rotateY(18deg) scale(0.88)',
        opacity: 0.8,
        zIndex: 5,
      };
    }

    return {
      transform: 'translate3d(68%, 0, -160px) rotateY(-18deg) scale(0.88)',
      opacity: 0.8,
      zIndex: 5,
    };
  };

  return (
    <div className="w-full py-6">
      <div style={styles.page}>
        <main style={styles.mainContent}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (searchQuery.trim()) {
                navigate({ name: 'professionals' });
              }
            }}
            style={styles.searchBar}
          >
            <span style={styles.searchIcon}>🔍</span>
            <input
              type="text"
              placeholder="Buscar por profissão, cidade, preço..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={styles.searchInput}
            />
            <button type="submit" style={styles.searchButton}>
              Buscar
            </button>
          </form>

          <div style={styles.carouselWrapper}>
            <button
              onClick={handleSlideLeft}
              style={{ ...styles.arrowBtn, backgroundColor: '#1e2923' }}
              aria-label="Glise agòch"
            >
              &lt;
            </button>

            <div style={styles.stage}>
              {SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <div
                    key={slide.id}
                    onClick={() => !isActive && selectIndex(index)}
                    style={{
                      ...styles.card,
                      ...getCardStyle(index),
                      cursor: isActive ? 'default' : 'pointer',
                    }}
                  >
                    <div style={styles.cardTopSplit}>
                      <div style={styles.cardInfoSide}>
                        <h2 style={styles.cardTitle}>{slide.title}</h2>
                        <p style={styles.cardDesc}>{slide.description}</p>
                        <span style={styles.badge}>
                          {slide.number} {isActive ? '• Ativo' : ''}
                        </span>
                      </div>

                      <div style={styles.cardImageSide}>
                        <img
                          src={slide.image}
                          alt={slide.title}
                          style={styles.cardImage}
                        />
                      </div>
                    </div>

                    <div style={styles.pillsContainer}>
                      {slide.subLinks.map((link) => {
                        let pillStyle = styles.pillDefault;
                        if (link.variant === 'primary') pillStyle = styles.pillPrimary;
                        if (link.variant === 'dark') pillStyle = styles.pillDark;

                        return (
                          <a
                            key={link.label}
                            href={link.route}
                            onClick={(e) => handleRouteClick(e, link.route)}
                            style={{ ...styles.pillBase, ...pillStyle }}
                          >
                            {link.label}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={handleSlideRight}
              style={{ ...styles.arrowBtn, backgroundColor: '#a34d28' }}
              aria-label="Glise adwat"
            >
              &gt;
            </button>
          </div>
        </main>
      </div>
      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        defaultMode="signin"
        defaultUserType="professional"
      />
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    width: '100%',
    color: '#1e2923',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  mainContent: {
    width: '100%',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 16px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '24px',
  },
  searchBar: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    border: '1px solid #d6cfc7',
    borderRadius: '9999px',
    padding: '8px 16px',
    width: '100%',
    maxWidth: '640px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
  },
  searchIcon: { marginRight: '12px', fontSize: '1.1rem' },
  searchInput: {
    flex: 1,
    border: 'none',
    outline: 'none',
    fontSize: '0.95rem',
    backgroundColor: 'transparent',
    color: '#1e2923',
  },
  searchButton: {
    backgroundColor: '#9e472a',
    color: '#ffffff',
    border: 'none',
    borderRadius: '9999px',
    padding: '10px 24px',
    fontWeight: 600,
    cursor: 'pointer',
  },
  carouselWrapper: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    position: 'relative',
    gap: '12px',
    minHeight: '380px',
    perspective: '1200px',
    overflow: 'hidden',
    padding: '20px 0',
  },
  stage: {
    position: 'relative',
    width: '100%',
    maxWidth: '780px',
    height: '340px',
    transformStyle: 'preserve-3d',
  },
  card: {
    position: 'absolute',
    top: 0,
    left: '10%',
    width: '80%',
    height: '100%',
    backgroundColor: '#ffffff',
    borderRadius: '24px',
    border: '1px solid #d6cfc7',
    boxShadow: '0 12px 32px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: '24px',
    transition: 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.5s ease',
    backfaceVisibility: 'hidden',
  },
  cardTopSplit: { display: 'flex', justifyContent: 'space-between', gap: '16px', alignItems: 'flex-start' },
  cardInfoSide: { flex: 1 },
  cardTitle: { fontSize: '1.4rem', fontWeight: 800, color: '#1b302c', marginBottom: '8px' },
  cardDesc: { fontSize: '0.9rem', color: '#5c4033', lineHeight: 1.4, marginBottom: '12px' },
  badge: {
    display: 'inline-block',
    backgroundColor: '#f5f2eb',
    color: '#9e472a',
    fontSize: '0.75rem',
    fontWeight: 700,
    padding: '4px 10px',
    borderRadius: '9999px',
  },
  cardImageSide: {
    width: '120px',
    height: '90px',
    borderRadius: '16px',
    overflow: 'hidden',
    flexShrink: 0,
    backgroundColor: '#f5f2eb',
  },
  cardImage: { width: '100%', height: '100%', objectFit: 'cover' },
  pillsContainer: { display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '16px' },
  pillBase: {
    padding: '6px 14px',
    borderRadius: '9999px',
    fontSize: '0.8rem',
    fontWeight: 600,
    textDecoration: 'none',
  },
  pillDefault: { backgroundColor: '#f5f2eb', color: '#1e2923', border: '1px solid #d6cfc7' },
  pillPrimary: { backgroundColor: '#9e472a', color: '#ffffff' },
  pillDark: { backgroundColor: '#1b302c', color: '#ffffff' },
  arrowBtn: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    color: '#ffffff',
    border: 'none',
    fontWeight: 700,
    fontSize: '1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    zIndex: 20,
    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
    flexShrink: 0,
  },
};
