import { Facebook, Instagram, Mail, MessageCircle } from 'lucide-react';
import { useNav, type Page } from '@/lib/nav';
import Logo from './Logo';

const columns: { title: string; links: { label: string; page: Page }[] }[] = [
  {
    title: 'PLATAFORMA',
    links: [
      { label: 'Início', page: { name: 'home' } },
      { label: 'Profissionais', page: { name: 'professionals' } },
      { label: 'Vagas', page: { name: 'jobs' } },
      { label: 'Comunidade', page: { name: 'community' } },
    ],
  },
  {
    title: 'PÚBLICO',
    links: [
      { label: 'Sou Profissional', page: { name: 'professionals' } },
      { label: 'Contratar', page: { name: 'post-job' } },
      { label: 'Lojas Parceiras', page: { name: 'partners' } },
      { label: 'Cadastro', page: { name: 'register' } },
    ],
  },
  {
    title: 'RECURSOS',
    links: [
      { label: 'Aprender', page: { name: 'learn' } },
      { label: 'Calculadora de Obra', page: { name: 'tools' } },
      { label: 'Orçamentos', page: { name: 'budgets' } },
      { label: 'Contratos', page: { name: 'contracts' } },
    ],
  },
  {
    title: 'LEGAL',
    links: [
      { label: 'Sobre', page: { name: 'about' } },
      { label: 'Privacidade', page: { name: 'privacy' } },
      { label: 'Termos de Uso', page: { name: 'terms' } },
      { label: 'Fale Conosco', page: { name: 'contact' } },
    ],
  },
];

export default function Footer() {
  const { navigate } = useNav();

  const handleNav = (target: Page) => {
    navigate(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#10B981]/10 bg-[#0A1417] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <button type="button" onClick={() => handleNav({ name: 'home' })} className="text-left" aria-label="OneClickObra - Início">
              <Logo size="md" variant="dark" showSlogan={false} />
            </button>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              Conectando profissionais, clientes e lojas para construir obras melhores em todo o Brasil.
            </p>
            <div className="mt-6 flex items-center gap-3" aria-label="Redes sociais OneClickObra">
              <a href="https://wa.me/5567996936753" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#10B981]/20 bg-[#13262A] text-[#10B981] transition hover:border-[#10B981]/50 hover:bg-[#10B981] hover:text-[#0B1917]">
                <MessageCircle size={19} strokeWidth={2} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#13262A] text-white transition hover:border-[#10B981]/50 hover:text-[#10B981]">
                <Instagram size={19} strokeWidth={2} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#13262A] text-white transition hover:border-[#10B981]/50 hover:text-[#10B981]">
                <Facebook size={19} strokeWidth={2} />
              </a>
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title} className="md:col-span-2">
              <h3 className="text-xs font-extrabold tracking-[0.16em] text-[#94A3B8]">{column.title}</h3>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <button type="button" onClick={() => handleNav(link.page)} className="text-sm text-white/85 transition hover:text-[#10B981]">
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#94A3B8] sm:flex-row">
          <p>© 2026 OneClickObra. Todos os direitos reservados.</p>
          <div className="flex items-center gap-2">
            <Mail size={14} className="text-[#10B981]" />
            <span>contato@oneclickobra.com.br</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
