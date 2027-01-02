import { Star } from 'lucide-react';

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

export function SecoesComplementares() {
  return (
    <div className="w-full space-y-16 py-10">
      {/* Números de Confiança */}
      <section className="max-w-5xl mx-auto px-4">
        <div className="rounded-2xl border border-[#4A5048]/40 bg-[#2E4026] text-[#F7F5F0] p-6 shadow-md grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div>
            <p className="text-3xl font-extrabold text-[#B46528]">1.200+</p>
            <p className="text-sm text-[#F7F5F0]/80 mt-1">Profissionais</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-[#B46528]">350+</p>
            <p className="text-sm text-[#F7F5F0]/80 mt-1">Empresas</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-[#B46528]">4.9/5 ★</p>
            <p className="text-sm text-[#F7F5F0]/80 mt-1">Avaliação média</p>
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="max-w-5xl mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#2E4026] mb-8">
          Quem usa recomenda
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DEPOIMENTOS.map((dep) => (
            <div
              key={dep.nome}
              className="p-6 rounded-2xl bg-white border border-[#E5E0D8] shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-[#B46528] mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-[#161817] leading-relaxed mb-4">
                  "{dep.texto}"
                </p>
              </div>
              <div className="flex items-center gap-3 pt-3 border-t border-[#E5E0D8]/70">
                <div className="w-10 h-10 rounded-full bg-[#B46528]/15 text-[#B46528] font-bold text-sm flex items-center justify-center shrink-0">
                  {dep.iniciais}
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#2E4026]">
                    {dep.nome}
                  </p>
                  <p className="text-xs text-[#4A5048]">{dep.cargo}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
