import { useEffect, useMemo, useState } from 'react';
import { Building2, Loader2, Mail, MapPin, MessageCircle, Search, Users } from 'lucide-react';
import PageHero from '@/components/PageHero';
import CitySelectorSpMs from '@/components/CitySelectorSpMs';
import { whatsappAssistantNumber } from '@/lib/supabase';
import type { ProfessionalWithStats } from '@/lib/types';

interface Coordinates {
  lat: number;
  lon: number;
  label: string;
}

const DEFAULT_CITY: Coordinates = {
  lat: -20.8961,
  lon: -51.3794,
  label: 'Andradina - SP',
};

// Coordenadas locais imediatas para evitar latência nas cidades principais
const KNOWN_CITIES: Record<string, Coordinates> = {
  'andradina - sp': DEFAULT_CITY,
  'castilho - sp': { lat: -20.8722, lon: -51.4875, label: 'Castilho - SP' },
  'ilha solteira - sp': { lat: -20.4328, lon: -51.3422, label: 'Ilha Solteira - SP' },
  'pereira barreto - sp': { lat: -20.6383, lon: -51.1092, label: 'Pereira Barreto - SP' },
  'mirandopolis - sp': { lat: -21.1336, lon: -51.1017, label: 'Mirandópolis - SP' },
  'aracatuba - sp': { lat: -21.2089, lon: -50.4328, label: 'Araçatuba - SP' },
  'sao paulo - sp': { lat: -23.5505, lon: -46.6333, label: 'São Paulo - SP' },
  'tres lagoas - ms': { lat: -20.7511, lon: -51.6783, label: 'Três Lagoas - MS' },
  'brasilandia - ms': { lat: -21.2556, lon: -52.0369, label: 'Brasilândia - MS' },
  'agua clara - ms': { lat: -20.4481, lon: -52.8781, label: 'Água Clara - MS' },
  'selviria - ms': { lat: -20.3669, lon: -51.4192, label: 'Selvíria - MS' },
  'ribas do rio pardo - ms': { lat: -20.4431, lon: -53.7589, label: 'Ribas do Rio Pardo - MS' },
  'campo grande - ms': { lat: -20.4697, lon: -54.6201, label: 'Campo Grande - MS' },
  'rio de janeiro - rj': { lat: -22.9068, lon: -43.1729, label: 'Rio de Janeiro - RJ' },
  'belo horizonte - mg': { lat: -19.9167, lon: -43.9345, label: 'Belo Horizonte - MG' },
  'curitiba - pr': { lat: -25.4284, lon: -49.2733, label: 'Curitiba - PR' },
  'salvador - ba': { lat: -12.9714, lon: -38.5014, label: 'Salvador - BA' },
  'brasilia - df': { lat: -15.7975, lon: -47.8919, label: 'Brasília - DF' },
};

function normalizeKey(text: string): string {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
}

