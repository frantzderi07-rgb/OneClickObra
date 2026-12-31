import { useState, type SyntheticEvent } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { useNav, type Page } from '@/lib/nav';
import Logo from './Logo';

const platformLinks: { label: string; page: Page }[] = [
  { label: 'Início', page: { name: 'home' } },
  { label: 'Profissionais', page: { name: 'professionals' } },
  { label: 'Vagas', page: { name: 'jobs' } },
  { label: 'Ferramentas', page: { name: 'tools' } },
  { label: 'Contratos', page: { name: 'contracts' } },
];

const resourceLinks: { label: string; page: Page }[] = [
  { label: 'Aprender', page: { name: 'learn' } },
  { label: 'Comunidade', page: { name: 'community' } },
  { label: 'Parceiros', page: { name: 'partners' } },
  { label: 'Sobre', page: { name: 'about' } },
];

export default function Footer() {
  const { navigate } = useNav();
  const [emailNewsletter, setEmailNewsletter] = useState('');
  const [erroNewsletter, setErroNewsletter] = useState('');
  const [inscrito, setInscrito] = useState(false);

  const handleNav = (target: Page) => {
    navigate(target);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNewsletterSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const emailLimpo = emailNewsletter.trim();

    if (!emailLimpo || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailLimpo)) {
      setErroNewsletter('Por favor, insira um e-mail válido.');
      return;
    }

    setErroNewsletter('');
    setInscrito(true);
    setEmailNewsletter('');
  };

  return (
    <footer className="border-t border-[#5C4033] bg-[#1B302C] text-[#F5F2EB]">
      <div className="border-b border-[#D6CFC7] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-2 text-[11px] font-medium text-[#5C4033] sm:flex-row sm:px-6 lg:px-8">
          <span>Quem entende de obra, encontra na OneClickObra.</span>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button type="button" onClick={() => handleNav({ name: 'home' })} className="hover:text-[#9E472A]">
              Institucional
            </button>
            <span aria-hidden="true">•</span>
            <button type="button" onClick={() => handleNav({ name: 'professionals' })} className="hover:text-[#9E472A]">
              Plataforma &amp; Obras
            </button>
            <span aria-hidden="true">•</span>
            <button type="button" onClick={() => handleNav({ name: 'learn' })} className="hover:text-[#9E472A]">
              Conteúdo &amp; Contratos
            </button>
          </div>
        </div>
      </div>
      {/* Seção Newsletter */}
      <div className="border-b border-[#5C4033]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h3 className="flex items-center gap-2 text-xl font-bold text-[#F5F2EB]">
              <Mail className="h-5 w-5 text-[#B88A44]" />
              Receba novas oportunidades por e-mail
            </h3>
            <p className="mt-1 text-sm text-[#F5F2EB]/75">
              Vagas na construção civil, novos profissionais e novidades do OneClickObra direto na sua caixa de entrada.
            </p>
          </div>

          <div className="w-full lg:w-auto lg:min-w-[420px]">
            {inscrito ? (
              <div className="flex items-center gap-2.5 rounded-xl border border-[#B88A44]/60 bg-[#243E39] px-4 py-3 text-sm text-[#F5F2EB]">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#B88A44]" />
                <span>
                  Inscrição confirmada! Você receberá nossas novidades em breve.
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleNewsletterSubmit}
                noValidate
                className="flex flex-col gap-2 sm:flex-row"
              >
                <input
                  type="email"
                  value={emailNewsletter}
                  onChange={(e) => {
                    setEmailNewsletter(e.target.value);
                    if (erroNewsletter) setErroNewsletter('');
                  }}
                  placeholder="Digite seu melhor e-mail"
                  className="flex-1 rounded-xl border border-[#5C4033] bg-[#142522] px-4 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#F5F2EB]/55 focus:border-[#B88A44] focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 cursor-pointer rounded-xl bg-[#9E472A] px-5 py-2.5 text-sm font-semibold text-[#F5F2EB] transition hover:bg-[#7D351E]"
                >
                  Quero receber
                </button>
              </form>
            )}
            {erroNewsletter && (
              <p className="mt-1.5 text-xs text-[#F3B5A0]">{erroNewsletter}</p>
            )}
          </div>
        </div>
      </div>

      {/* Conteúdo Principal do Rodapé */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => handleNav({ name: 'home' })}
              className="text-left focus:outline-none"
              aria-label="OneClickObra - Início"
            >
              <Logo size="md" variant="dark" showSlogan={false} />
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F5F2EB]/80">
              Quem entende de obra, encontra na OneClickObra. Conectando clientes,
              profissionais e oportunidades na construção civil com transparência e agilidade.
            </p>
            <div className="mt-5 flex items-center gap-3 pl-6" aria-label="Redes sociais OneClickObra">
              <a
                href="https://wa.me/5567996936753"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp OneClickObra"
                title="WhatsApp OneClickObra"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white transition hover:scale-105"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2a9.8 9.8 0 0 0-8.46 14.72L2 22l5.42-1.42A9.86 9.86 0 1 0 12 2Zm0 17.86a7.88 7.88 0 0 1-4.02-1.1l-.29-.17-3.22.84.86-3.14-.19-.32A7.91 7.91 0 1 1 12 19.86Zm4.35-5.93c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1-.37-1.9-1.18-.7-.62-1.18-1.39-1.32-1.63-.14-.24-.01-.37.1-.49.11-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.48-.39-.41-.54-.42h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.39 1.37.5.58.18 1.1.16 1.51.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram OneClickObra"
                title="Instagram OneClickObra"
                className="flex h-11 w-11 items-center justify-center rounded-full text-white transition hover:scale-105"
                style={{
                  background:
                    'radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook OneClickObra"
                title="Facebook OneClickObra"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1877F2] text-white transition hover:scale-105"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06C2 17.08 5.66 21.25 10.44 22v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.23.2 2.23.2v2.46H15.2c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.91h-2.34V22C18.34 21.25 22 17.08 22 12.06Z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#B88A44]">
              Plataforma
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F2EB]/90">
              {platformLinks.map(({ label, page }) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => handleNav(page)}
                    className="transition hover:text-[#B88A44]"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#B88A44]">
              Conteúdo & Institucional
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F2EB]/90">
              {resourceLinks.map(({ label, page }) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => handleNav(page)}
                    className="transition hover:text-[#B88A44]"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#5C4033] pt-6 text-center text-xs text-[#F5F2EB]/75 sm:flex-row sm:text-left">
          <p>
            © 2026 OneClickObra — Todos os direitos reservados. Proibida a reprodução sem
            autorização.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => handleNav({ name: 'privacy' })}
              className="text-[#F5F2EB] underline-offset-4 transition hover:text-[#B88A44] hover:underline"
            >
              Política de Privacidade (LGPD)
            </button>
            <button
              type="button"
              onClick={() => handleNav({ name: 'terms' })}
              className="text-[#F5F2EB] underline-offset-4 transition hover:text-[#B88A44] hover:underline"
            >
              Termos de Uso
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
