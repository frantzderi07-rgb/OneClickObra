import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Clock3, Star } from 'lucide-react';
import { useNav } from '@/lib/nav';

export default function BudgetsPage() {
  const { navigate } = useNav();
  const [activeTab, setActiveTab] = useState<'request' | 'compare'>('request');
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    service: '',
    city: '',
    description: '',
    budget: '',
  });

  const updateForm = (field: keyof typeof form, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const saveRequest = (event: FormEvent) => {
    event.preventDefault();
    const savedRequests = JSON.parse(localStorage.getItem('OneClickObra:budget-requests') || '[]') as unknown[];
    localStorage.setItem(
      'OneClickObra:budget-requests',
      JSON.stringify([...savedRequests, { ...form, createdAt: new Date().toISOString() }])
    );
    setSaved(true);
  };

  const proposals = [
    { name: 'Carlos Mendes', specialty: 'Estruturas', price: 'R$ 5.200', deadline: '12 dias', rating: '4.9 ★' },
    { name: 'Construtora Alfa', specialty: 'Empreitada', price: 'R$ 5.480', deadline: '10 dias', rating: '4.8 ★' },
    { name: 'Equipe Oliveira', specialty: 'Obra completa', price: 'R$ 5.750', deadline: '9 dias', rating: '5.0 ★' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-extrabold uppercase tracking-widest text-[#A34D28]">Orçamentos da obra</p>
        <h1 className="mt-2 text-3xl font-extrabold text-[#1E2923] sm:text-4xl">Peça, compare e contrate com segurança</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          Organize sua solicitação e compare propostas antes de aprovar o contrato.
        </p>
      </div>

      <div className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">
        <div className="grid grid-cols-2 border-b border-stone-200">
          <button
            type="button"
            onClick={() => setActiveTab('request')}
            className={`px-4 py-4 text-sm font-extrabold ${activeTab === 'request' ? 'border-b-2 border-[#A34D28] text-[#A34D28]' : 'text-slate-500'}`}
          >
            Pedir Orçamento
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('compare')}
            className={`px-4 py-4 text-sm font-extrabold ${activeTab === 'compare' ? 'border-b-2 border-[#A34D28] text-[#A34D28]' : 'text-slate-500'}`}
          >
            Comparar Propostas
          </button>
        </div>

        {activeTab === 'request' ? (
          <form onSubmit={saveRequest} className="grid gap-5 p-5 sm:p-8">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="text-sm font-bold text-[#1E2923]">
                Tipo de serviço
                <input
                  required
                  value={form.service}
                  onChange={(event) => updateForm('service', event.target.value)}
                  placeholder="Ex.: Estruturas, elétrica, reforma"
                  className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 font-normal outline-none focus:border-[#A34D28]"
                />
              </label>
              <label className="text-sm font-bold text-[#1E2923]">
                Cidade
                <input
                  required
                  value={form.city}
                  onChange={(event) => updateForm('city', event.target.value)}
                  placeholder="Ex.: Andradina - SP"
                  className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 font-normal outline-none focus:border-[#A34D28]"
                />
              </label>
            </div>
            <label className="text-sm font-bold text-[#1E2923]">
              Descrição do trabalho
              <textarea
                required
                rows={5}
                value={form.description}
                onChange={(event) => updateForm('description', event.target.value)}
                placeholder="Descreva área, quantidade, prazo e materiais."
                className="mt-2 w-full resize-y rounded-xl border border-stone-300 px-4 py-3 font-normal outline-none focus:border-[#A34D28]"
              />
            </label>
            <label className="text-sm font-bold text-[#1E2923]">
              Estimativa de orçamento
              <input
                value={form.budget}
                onChange={(event) => updateForm('budget', event.target.value)}
                placeholder="Ex.: R$ 5.000"
                className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 font-normal outline-none focus:border-[#A34D28]"
              />
            </label>
            {saved && (
              <p className="flex items-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-sm font-bold text-green-800">
                <CheckCircle2 size={18} /> Solicitação salva nesta sessão.
              </p>
            )}
            <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#A34D28] px-6 py-3 text-sm font-extrabold text-white">
              Salvar solicitação <ArrowRight size={17} />
            </button>
          </form>
        ) : (
          <div className="p-5 sm:p-8">
            <div className="grid gap-4 md:grid-cols-3">
              {proposals.map((proposal) => (
                <article key={proposal.name} className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="font-extrabold text-[#1E2923]">{proposal.name}</h2>
                      <p className="mt-1 text-xs text-slate-600">{proposal.specialty}</p>
                    </div>
                    <span className="flex items-center gap-1 rounded-full bg-green-100 px-2 py-1 text-xs font-bold text-green-800">
                      <Star size={12} fill="currentColor" /> {proposal.rating}
                    </span>
                  </div>
                  <p className="mt-5 text-2xl font-extrabold text-[#A34D28]">{proposal.price}</p>
                  <p className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                    <Clock3 size={15} /> Prazo: {proposal.deadline}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate({ name: 'contracts' })}
                    className="mt-5 w-full rounded-full border border-[#A34D28] px-4 py-2.5 text-sm font-extrabold text-[#A34D28] hover:bg-[#A34D28] hover:text-white"
                  >
                    Aprovar e Gerar Contrato →
                  </button>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
