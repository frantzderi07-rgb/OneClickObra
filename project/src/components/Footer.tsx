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
