import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { useNav } from '@/lib/nav';

const videos = [
  {
    title: 'Como funciona o OneClickObra',
    description: 'Uma apresentação rápida de como encontrar profissionais e oportunidades.',
    storyboard: true,
    thumbnail: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=960&q=80',
    alt: 'Equipe trabalhando em uma obra',
    tag: 'A plataforma',
  },
  {
    title: 'Transformação Antes e Depois',
    description: 'Inspire-se com etapas e resultados de projetos de reforma.',
    videoId: 'leUm1l7ovpo',
    thumbnail: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=960&q=80',
    alt: 'Ambiente residencial renovado',
    tag: 'Obras reais',
  },
  {
    title: 'Dica Rápida de Obra',
    description: 'Boas práticas de materiais e execução para o dia a dia.',
    videoId: 'EAkGRJQGWKY',
    thumbnail: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=960&q=80',
    alt: 'Projeto técnico de construção',
    tag: 'Dica prática',
  },
];

export default function QuickVideos() {
  const [selected, setSelected] = useState<(typeof videos)[number] | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + videos.length) % videos.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % videos.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 45) {
      if (delta > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  return (
    <>
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8" aria-labelledby="quick-videos-title">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-[#9E472A]">OneClickObra em ação</p>
              <h2 id="quick-videos-title" className="mt-2 section-title">Vídeos rápidos &amp; reels da obra</h2>
              <p className="mt-2 text-sm text-gray-600">Conheça a plataforma, veja ideias de transformação e aprenda uma dica prática.</p>
            </div>
            <div className="flex items-center gap-3 self-start sm:self-auto">
              <span className="badge bg-[#FFFDF9] text-slate-700 border border-stone-200">Players carregam só ao clicar</span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Vídeo anterior"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-[#FFFDF9] text-slate-700 transition hover:border-[#9E472A] hover:text-[#9E472A]"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Próximo vídeo"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-[#FFFDF9] text-slate-700 transition hover:border-[#9E472A] hover:text-[#9E472A]"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Carrossel mobile com swipe */}
          <div
            className="mt-7 md:hidden"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="overflow-hidden rounded-2xl">
              <div
                className="flex transition-transform duration-300 ease-out"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {videos.map((video) => (
                  <div key={video.title} className="w-full shrink-0 px-0.5">
                    <button
                      type="button"
                      onClick={() => setSelected(video)}
                      className="group w-full overflow-hidden rounded-2xl border border-stone-200 bg-[#FFFDF9] text-left shadow-sm transition hover:border-[#9E472A]/60"
                    >
                      <span className="relative block aspect-video overflow-hidden bg-navy-900">
                        <img src={video.thumbnail} alt={video.alt} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                        <span className="absolute inset-0 bg-navy-950/25 transition group-hover:bg-navy-950/40" />
                        <span className="absolute left-3 top-3 rounded-full bg-[#9E472A] px-3 py-1 text-[11px] font-bold text-white">{video.tag}</span>
                        <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#9E472A] shadow-lg transition group-hover:scale-110"><Play size={23} fill="currentColor" /></span>
                      </span>
                      <span className="block p-5">
                        <span className="block font-display text-lg font-bold text-navy-900">{video.title}</span>
                        <span className="mt-2 block text-sm leading-relaxed text-gray-600">{video.description}</span>
                      </span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 flex items-center justify-center gap-2">
              {videos.map((video, idx) => (
                <button
                  key={video.title}
                  type="button"
                  aria-label={`Selecionar vídeo ${idx + 1}: ${video.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    activeIndex === idx ? 'w-7 bg-[#9E472A]' : 'w-2.5 bg-stone-300'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Grade interativa em telas médias e grandes */}
          <div className="mt-7 hidden gap-5 md:grid md:grid-cols-3">
            {videos.map((video, idx) => {
              const isHighlighted = activeIndex === idx;
              return (
                <button
                  type="button"
                  key={video.title}
                  onClick={() => {
                    setActiveIndex(idx);
                    setSelected(video);
                  }}
                  className={`group overflow-hidden rounded-2xl border bg-[#FFFDF9] text-left transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                    isHighlighted
                      ? 'border-[#9E472A] shadow-lg ring-2 ring-[#9E472A]/15'
                      : 'border-stone-200 shadow-sm hover:border-[#9E472A]/60'
                  }`}
                >
                  <span className="relative block aspect-video overflow-hidden bg-navy-900">
                    <img src={video.thumbnail} alt={video.alt} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                    <span className="absolute inset-0 bg-navy-950/25 transition group-hover:bg-navy-950/40" />
                    <span className="absolute left-3 top-3 rounded-full bg-[#9E472A] px-3 py-1 text-[11px] font-bold text-white">{video.tag}</span>
                    <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#9E472A] shadow-lg transition group-hover:scale-110"><Play size={23} fill="currentColor" /></span>
                  </span>
                  <span className="block p-5">
                    <span className="block font-display text-lg font-bold text-navy-900">{video.title}</span>
                    <span className="mt-2 block text-sm leading-relaxed text-gray-600">{video.description}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
      {selected && <VideoModal video={selected} onClose={() => setSelected(null)} />}
    </>
  );
}

export function PracticalVideoCard() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="group flex w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition hover:shadow-lg sm:flex-row">
        <span className="relative block aspect-video shrink-0 overflow-hidden bg-navy-900 sm:aspect-auto sm:w-2/5">
          <img src={videos[2].thumbnail} alt={videos[2].alt} loading="lazy" className="h-full w-full object-cover" />
          <span className="absolute inset-0 grid place-items-center bg-navy-950/20"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#10B981] text-[#0B1917]"><Play size={20} fill="currentColor" /></span></span>
        </span>
        <span className="flex flex-1 flex-col justify-center p-5">
          <span className="text-xs font-bold uppercase tracking-wide text-[#10B981]">Vídeo prático</span>
          <span className="mt-2 font-display text-lg font-bold text-navy-900">{videos[2].title}</span>
          <span className="mt-1 text-sm text-gray-600">Assista a orientações rápidas sobre materiais e execução.</span>
        </span>
      </button>
      {open && <VideoModal video={videos[2]} onClose={() => setOpen(false)} />}
    </>
  );
}

function VideoModal({ video, onClose }: { video: (typeof videos)[number]; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const { navigate } = useNav();
  const steps = [
    {
      title: 'Encontre profissionais',
      description: 'Publique sua necessidade e encontre profissionais verificados perto da sua obra.',
      eyebrow: 'PASSO 1 DE 3',
    },
    {
      title: 'Compare perfis e trabalhos',
      description: 'Confira experiência, avaliações, disponibilidade e portfólio antes de escolher.',
      eyebrow: 'PASSO 2 DE 3',
    },
    {
      title: 'Conecte-se e construa',
      description: 'Solicite um orçamento, combine os detalhes e acompanhe a entrega da sua obra.',
      eyebrow: 'PASSO 3 DE 3',
    },
  ];

  useEffect(() => {
    if (!video.storyboard) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [video.storyboard, onClose]);

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep((current) => current + 1);
      return;
    }
    onClose();
    navigate({ name: 'jobs' });
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-950/80 p-4 backdrop-blur-sm" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={video.title} className="w-full max-w-4xl overflow-hidden rounded-2xl bg-navy-950 shadow-2xl" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-center justify-between gap-4 px-4 py-3 text-white sm:px-6">
          <h2 className="font-display font-bold">{video.title}</h2>
          <button type="button" onClick={onClose} aria-label="Fechar vídeo" className="rounded-lg p-2 text-white/70 hover:bg-white/10 hover:text-white"><X size={21} /></button>
        </div>
        <div className={video.storyboard ? 'bg-black' : 'aspect-video bg-black'}>
          {video.videoId ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.videoId}`}
              title={video.title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : (
            <div
              className="relative flex h-full min-h-[420px] flex-col overflow-hidden bg-cover bg-center text-white sm:min-h-[520px]"
              style={{
                backgroundImage:
                  'linear-gradient(135deg, rgba(13,27,30,.98), rgba(19,38,42,.94) 58%, rgba(0,208,156,.18)), url(https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=85)',
              }}
            >
              <span className="absolute right-3 top-3 z-10 rounded-full bg-[#10B981] px-3 py-1 text-[10px] font-bold text-[#0B1917] sm:right-6 sm:top-6 sm:text-xs">
                APRESENTAÇÃO DEMONSTRATIVA
              </span>

              <div className="relative z-[2] grid flex-1 gap-5 p-5 pt-14 sm:gap-8 sm:p-10 sm:pt-12 lg:grid-cols-[1fr_420px] lg:items-center">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#10B981]">
                    {steps[step].eyebrow}
                  </span>
                  <h3 className="mt-3 max-w-xl font-display text-2xl font-extrabold sm:text-4xl">
                    {steps[step].title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                    {steps[step].description}
                  </p>

                  {step === 0 && (
                    <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
                      {[
                        ['4', 'profissionais em 10 min'],
                        ['12 min', 'primeiro contato'],
                        ['100%', 'processo gratuito'],
                      ].map(([value, label]) => (
                        <div key={label} className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm sm:p-4">
                          <strong className="block text-lg text-[#10B981] sm:text-2xl">{value}</strong>
                          <span className="mt-1 block text-[10px] leading-tight text-white/75 sm:text-xs">{label}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {step === 1 && (
                    <div className="mt-6 grid gap-2">
                      {[
                        ['Carlos Mendes', 'Pedreiro estrutural', '4.9 ★'],
                        ['Rafael Oliveira', 'Eletricista', '4.8 ★'],
                        ['Marcos Santos', 'Pintor e acabamentos', '5.0 ★'],
                      ].map(([name, role, rating]) => (
                        <div key={name} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/10 p-3 backdrop-blur-sm">
                          <div>
                            <strong className="block text-sm">{name}</strong>
                            <span className="text-xs text-white/65">{role}</span>
                          </div>
                          <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-extrabold text-green-800">{rating}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {step === 2 && (
                    <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
                      {[
                        ['3', 'opções comparadas'],
                        ['R$ 230', 'economia possível'],
                        ['24h', 'entrega disponível'],
                      ].map(([value, label]) => (
                        <div key={label} className="rounded-xl border border-[#10B981]/25 bg-white/10 p-3 backdrop-blur-sm sm:p-4">
                          <strong className="block text-lg text-[#10B981] sm:text-2xl">{value}</strong>
                          <span className="mt-1 block text-[10px] leading-tight text-white/75 sm:text-xs">{label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-2xl border border-white/15 bg-white p-4 text-navy-900 shadow-2xl sm:p-5">
                  {step === 0 && (
                    <>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#10B981]">Pedido publicado</span>
                      <h4 className="mt-2 font-display text-lg font-bold">Reforma estrutural • 45 m²</h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">Levantar 6 colunas, vigas e bater laje residencial.</p>
                      <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                        <span className="rounded-lg bg-[#FFFDF9] p-3"><strong>Local</strong><br />Andradina - SP</span>
                        <span className="rounded-lg bg-[#FFFDF9] p-3"><strong>Orçamento</strong><br />R$ 4.500–6.000</span>
                      </div>
                    </>
                  )}
                  {step === 1 && (
                    <>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#10B981]">Comparação de perfis</span>
                      <h4 className="mt-2 font-display text-lg font-bold">Escolha pelo perfil certo</h4>
                      <div className="mt-4 space-y-2">
                        {['Experiência comprovada', 'Avaliações verificadas', 'Resposta rápida'].map((label) => (
                          <div key={label} className="flex items-center justify-between rounded-lg bg-[#FFFDF9] px-3 py-2.5 text-sm">
                            <span>{label}</span>
                            <span className="font-extrabold text-green-700">✓</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                  {step === 2 && (
                    <>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#10B981]">Contrato e contratação</span>
                      <h4 className="mt-2 font-display text-lg font-bold">Pronto para começar</h4>
                      <p className="mt-3 rounded-xl border border-dashed border-[#10B981]/50 bg-[#FFFDF9] p-3 text-sm leading-relaxed text-slate-700">
                        Compare propostas, confirme o orçamento e avance para a página de contratação.
                      </p>
                    </>
                  )}
                </div>
              </div>

              <div className="relative z-[3] flex flex-col gap-3 border-t border-white/10 bg-navy-950/35 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-10">
                <div className="flex items-center gap-2" aria-label="Etapas da apresentação">
                  {steps.map((item, index) => (
                    <button
                      key={item.title}
                      type="button"
                      aria-label={`Etapa ${index + 1}`}
                      onClick={() => setStep(index)}
                      className={`h-2.5 rounded-full transition-all ${step === index ? 'w-8 bg-orange-400' : 'w-2.5 bg-white/40'}`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  {step > 0 && (
                    <button
                      type="button"
                      onClick={() => setStep((current) => current - 1)}
                      className="rounded-xl border border-white/20 px-4 py-2.5 text-sm font-bold text-white"
                    >
                      Anterior
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-4 py-2.5 text-sm font-extrabold text-[#0B1917]"
                  >
                    {step === steps.length - 1 ? 'Testar agora na prática →' : 'Próxima etapa'}
                    {step < steps.length - 1 && <ArrowRight size={16} />}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
        <p className="px-4 py-3 text-xs text-white/60 sm:px-6">{video.videoId ? 'Vídeo hospedado no YouTube. O conteúdo é de responsabilidade do canal de origem.' : 'Apresentação leve da plataforma; nenhum vídeo é carregado no dispositivo.'}</p>
      </div>
    </div>
  );
}
