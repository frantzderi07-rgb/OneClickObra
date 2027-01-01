import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Page =
  | { name: 'home' }
  | { name: 'professionals'; specialty?: string; city?: string }
  | { name: 'professional-detail'; id: string }
  | { name: 'jobs'; specialty?: string; city?: string }
  | { name: 'job-detail'; id: string }
  | { name: 'post-job' }
  | { name: 'learn' }
  | { name: 'tools' }
  | { name: 'contracts' }
  | { name: 'community' }
  | { name: 'budgets' }
  | { name: 'about' }
  | { name: 'services' }
  | { name: 'register' }
  | { name: 'contact' }
  | { name: 'partners' }
  | { name: 'dashboard' }
  | { name: 'reset-password' }
  | { name: 'privacy' }
  | { name: 'terms' }
  | { name: 'not-found' };

interface NavContextValue {
  page: Page;
  navigate: (page: Page) => void;
}

function pageFromPath(pathname: string): Page {
  const path = decodeURIComponent(pathname).replace(/\/+$/, '') || '/';
  if (path === '/') return { name: 'home' };
  if (path === '/profissionais') return { name: 'professionals' };
  if (path.startsWith('/profissionais/')) return { name: 'professional-detail', id: path.slice('/profissionais/'.length) };
  if (path === '/vagas') return { name: 'jobs' };
  if (path.startsWith('/vagas/')) return { name: 'job-detail', id: path.slice('/vagas/'.length) };
  if (path === '/publicar-vaga') return { name: 'post-job' };
  if (path === '/aprender') return { name: 'learn' };
  if (path === '/ferramentas') return { name: 'tools' };
  if (path === '/contratos') return { name: 'contracts' };
  if (path === '/comunidade') return { name: 'community' };
  if (path === '/orcamentos') return { name: 'budgets' };
  if (path === '/sobre') return { name: 'about' };
  if (path === '/servicos') return { name: 'services' };
  if (path === '/cadastro') return { name: 'register' };
  if (path === '/fale-conosco') return { name: 'contact' };
  if (path === '/parceiros') return { name: 'partners' };
  if (path === '/painel') return { name: 'dashboard' };
  if (path === '/redefinir-senha') return { name: 'reset-password' };
  if (path === '/privacidade' || path === '/politica-de-privacidade') return { name: 'privacy' };
  if (path === '/termos' || path === '/termos-de-uso') return { name: 'terms' };
  return { name: 'not-found' };
}

function pathFromPage(page: Page): string {
  switch (page.name) {
    case 'home': return '/';
    case 'professionals': return '/profissionais';
    case 'professional-detail': return `/profissionais/${encodeURIComponent(page.id)}`;
    case 'jobs': return '/vagas';
    case 'job-detail': return `/vagas/${encodeURIComponent(page.id)}`;
    case 'post-job': return '/publicar-vaga';
    case 'learn': return '/aprender';
    case 'tools': return '/ferramentas';
    case 'contracts': return '/contratos';
    case 'community': return '/comunidade';
    case 'budgets': return '/orcamentos';
    case 'about': return '/sobre';
    case 'services': return '/servicos';
    case 'register': return '/cadastro';
    case 'contact': return '/fale-conosco';
    case 'partners': return '/parceiros';
    case 'dashboard': return '/painel';
    case 'reset-password': return '/redefinir-senha';
    case 'privacy': return '/privacidade';
    case 'terms': return '/termos';
    case 'not-found': return window.location.pathname || '/404';
  }
}

const NavContext = createContext<NavContextValue | undefined>(undefined);

export function NavProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<Page>(() => pageFromPath(window.location.pathname));

  const navigate = (p: Page) => {
    const path = pathFromPage(p);
    if (window.location.pathname !== path) window.history.pushState(null, '', path);
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onPopState = () => {
      setPage(pageFromPath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return <NavContext.Provider value={{ page, navigate }}>{children}</NavContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useNav() {
  const ctx = useContext(NavContext);
  if (!ctx) throw new Error('useNav must be used within NavProvider');
  return ctx;
}
