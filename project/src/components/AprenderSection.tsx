import { ExternalLink, FileText, LayoutGrid, ShieldCheck } from 'lucide-react';

const contratoUrl =
  import.meta.env.VITE_KIWIFY_CONTRATO_PF_URL?.trim() ||
  import.meta.env.VITE_KIWIFY_CONTRATO_URL?.trim();
const guiaUrl = import.meta.env.VITE_KIWIFY_GUIA_URL?.trim();
const planilhaUrl = import.meta.env.VITE_KIWIFY_PLANILHA_URL?.trim();
const proUrl = import.meta.env.VITE_KIWIFY_PRO_URL?.trim();

const safeCheckoutUrl = (url: string | undefined, fallbackLabel: string) =>
  url || `mailto:?subject=${encodeURIComponent(`Solicitar acesso: ${fallbackLabel}`)}&body=${encodeURIComponent('Olá! Gostaria de receber o link de compra oficial do produto OneClickObra.')}`;

const products = [
  {
    title: 'Emissão de Contrato Blindado - OneClickObra',
    price: 'R$ 12,90',
    description: 'Prévia grátis e emissão profissional com modelos para proteger contratos da construção civil.',
    highlights: ['PF ↔ Profissional/MEI', 'Empresa ↔ Prestador PJ', 'Subempreitada'],
    icon: ShieldCheck,
  },
  {
    title: 'Guia de Conferência de Acabamento e Entrega - OneClickObra',
    price: 'R$ 19,90',
    description: 'Checklist técnico para conferir acabamento, receber a obra e registrar pendências.',
    highlights: ['Checklist prático', 'Pisos e revestimentos', 'Termo de entrega'],
    icon: FileText,
  },
  {
    title: 'Planilha Mestre de Orçamento e BDI - OneClickObra',
    price: 'R$ 29,90',
    description: 'Estruture custos, mão de obra, materiais, BDI e margem antes de enviar propostas.',
    highlights: ['Orçamento por etapas', 'Cálculo de BDI', 'Resumo executivo'],
    icon: LayoutGrid,
  },
];

export default function AprenderSection() {
  return (
    <section className="w-full bg-[#162623] py-14" aria-labelledby="aprender-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-extrabold uppercase tracking-widest text-[#00D09C]">Aprender e se preparar</p>
        <h2 id="aprender-title" className="mt-2 text-3xl font-extrabold text-white">Produtos oficiais OneClickObra</h2>
        <p className="mt-3 text-sm text-[#94A3B8]">
          Materiais práticos para contratar, calcular, conferir e entregar obras com mais segurança.
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {products.map((product, index) => {
          const Icon = product.icon;
          const url = index === 0 ? contratoUrl : index === 1 ? guiaUrl : planilhaUrl;
          return (
            <article key={product.title} className="dark-platform-card flex flex-col rounded-3xl border border-[#00D09C]/25 bg-[#1B302C] p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00D09C]/20 bg-[#162623] text-[#00D09C]">
                <Icon size={24} />
              </div>
              <h3 className="mt-5 min-h-[56px] font-display text-lg font-extrabold text-white">{product.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#94A3B8]">{product.description}</p>
              <ul className="mt-4 space-y-2">
                {product.highlights.map((highlight) => (
                  <li key={highlight} className="text-xs font-semibold text-[#94A3B8]">✓ {highlight}</li>
                ))}
              </ul>
              <strong className="mt-5 text-2xl font-extrabold text-[#00D09C]">{product.price}</strong>
              <a
                href={safeCheckoutUrl(url, product.title)}
                target={url ? '_blank' : undefined}
                rel={url ? 'noopener noreferrer' : undefined}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#00D09C] px-5 py-3 text-sm font-bold text-[#0B1917]"
              >
                Comprar agora <ExternalLink size={16} />
              </a>
            </article>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#00D09C]/25 bg-[#1B302C] p-6 text-white sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-orange-300">Plano Orçamento PRO</p>
          <h3 className="mt-2 text-xl font-extrabold">Ativar Plano Orçamento PRO</h3>
          <p className="mt-1 text-sm text-white/70">Orçamentos ilimitados e recursos profissionais para sua obra.</p>
        </div>
        <a
          href={safeCheckoutUrl(proUrl, 'Plano Orçamento PRO')}
          target={proUrl ? '_blank' : undefined}
          rel={proUrl ? 'noopener noreferrer' : undefined}
          className="shrink-0 rounded-full bg-[#00D09C] px-5 py-3 text-sm font-bold text-[#0B1917]"
        >
          Ativar Plano Orçamento PRO
        </a>
      </div>
      </div>
    </section>
  );
}
