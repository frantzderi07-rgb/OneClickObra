import { ArrowLeft, Compass, HardHat, Search } from 'lucide-react';
import { useNav } from '@/lib/nav';

export default function NotFoundPage() {
  const { navigate } = useNav();

  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-[#F5F2EB] px-4 py-16">
      <div className="w-full max-w-xl rounded-3xl border border-stone-200 bg-[#FFFDF9] p-8 text-center shadow-sm sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#6E7F6B]/10 text-[#6E7F6B]">
          <Compass size={32} />
        </div>

        <p className="mt-5 text-xs font-extrabold uppercase tracking-widest text-[#6E7F6B]">
          Erro 404
        </p>
        <h1 className="mt-2 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
          Página não encontrada no canteiro
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          O endereço que você tentou acessar não existe ou foi movido. Use os atalhos abaixo para
          continuar navegando pela OneClickObra.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate({ name: 'home' })}
            className="inline-flex items-center gap-2 rounded-full bg-[#6E7F6B] px-6 py-3 text-sm font-semibold text-[#0B1917] shadow-sm transition hover:bg-[#4A5848]"
          >
            <ArrowLeft size={16} />
            <span>Voltar ao início</span>
          </button>

          <button
            type="button"
            onClick={() => navigate({ name: 'professionals' })}
            className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-[#FFFDF9] px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-[#6E7F6B]/60"
          >
            <Search size={16} />
            <span>Buscar profissionais</span>
          </button>

          <button
            type="button"
            onClick={() => navigate({ name: 'tools' })}
            className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-[#FFFDF9] px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-[#6E7F6B]/60"
          >
            <HardHat size={16} />
            <span>Ferramentas da obra</span>
          </button>
        </div>
      </div>
    </section>
  );
}
