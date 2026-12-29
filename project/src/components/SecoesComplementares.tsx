import { useState } from 'react';
import {
  Zap,
  ShieldCheck,
  FileCheck2,
  Star,
  ChevronDown,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

const DEPOIMENTOS = [
  {
    nome: 'Carlos Eduardo',
    cargo: 'Pedreiro • São Paulo, SP',
    iniciais: 'CE',
    texto:
      'Encontrei obra em 1 semana graças ao OneClickObra. Negociei direto com o cliente sem pagar comissão.',
  },
  {
    nome: 'Mariana Costa',
    cargo: 'Engenheira Civil • Campinas, SP',
    iniciais: 'MC',
    texto:
      'Precisava de eletricista e pintor urgente para entrega de reforma. Em poucas horas fechei com profissionais avaliados.',
  },
  {
    nome: 'Roberto Alves',
    cargo: 'Eletricista • Guarulhos, SP',
    iniciais: 'RA',
    texto:
      'Antes eu dependia só de indicação boca a boca. Hoje recebo pedidos toda semana direto no meu WhatsApp.',
  },
];

const FAQS = [
  {
    q: 'Preciso pagar para usar?',
    a: 'O cadastro básico e a busca de profissionais ou vagas são gratuitos. Também oferecemos planos opcionais com destaque extra.',
  },
  {
    q: 'Como recebo meu pagamento?',
    a: 'A negociação é 100% direta entre profissional e cliente (Pix, transferência ou dinheiro), sem intermediários retendo valores.',
  },
  {
    q: 'O OneClickObra me contrata ou só conecta?',
    a: 'O OneClickObra é uma plataforma de conexão direta entre profissionais da construção civil e contratantes.',
  },
  {
    q: 'Como faço meu cadastro?',
    a: 'Clique em "Sou Profissional" no menu superior, preencha sua especialidade, cidade e WhatsApp. Em 2 minutos seu perfil fica ativo.',
  },
];

export function SecoesComplementares() {
  const [aberto, setAberto] = useState<number | null>(0);

  return (
    <div className="w-full space-y-16 py-10">
      {/* Números de Confiança */}
      <section className="max-w-5xl mx-auto px-4">
        <div className="rounded-2xl border border-[#5C4033]/40 bg-[#1B302C] text-[#F5F2EB] p-6 shadow-md grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div>
            <p className="text-3xl font-extrabold text-[#B88A44]">1.200+</p>
            <p className="text-sm text-[#F5F2EB]/80 mt-1">Profissionais</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-[#B88A44]">350+</p>
            <p className="text-sm text-[#F5F2EB]/80 mt-1">Empresas</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-[#B88A44]">4.9/5 ★</p>
            <p className="text-sm text-[#F5F2EB]/80 mt-1">Avaliação média</p>
          </div>
        </div>
      </section>

      {/* Por que OneClickObra? */}
      <section className="max-w-5xl mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#1B302C] mb-8">
          Por que OneClickObra?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="p-6 rounded-2xl bg-white border border-[#D6CFC7] shadow-sm">
            <Zap className="w-7 h-7 text-[#9E472A] mb-3" />
            <h3 className="font-bold text-lg text-[#1B302C]">Rápido</h3>
            <p className="text-sm text-[#5C4033] mt-1">
              Encontre profissionais disponíveis na sua cidade em poucos cliques.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-[#D6CFC7] shadow-sm">
            <ShieldCheck className="w-7 h-7 text-[#9E472A] mb-3" />
            <h3 className="font-bold text-lg text-[#1B302C]">Seguro</h3>
            <p className="text-sm text-[#5C4033] mt-1">
              Perfis organizados por especialidade e avaliações reais de obras.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-[#D6CFC7] shadow-sm">
            <FileCheck2 className="w-7 h-7 text-[#9E472A] mb-3" />
            <h3 className="font-bold text-lg text-[#1B302C]">Sem burocracia</h3>
            <p className="text-sm text-[#5C4033] mt-1">
              Contato direto no WhatsApp sem taxas escondidas ou intermediários.
            </p>
          </div>
        </div>

        {/* Comparativo */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white border-2 border-[#9E472A]/40 shadow-sm">
            <h3 className="font-bold text-lg text-[#1B302C] mb-4">
              Com o OneClickObra
            </h3>
            <ul className="space-y-3 text-sm text-[#1E1E1E]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#1B302C] shrink-0" />
                Contato direto no WhatsApp em segundos
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#1B302C] shrink-0" />
                Zero comissão sobre o valor da diária ou empreita
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#1B302C] shrink-0" />
                Filtro por cidade, especialidade e disponibilidade
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-[#EDE7DC] border border-[#D6CFC7]">
            <h3 className="font-bold text-lg text-[#5C4033] mb-4">
              Indicação tradicional
            </h3>
            <ul className="space-y-3 text-sm text-[#5C4033]">
              <li className="flex items-center gap-2">
                <XCircle className="w-5 h-5 text-[#9E472A] shrink-0" />
                Dias esperando resposta de conhecidos
              </li>
              <li className="flex items-center gap-2">
                <XCircle className="w-5 h-5 text-[#9E472A] shrink-0" />
                Poucas opções disponíveis na data da obra
              </li>
              <li className="flex items-center gap-2">
                <XCircle className="w-5 h-5 text-[#9E472A] shrink-0" />
                Sem histórico ou avaliações organizadas
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="max-w-5xl mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#1B302C] mb-8">
          Quem usa recomenda
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DEPOIMENTOS.map((dep) => (
            <div
              key={dep.nome}
              className="p-6 rounded-2xl bg-white border border-[#D6CFC7] shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-[#B88A44] mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-[#1E1E1E] leading-relaxed mb-4">
                  "{dep.texto}"
                </p>
              </div>
              <div className="flex items-center gap-3 pt-3 border-t border-[#D6CFC7]/70">
                <div className="w-10 h-10 rounded-full bg-[#9E472A]/15 text-[#9E472A] font-bold text-sm flex items-center justify-center shrink-0">
                  {dep.iniciais}
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#1B302C]">
                    {dep.nome}
                  </p>
                  <p className="text-xs text-[#5C4033]">{dep.cargo}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Perguntas Frequentes (FAQ) */}
      <section className="max-w-3xl mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#1B302C] mb-8">
          Perguntas Frequentes
        </h2>
        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = aberto === idx;
            return (
              <div
                key={faq.q}
                className="rounded-2xl bg-white border border-[#D6CFC7] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setAberto(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-semibold text-[#1B302C] hover:bg-[#F5F2EB]/60 transition cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#9E472A] transition-transform shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm text-[#5C4033] leading-relaxed border-t border-[#D6CFC7]/60 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
