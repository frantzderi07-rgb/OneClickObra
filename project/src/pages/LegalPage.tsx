import { FileText, LockKeyhole, ShieldCheck } from 'lucide-react';
import { useNav } from '@/lib/nav';
import PageHero from '@/components/PageHero';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export default function LegalPage({ mode }: LegalPageProps) {
  const { navigate } = useNav();
  const isPrivacy = mode === 'privacy';

  return (
    <div className="min-h-screen bg-[#F5F2EB] text-slate-900">
      <PageHero
        section="about"
        badge={isPrivacy ? 'LGPD • Lei nº 13.709/2018' : 'Regras da Plataforma'}
        title={isPrivacy ? 'Política de Privacidade' : 'Termos de Uso e Condições Gerais'}
        subtitle={
          isPrivacy
            ? 'Como a OneClickObra coleta, utiliza e protege seus dados pessoais em conformidade com a LGPD.'
            : 'Direitos, responsabilidades e regras de utilização da plataforma OneClickObra.'
        }
      />

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Seletor rápido entre Privacidade e Termos */}
        <div className="mb-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => navigate({ name: 'privacy' })}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
              isPrivacy
                ? 'bg-[#6E7F6B] text-[#0B1917] shadow-sm'
                : 'border border-stone-300 bg-[#FFFDF9] text-slate-700 hover:border-[#6E7F6B]'
            }`}
          >
            <LockKeyhole size={14} />
            <span>Política de Privacidade (LGPD)</span>
          </button>
          <button
            type="button"
            onClick={() => navigate({ name: 'terms' })}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
              !isPrivacy
                ? 'bg-[#6E7F6B] text-[#0B1917] shadow-sm'
                : 'border border-stone-300 bg-[#FFFDF9] text-slate-700 hover:border-[#6E7F6B]'
            }`}
          >
            <FileText size={14} />
            <span>Termos de Uso</span>
          </button>
        </div>

        <article className="space-y-6 rounded-3xl border border-stone-200 bg-[#FFFDF9] p-6 shadow-sm sm:p-10">
          {isPrivacy ? (
            <>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6E7F6B]">
                <ShieldCheck size={16} />
                <span>Atualizado em 2026 • OneClickObra</span>
              </div>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-bold text-navy-900">
                  1. Dados coletados e finalidade
                </h2>
                <p className="text-sm leading-relaxed text-slate-700">
                  A OneClickObra coleta apenas os dados necessários para o funcionamento da
                  plataforma: nome completo ou empresa, e-mail, telefone/WhatsApp, cidade/estado,
                  especialidades profissionais, fotos de portfólio e informações enviadas em
                  formulários de vagas, comunidade ou parcerias.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-bold text-navy-900">
                  2. Base legal e compartilhamento
                </h2>
                <p className="text-sm leading-relaxed text-slate-700">
                  O tratamento ocorre conforme a Lei Geral de Proteção de Dados (Lei nº
                  13.709/2018), para execução do serviço solicitado pelo usuário, cumprimento de
                  obrigações legais e prevenção a fraudes. Não comercializamos dados pessoais com
                  terceiros.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-bold text-navy-900">
                  3. Cookies e armazenamento local
                </h2>
                <p className="text-sm leading-relaxed text-slate-700">
                  Utilizamos armazenamento local essencial para manter sua sessão autenticada e
                  preferências da interface. Ferramentas de medição de audiência só são ativadas
                  mediante o seu consentimento expresso no aviso de cookies.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-bold text-navy-900">
                  4. Seus direitos como titular (LGPD)
                </h2>
                <p className="text-sm leading-relaxed text-slate-700">
                  Você pode solicitar confirmação de tratamento, acesso, correção, portabilidade ou
                  eliminação de seus dados a qualquer momento pelo e-mail{' '}
                  <a
                    href="mailto:OneClickObra@gmail.com?subject=Privacidade%20e%20LGPD"
                    className="font-semibold text-[#6E7F6B] hover:underline"
                  >
                    OneClickObra@gmail.com
                  </a>
                  .
                </p>
              </section>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6E7F6B]">
                <FileText size={16} />
                <span>Atualizado em 2026 • OneClickObra</span>
              </div>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-bold text-navy-900">
                  1. Objeto da plataforma
                </h2>
                <p className="text-sm leading-relaxed text-slate-700">
                  A OneClickObra é um ambiente digital de conexão entre clientes, profissionais da
                  construção civil, empresas contratantes e parceiros comerciais, oferecendo também
                  calculadoras, gerador de orçamento, checklist de obra e conteúdos educativos.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-bold text-navy-900">
                  2. Cadastro e veracidade das informações
                </h2>
                <p className="text-sm leading-relaxed text-slate-700">
                  O usuário compromete-se a fornecer informações verdadeiras e atualizadas. Perfis
                  com dados falsos, spam ou conduta abusiva poderão ser suspensos ou removidos pela
                  moderação.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-bold text-navy-900">
                  3. Contratações e orçamentos
                </h2>
                <p className="text-sm leading-relaxed text-slate-700">
                  Os valores, prazos e execuções acordados diretamente entre clientes e profissionais
                  são de responsabilidade das partes envolvidas. As estimativas das ferramentas têm
                  caráter orientativo.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-bold text-navy-900">
                  4. Assinatura OneClickObra PRO e contato
                </h2>
                <p className="text-sm leading-relaxed text-slate-700">
                  O plano OneClickObra PRO é processado via Mercado Pago e pode ser gerenciado ou
                  cancelado conforme as regras da assinatura. Dúvidas ou solicitações podem ser
                  enviadas para{' '}
                  <a
                    href="mailto:OneClickObra@gmail.com?subject=Termos%20de%20Uso"
                    className="font-semibold text-[#6E7F6B] hover:underline"
                  >
                    OneClickObra@gmail.com
                  </a>
                  .
                </p>
              </section>
            </>
          )}

          <section
            aria-labelledby="controller-info-title"
            className="mt-8 rounded-2xl border border-orange-200/80 bg-[#FFFDF9] p-5 sm:p-6"
          >
            <h2
              id="controller-info-title"
              className="font-display text-base font-bold text-navy-900"
            >
              Dados do Controlador da Plataforma e Foro
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Informações institucionais para fins da LGPD (Lei nº 13.709/2018) e do Marco Civil da Internet.
            </p>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div className="rounded-xl border border-stone-200/80 bg-[#FFFDF9] p-3.5">
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Razão Social / Nome do Controlador
                </dt>
                <dd className="mt-1 font-semibold text-navy-900">
                  OneClickObra — Frantz Derifond (preencher razão social oficial, se aplicável)
                </dd>
              </div>
              <div className="rounded-xl border border-stone-200/80 bg-[#FFFDF9] p-3.5">
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  CNPJ / CPF
                </dt>
                <dd className="mt-1 font-semibold text-navy-900">
                  [Inserir CNPJ ou CPF do responsável antes da publicação]
                </dd>
              </div>
              <div className="rounded-xl border border-stone-200/80 bg-[#FFFDF9] p-3.5">
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Canal do Encarregado / DPO
                </dt>
                <dd className="mt-1 font-semibold text-navy-900">
                  <a
                    href="mailto:OneClickObra@gmail.com?subject=Privacidade%20e%20LGPD"
                    className="text-[#6E7F6B] hover:underline"
                  >
                    OneClickObra@gmail.com
                  </a>
                </dd>
              </div>
              <div className="rounded-xl border border-stone-200/80 bg-[#FFFDF9] p-3.5">
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Foro Competente
                </dt>
                <dd className="mt-1 font-semibold text-navy-900">
                  Comarca de Andradina — SP
                </dd>
              </div>
            </dl>
          </section>
        </article>
      </div>
    </div>
  );
}