export default function ContactPage({
  professionals = [],
}: {
  professionals?: ProfessionalWithStats[];
}) {
  const [cityQuery, setCityQuery] = useState(DEFAULT_CITY.label);
  const [coords, setCoords] = useState<Coordinates>(DEFAULT_CITY);
  const [loadingMap, setLoadingMap] = useState(false);
  const [mapNotice, setMapNotice] = useState('');

  const assistantDigits = whatsappAssistantNumber.replace(/\D/g, '');
  const normalizedPhone = assistantDigits
    ? assistantDigits.startsWith('55')
      ? assistantDigits
      : `55${assistantDigits}`
    : '';
  const whatsappUrl = normalizedPhone
    ? `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(
        `Olá! Vim pela página Fale Conosco da OneClickObra (região de ${coords.label}).`,
      )}`
    : '';

  const locateCity = async (rawCity: string) => {
    const cleaned = rawCity.trim() || DEFAULT_CITY.label;
    const key = normalizeKey(cleaned);
    setMapNotice('');

    if (KNOWN_CITIES[key]) {
      setCoords(KNOWN_CITIES[key]);
      return;
    }

    setLoadingMap(true);
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&q=${encodeURIComponent(cleaned)}`,
        { headers: { Accept: 'application/json' } },
      );
      if (!response.ok) throw new Error('Geocodificação indisponível');
      const data = (await response.json()) as Array<{ lat: string; lon: string }>;
      if (data[0]) {
        setCoords({
          lat: Number(data[0].lat),
          lon: Number(data[0].lon),
          label: cleaned,
        });
      } else {
        setMapNotice('Cidade não localizada no mapa; exibindo a região de referência.');
      }
    } catch {
      setMapNotice('Não foi possível atualizar as coordenadas agora. Exibindo o mapa atual.');
    } finally {
      setLoadingMap(false);
    }
  };

  useEffect(() => {
    const key = normalizeKey(cityQuery);
    if (KNOWN_CITIES[key]) {
      setCoords(KNOWN_CITIES[key]);
      setMapNotice('');
    }
  }, [cityQuery]);

  const mapEmbedUrl = useMemo(() => {
    const delta = 0.08;
    const left = (coords.lon - delta).toFixed(5);
    const right = (coords.lon + delta).toFixed(5);
    const bottom = (coords.lat - delta * 0.7).toFixed(5);
    const top = (coords.lat + delta * 0.7).toFixed(5);
    return `https://www.openstreetmap.org/export/embed.html?bbox=${left}%2C${bottom}%2C${right}%2C${top}&layer=mapnik&marker=${coords.lat.toFixed(5)}%2C${coords.lon.toFixed(5)}`;
  }, [coords]);

  const coverage = useMemo(() => {
    const [cityNameRaw, stateRaw] = coords.label.split(' - ');
    const cityNorm = normalizeKey(cityNameRaw ?? '');
    const stateNorm = normalizeKey(stateRaw ?? '');

    const matching = professionals.filter((p) => {
      const pCity = normalizeKey(p.city ?? '');
      const pState = normalizeKey(p.state ?? '');
      return (cityNorm && pCity === cityNorm) || (!cityNorm && stateNorm && pState === stateNorm);
    });

    const companiesCount = matching.filter((p) => p.user_type === 'company').length;
    const prosCount = matching.length - companiesCount;

    return { prosCount, companiesCount, total: matching.length };
  }, [coords.label, professionals]);

  return (
    <div className="min-h-screen bg-[#F5F2EB] text-[#1E1E1E]">
      <PageHero
        section="about"
        badge="Fale Conosco"
        title="Atendimento próximo e cobertura regional em tempo real"
        subtitle="Consulte o mapa dinâmico a partir de Andradina - SP para verificar a presença de profissionais e empresas na sua cidade."
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Coluna Esquerda: Canais Oficiais + Cobertura */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#D6CFC7] bg-white p-6 shadow-sm">
              <h2 className="text-xl font-extrabold text-[#1B302C]">Canais de Atendimento</h2>
              <p className="mt-1.5 text-sm text-[#64748B]">
                Fale diretamente com a equipe da OneClickObra para dúvidas, parcerias ou suporte.
              </p>

              <div className="mt-5 space-y-3">
                <a
                  href="mailto:OneClickObra@gmail.com?subject=Contato%20OneClickObra"
                  className="flex items-center gap-3 rounded-2xl border border-[#D6CFC7] bg-[#F5F2EB] p-4 transition hover:border-[#9E472A]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#9E472A] text-[#F5F2EB]">
                    <Mail size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                      E-mail Oficial
                    </p>
                    <p className="truncate text-sm font-semibold text-[#1B302C]">
                      OneClickObra@gmail.com
                    </p>
                  </div>
                </a>

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-2xl border border-[#D6CFC7] bg-[#1B302C] p-4 text-[#F5F2EB] transition hover:bg-[#1B302C]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B88A44] text-[#1B302C]">
                      <MessageCircle size={18} />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#B88A44]">
                        WhatsApp
                      </p>
                      <p className="text-sm font-semibold">Conversar com a equipe</p>
                    </div>
                  </a>
                )}

                <div className="flex items-center gap-3 rounded-2xl border border-[#D6CFC7] bg-[#F5F2EB] p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#1B302C] border border-[#D6CFC7]">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                      Região Base
                    </p>
                    <p className="text-sm font-semibold text-[#1B302C]">
                      Andradina — SP (atuação em todo o Brasil)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Cobertura real da cidade pesquisada */}
            <div className="rounded-3xl border border-[#D6CFC7] bg-white p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-[#9E472A]">
                Cobertura na região selecionada
              </p>
              <h3 className="mt-1 text-lg font-extrabold text-[#1B302C]">{coords.label}</h3>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-[#D6CFC7] bg-[#F5F2EB] p-4">
                  <Users size={18} className="text-[#9E472A]" />
                  <p className="mt-2 text-2xl font-extrabold text-[#1B302C]">{coverage.prosCount}</p>
                  <p className="text-xs text-[#64748B]">Profissionais cadastrados</p>
                </div>
                <div className="rounded-2xl border border-[#D6CFC7] bg-[#F5F2EB] p-4">
                  <Building2 size={18} className="text-[#1B302C]" />
                  <p className="mt-2 text-2xl font-extrabold text-[#1B302C]">
                    {coverage.companiesCount}
                  </p>
                  <p className="text-xs text-[#64748B]">Empresas na base</p>
                </div>
              </div>
              <p className="mt-3 text-xs text-[#64748B]">
                Dados exibidos diretamente dos cadastros ativos da plataforma para {coords.label}.
              </p>
            </div>
          </div>

          {/* Coluna Direita: Busca + Mapa Dinâmico OpenStreetMap */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-[#D6CFC7] bg-white shadow-sm">
              <div className="border-b border-[#D6CFC7] p-5 sm:p-6">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Pesquisar cidade no mapa
                </label>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void locateCity(cityQuery);
                  }}
                  className="mt-2 flex flex-col gap-2.5 sm:flex-row sm:items-center"
                >
                  <div className="flex-1">
                    <CitySelectorSpMs
                      value={cityQuery}
                      onChange={setCityQuery}
                      placeholder="Ex.: Andradina - SP, Três Lagoas - MS..."
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loadingMap}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#9E472A] px-5 py-2.5 text-sm font-semibold text-[#F5F2EB] transition hover:bg-[#7D351E] disabled:opacity-60"
                  >
                    {loadingMap ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <Search size={16} />
                    )}
                    <span>Atualizar mapa</span>
                  </button>
                </form>
                {mapNotice && (
                  <p role="status" className="mt-2 text-xs text-[#9E472A]">
                    {mapNotice}
                  </p>
                )}
              </div>

              <div className="relative h-[380px] w-full bg-[#F5F2EB] sm:h-[440px]">
                <iframe
                  title={`Mapa dinâmico de ${coords.label}`}
                  src={mapEmbedUrl}
                  loading="lazy"
                  className="h-full w-full border-0"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-[#D6CFC7] bg-[#1B302C]/90 px-3.5 py-1.5 text-xs font-semibold text-[#F5F2EB] shadow-md backdrop-blur-sm">
                  <MapPin size={13} className="text-[#B88A44]" />
                  {coords.label}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
