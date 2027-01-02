import { useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, FileCheck2, ShieldCheck, Zap } from 'lucide-react';
import { useNav } from '@/lib/nav';

type FaqPageName =
  | 'home'
  | 'professionals'
  | 'jobs'
  | 'post-job'
  | 'learn'
  | 'tools'
  | 'contracts'
  | 'community'
  | 'register'
  | 'contact'
  | 'dashboard'
  | 'reset-password'
  | 'privacy';

const FAQS = [
  ['Preciso pagar para usar?', 'O cadastro básico e a busca são gratuitos. Recursos extras podem ter planos opcionais.', 'register'],
  ['Como recebo meu pagamento?', 'A negociação é direta entre profissional e cliente, por Pix, transferência ou dinheiro.', 'jobs'],
  ['A OneClickObra contrata profissionais?', 'Não. Somos uma plataforma de conexão entre contratantes e profissionais da construção.', 'professionals'],
  ['Como faço meu cadastro?', 'Clique em “Sou Profissional”, informe sua especialidade, cidade e dados de contato.', 'register'],
  ['Posso contratar uma empresa?', 'Sim. A plataforma aceita profissionais autônomos e empresas da construção civil.', 'professionals'],
  ['Como publicar uma vaga?', 'Acesse “Vagas” e use “Publicar vaga” para informar serviço, cidade e prazo.', 'post-job'],
  ['Há profissionais em todo o Brasil?', 'A cobertura está em expansão em todo o país, com filtro por cidade e estado.', 'professionals'],
  ['Como verificar a qualidade de um profissional?', 'Consulte portfólio, experiência, disponibilidade e avaliações disponíveis no perfil.', 'professionals'],
  ['Posso usar a plataforma no celular?', 'Sim. A interface foi preparada para smartphones, tablets e computadores.', 'home'],
  ['Os contatos são privados?', 'A plataforma envia informações apenas para ações iniciadas pelo usuário ou autorizadas no cadastro.', 'privacy'],
  ['Como escolher uma especialidade?', 'Use os filtros por especialidade e refine os resultados por cidade e estado.', 'professionals'],
  ['Existe cobrança por indicação?', 'Não. Você negocia diretamente e define o valor do serviço com o profissional.', 'professionals'],
  ['Posso cancelar uma contratação?', 'Sim. Recomendamos formalizar prazos, pagamentos e cancelamento no contrato da obra.', 'contracts'],
  ['Como funciona o contrato?', 'Use o gerador para preencher dados das partes, escopo, prazo, pagamento e condições.', 'contracts'],
  ['O contrato substitui advogado?', 'Ele é um modelo prático. Casos complexos devem ser revisados por um profissional jurídico.', 'contact'],
  ['Posso anexar orçamento?', 'Use os campos de proposta e ferramentas para gerar documentos antes do aceite.', 'tools'],
  ['Como salvar um profissional?', 'Você pode acessar o perfil pela pesquisa e compartilhar o contato direto.', 'professionals'],
  ['Há planos profissionais?', 'Recursos de destaque e planos podem ser apresentados na área de assinatura da plataforma.', 'dashboard'],
  ['Como alterar meu perfil?', 'Entre no Painel da conta e edite suas informações, portfólio e cidade de atendimento.', 'dashboard'],
  ['Posso trocar meu e-mail?', 'Sim. Use a configuração da conta no painel para solicitar a alteração.', 'dashboard'],
  ['Esqueci minha senha?', 'Use “Entrar” e selecione a opção de recuperação de senha por e-mail.', 'reset-password'],
  ['Como excluir minha conta?', 'Solicite a exclusão pelo canal de contato, informando o e-mail cadastrado.', 'contact'],
  ['Posso publicar fotos da obra?', 'Sim, respeitando direitos de imagem e não expondo dados pessoais ou documentos.', 'community'],
  ['Existe área de aprendizado?', 'Sim. A página “Aprender” reúne conteúdo técnico, avaliações e certificados locais.', 'learn'],
  ['Posso baixar PDFs?', 'Ferramentas como orçamento e contratos oferecem opções de impressão e exportação.', 'tools'],
  ['Como indicar um profissional?', 'Use o link ou dados públicos do perfil para compartilhar a recomendação.', 'professionals'],
  ['É seguro pagar antecipado?', 'Combine etapas e comprovantes. Priorize contratos e pagamentos proporcionais ao avanço da obra.', 'contracts'],
  ['Como denunciar um perfil?', 'Use a página de contato e informe o perfil, data e motivo da ocorrência.', 'contact'],
  ['A plataforma ajuda a calcular materiais?', 'Sim. A área de ferramentas contém calculadoras e referências para planejamento.', 'tools'],
  ['Como falar com o suporte?', 'Acesse “Fale Conosco” ou use o assistente disponível na plataforma.', 'contact'],
] as const satisfies readonly (readonly [string, string, FaqPageName])[];

