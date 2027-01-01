import { useState } from 'react';
import { ArrowRight, ClipboardCheck, Handshake, HardHat, MessageCircle, ShieldCheck, Star, Users, X } from 'lucide-react';
import type { Job, ProfessionalWithStats, Review } from '@/lib/types';
import CommunityBenefitsSection from '@/components/CommunityBenefitsSection';
import CommunityFeed from '@/components/CommunityFeed';
import { useNav } from '@/lib/nav';
import PageHero from '@/components/PageHero';

interface CommunityPageProps {
  professionals?: ProfessionalWithStats[];
  jobs?: Job[];
}

const bestPractices = [
  { title: 'Combine o escopo por escrito', detail: 'Alinhe etapas, materiais, prazos e responsabilidades antes de iniciar o serviço.', icon: ClipboardCheck },
  { title: 'Priorize segurança', detail: 'Use os equipamentos adequados e interrompa a atividade diante de um risco.', icon: ShieldCheck },
  { title: 'Valorize o diálogo', detail: 'Mantenha clientes, equipes e parceiros atualizados durante toda a obra.', icon: MessageCircle },
];

export default function CommunityPage({ professionals = [], jobs = [] }: CommunityPageProps) {
  const { navigate } = useNav();
  const [selectedPractice, setSelectedPractice] = useState<(typeof bestPractices)[number] | null>(null);
  const reviews = professionals
    .flatMap((professional) => (professional.reviews ?? [])
      .filter((review) => review.comment?.trim())
      .map((review) => ({ ...review, professionalName: professional.full_name })))
    .sort((first, second) => second.created_at.localeCompare(first.created_at))
    .slice(0, 3);
  const reviewCount = professionals.reduce((total, professional) => total + professional.review_count, 0);
  const availableCount = professionals.filter((professional) => professional.is_available === true).length;

  return (
    <div className="min-h-screen animate-fade-in bg-[#F7F5F0]">
      <PageHero
        pageLabel="Comunidade"
        eyebrow="Comunidade OneClickObra"
        icon={HardHat}
        title="Cada obra fica melhor quando a gente constrói junto."
        description="Compartilhe experiências, reconheça bons trabalhos e encontre ideias para fortalecer a comunidade da construção."
        actions={(
          <button type="button" onClick={() => document.getElementById('community-feed-title')?.scrollIntoView({ behavior: 'smooth', block: 'start' })} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D95D24] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#C24E1B]">
            Conhecer a comunidade <ArrowRight size={17} />
          </button>
        )}
        visual={<img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=85" alt="Profissionais reunidos em uma obra" className="h-[300px] w-full object-cover sm:h-[390px]" />}
        floatingBadges={(
          <>
            <span className="absolute left-0 top-8 rounded-xl border border-stone-100 bg-white/95 px-4 py-2.5 text-sm font-semibold text-stone-900 shadow-md sm:left-2 sm:top-10">
              <span className="block text-blue-700">Juntos construímos</span>mais confiança
            </span>
            <span className="absolute bottom-7 right-0 rounded-xl border border-stone-100 bg-white/95 px-4 py-2.5 text-sm font-semibold text-stone-900 shadow-md sm:bottom-10 sm:right-2">
              Pessoas que fazem acontecer
            </span>
          </>
        )}
      />

      <section className="px-4 py-5 sm:px-6 lg:px-8" aria-label="Confiança na comunidade">
        <div className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-3">
          <CommunityTrust label="Perfis Verificados" icon={ShieldCheck} />
          <CommunityTrust label="Negociação 100% Direta" icon={Handshake} />
          <CommunityTrust label="Avaliações Reais" icon={Star} />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-3 px-4 py-7 sm:grid-cols-3 sm:px-6 lg:px-8" aria-label="Indicadores da comunidade">
        <CommunityMetric label="Profissionais disponíveis" value={availableCount} zeroLabel="Seja o 1º" icon={Users} />
        <CommunityMetric label="Avaliações compartilhadas" value={reviewCount} zeroLabel="Sem avaliações ainda" icon={Star} />
        <CommunityMetric label="Oportunidades abertas" value={jobs.length} zeroLabel="Publique grátis" icon={ClipboardCheck} />
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        <section aria-labelledby="community-reviews-title">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-orange-700">Experiências reais</p>
              <h2 id="community-reviews-title" className="mt-1 section-title">Avaliações e depoimentos</h2>
            </div>
            <button type="button" onClick={() => navigate({ name: 'professionals' })} className="btn-outline self-start !border-orange-200 !text-orange-800 hover:!border-orange-400 sm:self-auto">
              Deixar minha avaliação <ArrowRight size={16} />
            </button>
          </div>
          <p className="mb-4 text-sm text-slate-500">Escolha um profissional para conhecer o perfil e compartilhar sua experiência.</p>
          {reviews.length ? (
            <div className="grid gap-4 md:grid-cols-3">
              {reviews.map((review: Review & { professionalName: string }) => (
                <article key={review.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex items-center gap-1 text-orange-500" aria-label={`Avaliação ${review.rating} de 5`}>
                    {Array.from({ length: 5 }, (_, index) => <Star key={index} size={14} fill={index < review.rating ? 'currentColor' : 'none'} />)}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">“{review.comment}”</p>
                  <p className="mt-4 text-xs font-semibold text-navy-800">{review.reviewer_name} · {review.professionalName}</p>
                </article>
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-5 text-sm text-slate-600">As avaliações dos profissionais aparecerão aqui conforme forem publicadas pela comunidade.</p>
          )}
        </section>

        <CommunityBenefitsSection />

        <section aria-labelledby="community-tips-title">
          <div className="mb-5">
            <p className="text-sm font-bold uppercase tracking-wider text-orange-700">Boas práticas</p>
            <h2 id="community-tips-title" className="mt-1 section-title">Pequenos cuidados, obras melhores.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {bestPractices.map(({ title, detail, icon: Icon }, index) => (
              <button
                key={title}
                type="button"
                onClick={() => setSelectedPractice({ title, detail, icon: Icon })}
                className="rounded-2xl border border-orange-100 bg-white p-5 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg motion-safe:animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600"><Icon size={22} /></span>
                <h3 className="mt-4 font-display font-bold text-navy-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{detail}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-orange-700">Ver orientações <ArrowRight size={14} /></span>
              </button>
            ))}
          </div>
        </section>

        <section aria-labelledby="community-feed-title">
          <div className="mb-5">
            <p className="text-sm font-bold uppercase tracking-wider text-orange-700">Da comunidade para a comunidade</p>
            <h2 id="community-feed-title" className="mt-1 section-title">Compartilhe o que acontece na sua obra</h2>
          </div>
          <CommunityFeed />
        </section>
      </div>
      {selectedPractice && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-navy-950/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPractice.title}
          onClick={() => setSelectedPractice(null)}
        >
          <div className="w-full max-w-lg rounded-3xl border border-orange-100 bg-white p-6 shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-orange-700">Boas práticas</p>
                <h2 className="mt-2 text-xl font-extrabold text-navy-900">{selectedPractice.title}</h2>
              </div>
              <button type="button" onClick={() => setSelectedPractice(null)} aria-label="Fechar" className="rounded-full border border-stone-200 p-2 text-slate-500 hover:border-orange-300 hover:text-orange-700">
                <X size={18} />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">{selectedPractice.detail}</p>
            <button type="button" onClick={() => { setSelectedPractice(null); navigate({ name: 'community' }); document.getElementById('community-feed-title')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#A34D28] px-5 py-3 text-sm font-bold text-white">
              Compartilhar na comunidade <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function CommunityTrust({ label, icon: Icon }: { label: string; icon: typeof ShieldCheck }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-white px-4 py-3 text-stone-800 shadow-sm">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><Icon size={20} /></span>
      <span className="text-sm font-semibold">{label}</span>
    </div>
  );
}

function CommunityMetric({ label, value, zeroLabel, icon: Icon }: { label: string; value: number; zeroLabel: string; icon: typeof Users }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600"><Icon size={20} /></span>
      <div>
        {value > 0
          ? <p className="text-xl font-extrabold text-navy-900">{value}</p>
          : <span className="inline-flex rounded-full bg-orange-100 px-3 py-1 text-xs font-extrabold text-orange-700">{zeroLabel}</span>}
        <p className="mt-1 text-xs text-slate-500">{label}</p>
      </div>
    </div>
  );
}
