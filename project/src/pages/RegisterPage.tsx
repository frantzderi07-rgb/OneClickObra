import { useState } from 'react';
import { ArrowRight, Briefcase, Building2, CheckCircle2, LayoutDashboard, Users } from 'lucide-react';
import PageHero from '@/components/PageHero';
import AuthModal from '@/components/AuthModal';
import { useAuth } from '@/lib/auth';
import { useNav } from '@/lib/nav';
import type { UserType } from '@/lib/types';

export default function RegisterPage() {
  const { user } = useAuth();
  const { navigate } = useNav();
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signup');
  const [userType, setUserType] = useState<UserType>('professional');

  const openModal = (mode: 'signin' | 'signup', type: UserType) => {
    setAuthMode(mode);
    setAuthUserTypeSafe(type);
    setAuthOpen(true);
  };

  const setAuthUserTypeSafe = (type: UserType) => setUserType(type);

  return (
    <div className="min-h-screen bg-[#F5F2EB] text-[#1E1E1E]">
      <PageHero
        section="professionals"
        badge="Cadastro"
        title="Crie sua conta gratuita na OneClickObra"
        subtitle="Escolha o seu perfil para começar a receber solicitações, contratar profissionais verificados ou divulgar oportunidades."
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {user ? (
          <div className="mx-auto max-w-xl rounded-3xl border border-[#D6CFC7] bg-white p-8 text-center shadow-sm">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1B302C] text-[#D97706]">
              <CheckCircle2 size={28} />
            </span>
            <h2 className="mt-4 text-2xl font-extrabold text-[#1B302C]">Você já está conectado</h2>
            <p className="mt-2 text-sm text-[#64748B]">
              Acesse seu painel para editar seu perfil, portfólio, vagas e assinatura.
            </p>
            <button
              type="button"
              onClick={() => navigate({ name: 'dashboard' })}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#9E472A] px-6 py-3 text-sm font-semibold text-[#F5F2EB] transition hover:bg-[#7D351E]"
            >
              <LayoutDashboard size={17} />
              Ir para o Painel
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <article className="flex flex-col justify-between rounded-3xl border border-[#D6CFC7] bg-white p-6 shadow-sm">
                <div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#9E472A]/15 text-[#9E472A]">
                    <Users size={24} />
                  </span>
                  <h2 className="mt-4 text-xl font-bold text-[#1B302C]">Sou Profissional</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    Pedreiros, eletricistas, encanadores, pintores, engenheiros e arquitetos que
                    querem mostrar seu trabalho e fechar obras direto no WhatsApp.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openModal('signup', 'professional')}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#9E472A] px-5 py-3 text-sm font-semibold text-[#F5F2EB] transition hover:bg-[#7D351E]"
                >
                  Cadastrar Profissional <ArrowRight size={16} />
                </button>
              </article>

              <article className="flex flex-col justify-between rounded-3xl border border-[#D6CFC7] bg-white p-6 shadow-sm">
                <div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1B302C]/10 text-[#1B302C]">
                    <Briefcase size={24} />
                  </span>
                  <h2 className="mt-4 text-xl font-bold text-[#1B302C]">Quero Contratar</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    Clientes pessoa física que desejam reformar ou construir com clareza,
                    comparando profissionais verificados da sua cidade.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openModal('signup', 'client')}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1B302C] px-5 py-3 text-sm font-semibold text-[#F5F2EB] transition hover:bg-[#1B302C]"
                >
                  Cadastrar Cliente <ArrowRight size={16} />
                </button>
              </article>

              <article className="flex flex-col justify-between rounded-3xl border border-[#D6CFC7] bg-white p-6 shadow-sm">
                <div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D97706]/20 text-[#64748B]">
                    <Building2 size={24} />
                  </span>
                  <h2 className="mt-4 text-xl font-bold text-[#1B302C]">Sou Empresa</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    Construtoras, lojas e empresas que buscam divulgar vagas, contratar equipes e
                    receber propostas organizadas.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openModal('signup', 'company')}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#1B302C] bg-transparent px-5 py-2.5 text-sm font-semibold text-[#1B302C] transition hover:bg-[#1B302C] hover:text-[#F5F2EB]"
                >
                  Cadastrar Empresa <ArrowRight size={16} />
                </button>
              </article>
            </div>

            <p className="mt-8 text-center text-sm text-[#64748B]">
              Já possui uma conta?{' '}
              <button
                type="button"
                onClick={() => openModal('signin', 'professional')}
                className="font-bold text-[#9E472A] underline underline-offset-4 hover:text-[#7D351E]"
              >
                Entrar agora
              </button>
            </p>
          </>
        )}
      </section>

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        defaultMode={authMode}
        defaultUserType={userType}
      />
    </div>
  );
}