export default function Faq3DAndWhy() {
  const { navigate } = useNav();
  const [active, setActive] = useState(0);

  const previous = () => setActive((current) => (current > 0 ? current - 1 : FAQS.length - 1));
  const next = () => setActive((current) => (current < FAQS.length - 1 ? current + 1 : 0));
  const openQuestionRoute = () => {
    const target = FAQS[active][2];
    navigate({ name: target });
  };

  return (
    <section className="w-full border-y border-[#D6CFC7] bg-[#FAF7F0] py-12">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.15fr_.85fr] lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#9E472A]">Dúvidas frequentes</p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#1B302C] sm:text-3xl">Perguntas sobre a OneClickObra</h2>

          <div
            className="mt-6 overflow-hidden rounded-3xl border border-[#D6CFC7] bg-white p-5 shadow-lg sm:p-7"
            style={{ transform: 'perspective(1300px) rotateY(-1deg)', transformStyle: 'preserve-3d' }}
            onClick={openQuestionRoute}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openQuestionRoute();
              }
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <span className="rounded-full bg-[#F5F2EB] px-3 py-1 text-xs font-bold text-[#9E472A]">
                {String(active + 1).padStart(2, '0')} / {FAQS.length}
              </span>
              <div className="flex gap-2">
                <button type="button" onClick={(event) => { event.stopPropagation(); previous(); }} aria-label="Pergunta anterior" className="rounded-full border border-[#D6CFC7] p-2 text-[#1B302C] hover:border-[#9E472A]">
                  <ChevronLeft size={18} />
                </button>
                <button type="button" onClick={(event) => { event.stopPropagation(); next(); }} aria-label="Próxima pergunta" className="rounded-full border border-[#D6CFC7] p-2 text-[#1B302C] hover:border-[#9E472A]">
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
            <h3 className="mt-5 text-xl font-bold text-[#1B302C]">{FAQS[active][0]}</h3>
            <p className="mt-3 min-h-20 text-sm leading-relaxed text-[#64748B] sm:text-base">{FAQS[active][1]}</p>
            <button type="button" onClick={(event) => { event.stopPropagation(); navigate({ name: 'contact' }); }} className="mt-4 text-sm font-bold text-[#9E472A] hover:underline">
              Ainda tenho outra dúvida
            </button>
          </div>
        </div>

        <div className="rounded-3xl bg-[#1B302C] p-6 text-[#F5F2EB] shadow-xl sm:p-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#D97706]">Simples e direto</p>
          <h2 className="mt-2 text-2xl font-extrabold">Por que OneClickObra?</h2>
          <div className="mt-6 space-y-5">
            {[
              [Zap, 'Rápido', 'Encontre profissionais disponíveis na sua cidade em poucos cliques.', 'professionals'],
              [ShieldCheck, 'Seguro', 'Perfis organizados por especialidade e experiência.', 'professionals'],
              [FileCheck2, 'Sem burocracia', 'Contato direto no WhatsApp sem intermediários.', 'contact'],
            ].map(([Icon, title, description, target]) => {
              const BenefitIcon = Icon as typeof Zap;
              return (
                <button
                  type="button"
                  key={title as string}
                  onClick={() => navigate(
                    target === 'professionals'
                      ? { name: 'professionals' }
                      : { name: 'contact' },
                  )}
                  className="flex w-full gap-3 text-left"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F2EB]/10 text-[#D97706]">
                    <BenefitIcon size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold">{title as string}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#F5F2EB]/75">{description as string}</p>
                  </div>
                </button>
              );
            })}
          </div>
          <div className="mt-6 border-t border-[#F5F2EB]/15 pt-5">
            {['Contato direto', 'Filtros por cidade e especialidade', 'Ferramentas de planejamento'].map((item) => (
              <p key={item} className="mt-2 flex items-center gap-2 text-sm">
                <CheckCircle2 size={16} className="text-[#D97706]" /> {item}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
