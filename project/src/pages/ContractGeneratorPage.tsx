import React, { useState, useMemo, useEffect } from 'react';
import {
  FileText,
  ShieldCheck,
  Lock,
  Download,
  CheckCircle2,
  Building2,
  User,
  Users,
  AlertTriangle,
  Eye,
  CreditCard,
  Sparkles,
  X,
  RotateCcw,
  ExternalLink,
} from 'lucide-react';
import { isValidCnpj, isValidCpf } from '@/lib/security';

// Payment Link da emissão do Contrato Blindado
const CONTRACT_CHECKOUT_URLS: Record<ContractType, string> = {
  PF_PROF: import.meta.env.VITE_KIWIFY_CONTRATO_PF_URL?.trim() || 'https://kiwify.com.br',
  PJ_PROF: import.meta.env.VITE_KIWIFY_CONTRATO_B2B_URL?.trim() || 'https://kiwify.com.br',
  PROF_PROF: import.meta.env.VITE_KIWIFY_CONTRATO_SUB_URL?.trim() || 'https://kiwify.com.br',
};

type ContractType = 'PF_PROF' | 'PJ_PROF' | 'PROF_PROF';

interface ContractFormData {
  contratanteNome: string;
  contratanteDoc: string;
  contratanteEndereco: string;
  contratanteContato: string;
  contratadoNome: string;
  contratadoDoc: string;
  contratadoEndereco: string;
  contratadoContato: string;
  enderecoObra: string;
  escopoServicos: string;
  responsavelMateriais: 'CONTRATANTE' | 'CONTRATADO';
  dataInicio: string;
  dataTermino: string;
  valorTotal: string;
  formaPagamento: string;
  chavePix: string;
  cidadeForo: string;
  clausulasAdicionais: string;
}

const INITIAL_FORM: ContractFormData = {
  contratanteNome: '',
  contratanteDoc: '',
  contratanteEndereco: '',
  contratanteContato: '',
  contratadoNome: '',
  contratadoDoc: '',
  contratadoEndereco: '',
  contratadoContato: '',
  enderecoObra: '',
  escopoServicos:
    'a) Demolição controlada, retirada de entulho ensacado e regularização de contrapiso;\nb) Assentamento de revestimentos cerâmicos/porcelanato com rejuntamento;\nc) Instalações elétricas e hidráulicas pontuais conforme projeto/croqui;\nd) Emassamento, lixamento e pintura acrílica interna/externa em 2 demãos.',
  responsavelMateriais: 'CONTRATANTE',
  dataInicio: '',
  dataTermino: '',
  valorTotal: '',
  formaPagamento:
    '30% na assinatura (sinal/mobilização), 40% na medição intermediária (50% concluído) e 30% na vistoria e entrega final.',
  chavePix: '',
  cidadeForo: 'Andradina - SP',
  clausulasAdicionais: '',
};

const CONTRACT_MODELS: Record<
  ContractType,
  {
    badge: string;
    title: string;
    subtitle: string;
    party1Label: string;
    party2Label: string;
    icon: React.ReactNode;
  }
> = {
  PF_PROF: {
    badge: 'Modelo 1 • Residencial / Reforma',
    title: 'CONTRATO DE PRESTAÇÃO DE SERVIÇOS DE CONSTRUÇÃO E REFORMA',
    subtitle: 'MODALIDADE: CLIENTE PESSOA FÍSICA (PF) ↔ PROFISSIONAL AUTÔNOMO / MEI',
    party1Label: 'CONTRATANTE (Cliente Proprietário/Possuidor)',
    party2Label: 'CONTRATADO (Profissional Executor)',
    icon: <User className="w-5 h-5" />,
  },
  PJ_PROF: {
    badge: 'Modelo 2 • Corporativo B2B / NRs',
    title: 'CONTRATO DE PRESTAÇÃO DE SERVIÇOS TÉCNICOS E EMPREITADA (B2B)',
    subtitle: 'MODALIDADE: EMPRESA / CONSTRUTORA (PJ) ↔ PROFISSIONAL (MEI / PJ)',
    party1Label: 'CONTRATANTE (Empresa / Construtora PJ)',
    party2Label: 'CONTRATADO (Prestador de Serviços PJ / MEI)',
    icon: <Building2 className="w-5 h-5" />,
  },
  PROF_PROF: {
    badge: 'Modelo 3 • Subempreitada + Não-Aliciamento',
    title: 'CONTRATO DE PARCERIA TÉCNICA E SUBEMPREITADA PROFISSIONAL',
    subtitle: 'MODALIDADE: PROFISSIONAL TITULAR ↔ PROFISSIONAL PARCEIRO / SUBCONTRATADO',
    party1Label: 'PROFISSIONAL CONTRATANTE (Titular da Obra)',
    party2Label: 'PROFISSIONAL SUBCONTRATADO (Parceiro Executor)',
    icon: <Users className="w-5 h-5" />,
  },
};

function formatDateBr(isoDate: string): string {
  if (!isoDate) return '___/___/______';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const [year, month, day] = parts;
  return `${day}/${month}/${year}`;
}

function validateDocWarning(value: string): string {
  const digits = value.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.length === 11 && !isValidCpf(digits)) {
    return 'CPF com dígitos verificadores inválidos.';
  }
  if (digits.length === 14 && !isValidCnpj(digits)) {
    return 'CNPJ com dígitos verificadores inválidos.';
  }
  if (digits.length > 0 && digits.length !== 11 && digits.length !== 14) {
    return 'Informe 11 dígitos (CPF) ou 14 dígitos (CNPJ).';
  }
  return '';
}

function isPlaceholderCheckoutUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return (
      (parsed.hostname === 'stripe.com' || parsed.hostname === 'kiwify.app' || parsed.hostname === 'kiwify.com.br') &&
      (parsed.pathname === '/' || !parsed.pathname)
    );
  } catch {
    return true;
  }
}

export default function ContractGeneratorPage() {
  const [selectedType, setSelectedType] = useState<ContractType>('PF_PROF');
  const [form, setForm] = useState<ContractFormData>(INITIAL_FORM);
  const [isUnlocked] = useState<boolean>(false);
  const [showCheckoutModal, setShowCheckoutModal] = useState<boolean>(false);

  const docHash = useMemo(() => {
    const prefix = selectedType === 'PF_PROF' ? 'PF' : selectedType === 'PJ_PROF' ? 'B2B' : 'SUB';
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `ID-OCO-${prefix}-2026-${rand}`;
  }, [selectedType]);

  const currentDateFormatted = useMemo(() => {
    return new Date().toLocaleString('pt-BR', {
      dateStyle: 'short',
      timeStyle: 'short',
    });
  }, []);

  useEffect(() => {
    if (!showCheckoutModal) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowCheckoutModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showCheckoutModal]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
  };

  const handlePrintPdf = () => {
    if (!isUnlocked) {
      setShowCheckoutModal(true);
      return;
    }
    window.print();
  };

  const model = CONTRACT_MODELS[selectedType];
  const contratanteDocWarning = validateDocWarning(form.contratanteDoc);
  const contratadoDocWarning = validateDocWarning(form.contratadoDoc);
  const contractCheckoutUrl = CONTRACT_CHECKOUT_URLS[selectedType];
  const isCheckoutPlaceholder = isPlaceholderCheckoutUrl(contractCheckoutUrl);

  const valOrBlank = (val: string, placeholder = '____________________________________') =>
    val.trim() ? val.trim() : placeholder;

  const escopoLinhas = form.escopoServicos
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Estilos dedicados para impressão em PDF limpo (3-4 páginas) */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-contract, #printable-contract * {
            visibility: visible;
          }
          #printable-contract {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            box-shadow: none !important;
            border: none !important;
            padding: 0 !important;
            margin: 0 !important;
            background: #ffffff !important;
          }
          .no-print {
            display: none !important;
          }
          .contract-clause {
            page-break-inside: avoid;
          }
          .contract-locked-blur {
            filter: none !important;
          }
        }
      `}</style>

      {/* Cabeçalho da Ferramenta */}
      <div className="bg-[#263026] text-white py-10 px-4 no-print">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <span className="inline-flex items-center gap-2 bg-[#6E7F6B]/20 text-[#6E7F6B] border border-[#6E7F6B]/40 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              Ferramenta Jurídica • OneClickObra
            </span>
            <span className="text-xs text-slate-300 italic">
              Quem entende de obra, encontra na OneClickObra.
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Gerador de Contratos Blindados da Construção Civil
          </h1>
          <p className="mt-2 text-slate-300 max-w-3xl text-sm md:text-base">
            Preencha os dados da obra gratuitamente, visualize a minuta completa com cláusulas de
            segurança (Código Civil, CDC, NRs e Não-Aliciamento) e emita o PDF oficial pronto para
            assinatura por apenas <strong className="text-[#6E7F6B]">R$ 12,90</strong>.
          </p>
        </div>
      </div>

      {/* Seletor das 3 Modalidades */}
      <div className="max-w-7xl mx-auto px-4 -mt-6 no-print">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(Object.keys(CONTRACT_MODELS) as ContractType[]).map((key) => {
            const item = CONTRACT_MODELS[key];
            const active = selectedType === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedType(key)}
                className={`text-left p-5 rounded-xl border-2 transition-all shadow-sm ${
                  active
                    ? 'bg-white border-[#6E7F6B] ring-2 ring-[#6E7F6B]/20'
                    : 'bg-white/95 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`p-2 rounded-lg shrink-0 ${
                      active ? 'bg-[#6E7F6B] text-[#0B1917]' : 'bg-slate-100 text-[#263026]'
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 text-right">
                    {item.badge}
                  </span>
                </div>
                <h2 className="font-bold text-[#263026] text-sm md:text-base leading-snug">
                  {item.subtitle.replace('MODALIDADE: ', '')}
                </h2>
              </button>
            );
          })}
        </div>
      </div>

      {/* Área Principal: Formulário Editável (Esquerda) + Live Preview Protegido (Direita) */}
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* COLUNA ESQUERDA: CAMPOS EDITÁVEIS */}
        <div className="lg:col-span-5 space-y-6 no-print">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-6 space-y-5">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-bold text-lg text-[#263026] flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#6E7F6B] shrink-0" />
                  1. Dados das Partes (Editável)
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Preencha os campos abaixo. Eles serão inseridos automaticamente nas cláusulas.
                </p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                title="Limpar campos"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Limpar
              </button>
            </div>

            {/* Contratante */}
            <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200/70">
              <p className="text-xs font-bold uppercase tracking-wider text-[#263026]">
                {model.party1Label}
              </p>
              <input
                type="text"
                name="contratanteNome"
                value={form.contratanteNome}
                onChange={handleChange}
                placeholder="Nome Completo ou Razão Social"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#6E7F6B] focus:border-[#6E7F6B] outline-none bg-white"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <input
                    type="text"
                    name="contratanteDoc"
                    value={form.contratanteDoc}
                    onChange={handleChange}
                    placeholder="CPF ou CNPJ"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#6E7F6B] focus:border-[#6E7F6B] outline-none bg-white"
                  />
                  {contratanteDocWarning && (
                    <p className="mt-1 text-[11px] font-medium text-amber-700">
                      {contratanteDocWarning}
                    </p>
                  )}
                </div>
                <input
                  type="text"
                  name="contratanteContato"
                  value={form.contratanteContato}
                  onChange={handleChange}
                  placeholder="Telefone / E-mail"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#6E7F6B] focus:border-[#6E7F6B] outline-none bg-white"
                />
              </div>
              <input
                type="text"
                name="contratanteEndereco"
                value={form.contratanteEndereco}
                onChange={handleChange}
                placeholder="Endereço completo (Rua, Nº, Bairro, Cidade - UF)"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#6E7F6B] focus:border-[#6E7F6B] outline-none bg-white"
              />
            </div>

            {/* Contratado */}
            <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200/70">
              <p className="text-xs font-bold uppercase tracking-wider text-[#263026]">
                {model.party2Label}
              </p>
              <input
                type="text"
                name="contratadoNome"
                value={form.contratadoNome}
                onChange={handleChange}
                placeholder="Nome Completo / MEI / Razão Social"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#6E7F6B] focus:border-[#6E7F6B] outline-none bg-white"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <input
                    type="text"
                    name="contratadoDoc"
                    value={form.contratadoDoc}
                    onChange={handleChange}
                    placeholder="CPF ou CNPJ"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#6E7F6B] focus:border-[#6E7F6B] outline-none bg-white"
                  />
                  {contratadoDocWarning && (
                    <p className="mt-1 text-[11px] font-medium text-amber-700">
                      {contratadoDocWarning}
                    </p>
                  )}
                </div>
                <input
                  type="text"
                  name="contratadoContato"
                  value={form.contratadoContato}
                  onChange={handleChange}
                  placeholder="WhatsApp / E-mail"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#6E7F6B] focus:border-[#6E7F6B] outline-none bg-white"
                />
              </div>
              <input
                type="text"
                name="contratadoEndereco"
                value={form.contratadoEndereco}
                onChange={handleChange}
                placeholder="Endereço completo (Rua, Nº, Bairro, Cidade - UF)"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#6E7F6B] focus:border-[#6E7F6B] outline-none bg-white"
              />
            </div>

            {/* 2. Obra e Escopo */}
            <div className="space-y-3 border-t border-slate-100 pt-4">
              <h3 className="font-bold text-base text-[#263026]">
                2. Local da Obra e Escopo Técnico
              </h3>
              <input
                type="text"
                name="enderecoObra"
                value={form.enderecoObra}
                onChange={handleChange}
                placeholder="Endereço completo onde o serviço será executado"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#6E7F6B] focus:border-[#6E7F6B] outline-none bg-white"
              />
              <div>
                <label
                  htmlFor="escopoServicos"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  Descrição dos serviços (um item por linha)
                </label>
                <textarea
                  id="escopoServicos"
                  name="escopoServicos"
                  rows={5}
                  value={form.escopoServicos}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#6E7F6B] focus:border-[#6E7F6B] outline-none bg-white resize-y"
                />
              </div>
              <div>
                <label
                  htmlFor="responsavelMateriais"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  Responsável pelo fornecimento dos materiais
                </label>
                <select
                  id="responsavelMateriais"
                  name="responsavelMateriais"
                  value={form.responsavelMateriais}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#6E7F6B] focus:border-[#6E7F6B] outline-none bg-white"
                >
                  <option value="CONTRATANTE">CONTRATANTE (Cliente fornece os materiais)</option>
                  <option value="CONTRATADO">CONTRATADO (Empreitada global com material)</option>
                </select>
              </div>
            </div>

            {/* 3. Prazos e Pagamento */}
            <div className="space-y-3 border-t border-slate-100 pt-4">
              <h3 className="font-bold text-base text-[#263026]">
                3. Prazos, Valores e Pagamento
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="dataInicio"
                    className="block text-xs font-semibold text-slate-600 mb-1"
                  >
                    Data de início
                  </label>
                  <input
                    id="dataInicio"
                    type="date"
                    name="dataInicio"
                    value={form.dataInicio}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#6E7F6B] focus:border-[#6E7F6B] outline-none bg-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="dataTermino"
                    className="block text-xs font-semibold text-slate-600 mb-1"
                  >
                    Previsão de término
                  </label>
                  <input
                    id="dataTermino"
                    type="date"
                    name="dataTermino"
                    value={form.dataTermino}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#6E7F6B] focus:border-[#6E7F6B] outline-none bg-white"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  name="valorTotal"
                  value={form.valorTotal}
                  onChange={handleChange}
                  placeholder="Valor total (ex.: R$ 12.500,00)"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#6E7F6B] focus:border-[#6E7F6B] outline-none bg-white"
                />
                <input
                  type="text"
                  name="chavePix"
                  value={form.chavePix}
                  onChange={handleChange}
                  placeholder="Chave Pix / Banco (opcional)"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#6E7F6B] focus:border-[#6E7F6B] outline-none bg-white"
                />
              </div>
              <div>
                <label
                  htmlFor="formaPagamento"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  Forma e etapas de pagamento
                </label>
                <textarea
                  id="formaPagamento"
                  name="formaPagamento"
                  rows={3}
                  value={form.formaPagamento}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#6E7F6B] focus:border-[#6E7F6B] outline-none bg-white resize-y"
                />
              </div>
            </div>

            {/* 4. Foro e Cláusulas Adicionais */}
            <div className="space-y-3 border-t border-slate-100 pt-4">
              <h3 className="font-bold text-base text-[#263026]">
                4. Foro e Observações Extras
              </h3>
              <div>
                <label
                  htmlFor="cidadeForo"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  Cidade / UF do Foro competente
                </label>
                <input
                  id="cidadeForo"
                  type="text"
                  name="cidadeForo"
                  value={form.cidadeForo}
                  onChange={handleChange}
                  placeholder="Ex.: Andradina - SP"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#6E7F6B] focus:border-[#6E7F6B] outline-none bg-white"
                />
              </div>
              <div>
                <label
                  htmlFor="clausulasAdicionais"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  Cláusulas ou observações adicionais (opcional)
                </label>
                <textarea
                  id="clausulasAdicionais"
                  name="clausulasAdicionais"
                  rows={3}
                  value={form.clausulasAdicionais}
                  onChange={handleChange}
                  placeholder="Ex.: Horário permitido de obra, acesso a elevador de serviço, marcas acordadas..."
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#6E7F6B] focus:border-[#6E7F6B] outline-none bg-white resize-y"
                />
              </div>
            </div>

            {/* Aviso LGPD */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
              <strong className="text-[#263026]">Privacidade (LGPD):</strong> os dados digitados
              neste formulário permanecem apenas na memória do seu navegador para montar a minuta e
              não são armazenados em nossos servidores.
            </div>

            {/* CTA Principal */}
            <div className="pt-1 space-y-2">
              <button
                type="button"
                onClick={handlePrintPdf}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#6E7F6B] px-5 py-3.5 text-sm font-bold text-[#0B1917] shadow-md transition hover:bg-[#6E7F6B] active:scale-[0.99]"
              >
                {isUnlocked ? (
                  <>
                    <Download className="w-4 h-4" />
                    Baixar / Imprimir PDF Oficial
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    Desbloquear e Baixar PDF — R$ 12,90
                  </>
                )}
              </button>
              <p className="text-center text-[11px] text-slate-500">
                Visualização gratuita em tempo real • Pagamento único apenas para emissão final
              </p>
            </div>
          </div>
        </div>

        {/* COLUNA DIREITA: LIVE PREVIEW PROTEGIDO */}
        <div className="lg:col-span-7 space-y-4">
          {/* Barra superior da prévia */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm no-print">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#263026]">
              <Eye className="w-4 h-4 text-[#6E7F6B]" />
              <span>Pré-visualização ao vivo do contrato</span>
              {!isUnlocked && (
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                  Minuta protegida
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#263026] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#263026]"
            >
              {isUnlocked ? <Download className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
              {isUnlocked ? 'Imprimir PDF' : 'Liberar PDF (R$ 12,90)'}
            </button>
          </div>

          {/* Documento imprimível */}
          <article
            id="printable-contract"
            onCopy={(e) => {
              if (!isUnlocked) e.preventDefault();
            }}
            onContextMenu={(e) => {
              if (!isUnlocked) e.preventDefault();
            }}
            className="relative overflow-hidden rounded-2xl border border-slate-300 bg-white p-6 sm:p-10 shadow-md text-[13px] leading-relaxed text-slate-800"
          >
            {/* Marca d'água quando bloqueado */}
            {!isUnlocked && (
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden no-print"
              >
                <p className="-rotate-[30deg] whitespace-nowrap text-center text-2xl sm:text-4xl font-black uppercase tracking-[0.2em] text-[#263026]/[0.06]">
                  MINUTA • ONECLICKOBRA • PRÉVIA
                </p>
              </div>
            )}

            {/* Cabeçalho oficial do documento */}
            <header className="relative z-20 border-b-2 border-[#263026] pb-4 mb-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-lg font-extrabold tracking-tight text-[#263026]">
                    One<span className="text-[#6E7F6B]">Click</span>Obra
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Quem entende de obra, encontra na OneClickObra.
                  </p>
                </div>
                <div className="text-left sm:text-right text-[11px] text-slate-500">
                  <p className="font-mono font-bold text-[#263026]">{docHash}</p>
                  <p>Gerado em: {currentDateFormatted}</p>
                </div>
              </div>
              <div className="mt-4 text-center">
                <h2 className="text-base sm:text-lg font-extrabold uppercase tracking-tight text-[#263026]">
                  {model.title}
                </h2>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-[#6E7F6B]">
                  {model.subtitle}
                </p>
              </div>
            </header>

            {/* Bloco 1: Cláusulas visíveis na prévia (1 a 4) */}
            <div className="relative z-20 space-y-5 text-justify">
              <section className="contract-clause">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#263026] border-b border-slate-200 pb-1 mb-2">
                  Cláusula 1ª — Da Identificação das Partes
                </h3>
                <p>
                  <strong>{model.party1Label}:</strong>{' '}
                  <strong>{valOrBlank(form.contratanteNome)}</strong>, inscrito(a) no CPF/CNPJ sob o
                  nº <strong>{valOrBlank(form.contratanteDoc, '___.___.___-__')}</strong>,
                  residente/estabelecido(a) em{' '}
                  <strong>{valOrBlank(form.contratanteEndereco)}</strong>, contato:{' '}
                  <strong>{valOrBlank(form.contratanteContato, '(00) 00000-0000')}</strong>.
                </p>
                <p className="mt-2">
                  <strong>{model.party2Label}:</strong>{' '}
                  <strong>{valOrBlank(form.contratadoNome)}</strong>, inscrito(a) no CPF/CNPJ sob o
                  nº <strong>{valOrBlank(form.contratadoDoc, '___.___.___-__')}</strong>,
                  residente/estabelecido(a) em{' '}
                  <strong>{valOrBlank(form.contratadoEndereco)}</strong>, contato:{' '}
                  <strong>{valOrBlank(form.contratadoContato, '(00) 00000-0000')}</strong>.
                </p>
                <p className="mt-2">
                  As partes acima qualificadas têm, entre si, justo e contratado o presente
                  instrumento particular, que se regerá pelas cláusulas abaixo e pela legislação
                  brasileira aplicável (Código Civil — Lei nº 10.406/2002).
                </p>
              </section>

              <section className="contract-clause">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#263026] border-b border-slate-200 pb-1 mb-2">
                  Cláusula 2ª — Do Objeto e Escopo Técnico dos Serviços
                </h3>
                <p>
                  O presente contrato tem por objeto a execução de serviços técnicos de construção
                  civil, reforma e/ou acabamento no imóvel localizado em{' '}
                  <strong>{valOrBlank(form.enderecoObra)}</strong>, compreendendo os seguintes
                  itens:
                </p>
                <ul className="mt-2 space-y-1 pl-4">
                  {escopoLinhas.length > 0 ? (
                    escopoLinhas.map((linha, idx) => <li key={idx}>{linha}</li>)
                  ) : (
                    <li>{valOrBlank('', 'Descreva o escopo dos serviços no formulário.')}</li>
                  )}
                </ul>
                <p className="mt-2">
                  <strong>Parágrafo único:</strong> quaisquer serviços extras, alterações de layout
                  ou acréscimos não previstos expressamente nesta cláusula deverão ser objeto de
                  termo aditivo escrito, contendo novo valor e prazo adicional antes de sua
                  execução.
                </p>
              </section>

              <section className="contract-clause">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#263026] border-b border-slate-200 pb-1 mb-2">
                  Cláusula 3ª — Do Fornecimento de Materiais e Ferramentas
                </h3>
                {form.responsavelMateriais === 'CONTRATANTE' ? (
                  <p>
                    Os materiais básicos e de acabamento serão adquiridos e fornecidos diretamente
                    pelo(a) <strong>CONTRATANTE</strong>, cabendo ao(à){' '}
                    <strong>CONTRATADO(A)</strong> informar a lista estimada com antecedência mínima
                    de 5 (cinco) dias úteis e zelar pelo uso econômico dos insumos, evitando
                    desperdícios injustificados. As ferramentas manuais e elétricas de uso pessoal
                    correm por conta do(a) CONTRATADO(A).
                  </p>
                ) : (
                  <p>
                    A execução dar-se-á em regime de empreitada global com fornecimento de materiais
                    pelo(a) <strong>CONTRATADO(A)</strong>, conforme especificações, marcas e
                    padrão de acabamento previamente aprovados por escrito entre as partes. As
                    ferramentas, insumos e logística de descarga correm por conta do(a)
                    CONTRATADO(A).
                  </p>
                )}
              </section>

              <section className="contract-clause">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#263026] border-b border-slate-200 pb-1 mb-2">
                  Cláusula 4ª — Do Prazo de Execução
                </h3>
                <p>
                  Os serviços terão início em <strong>{formatDateBr(form.dataInicio)}</strong> e
                  previsão de conclusão em <strong>{formatDateBr(form.dataTermino)}</strong>. O
                  prazo poderá ser prorrogado automaticamente, pelo período correspondente, em caso
                  de chuvas intensas que impeçam a execução segura, atraso na entrega de materiais
                  sob responsabilidade do(a) CONTRATANTE, casos fortuitos ou força maior (art. 393 do
                  Código Civil).
                </p>
              </section>
            </div>

            {/* Bloco 2: Cláusulas 5 a 10 e assinaturas (protegidas na prévia gratuita) */}
            <div className="relative mt-5">
              <div
                className={`space-y-5 text-justify transition ${
                  !isUnlocked ? 'contract-locked-blur blur-[3.5px] select-none pointer-events-none' : ''
                }`}
              >
                <section className="contract-clause">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#263026] border-b border-slate-200 pb-1 mb-2">
                    Cláusula 5ª — Do Preço, Medições e Condições de Pagamento
                  </h3>
                  <p>
                    Pela execução integral do objeto deste contrato, o(a) CONTRATANTE pagará ao(à)
                    CONTRATADO(A) o valor total ajustado de{' '}
                    <strong>{valOrBlank(form.valorTotal, 'R$ _______________')}</strong>, conforme
                    a seguinte forma de pagamento:{' '}
                    <strong>{valOrBlank(form.formaPagamento)}</strong>
                  </p>
                  <p className="mt-2">
                    Os pagamentos serão efetuados preferencialmente via transferência bancária ou
                    Pix para a chave{' '}
                    <strong>{valOrBlank(form.chavePix, '(informar chave Pix / conta)')}</strong>,
                    servindo o comprovante bancário como recibo de quitação da respectiva parcela.
                  </p>
                </section>

                <section className="contract-clause">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#263026] border-b border-slate-200 pb-1 mb-2">
                    Cláusula 6ª — Das Obrigações, Segurança e Regras Específicas da Modalidade
                  </h3>
                  {selectedType === 'PF_PROF' && (
                    <p>
                      A execução observará as disposições do Código Civil (arts. 593 a 626) e do
                      Código de Defesa do Consumidor (Lei nº 8.078/1990) no que couber. O(A)
                      CONTRATADO(A) compromete-se a executar o trabalho segundo as boas práticas
                      técnicas da ABNT, manter o local organizado ao final de cada expediente, usar
                      EPIs adequados e zelar pela integridade de móveis, áreas comuns e imóveis
                      vizinhos.
                    </p>
                  )}
                  {selectedType === 'PJ_PROF' && (
                    <p>
                      As partes reconhecem a natureza estritamente comercial (B2B) desta
                      contratação, inexistindo vínculo empregatício, subordinação jurídica ou
                      exclusividade entre as empresas e seus prepostos. O(A) CONTRATADO(A) deverá
                      emitir a respectiva Nota Fiscal de Serviços para liberação dos pagamentos e
                      garantir o cumprimento integral das Normas Regulamentadoras aplicáveis à
                      atividade (especialmente NR-18, NR-10 e NR-35), fornecendo EPIs e treinamento
                      à sua equipe. É vedado ao contratado aliciar funcionários ou representantes
                      da contratante, direta ou indiretamente, durante a vigência e por 12 meses
                      após a conclusão, salvo autorização escrita.
                    </p>
                  )}
                  {selectedType === 'PROF_PROF' && (
                    <p>
                      A presente parceria técnica não configura sociedade nem vínculo trabalhista.
                      Os pagamentos serão proporcionais às medições concluídas e entregues por m²,
                      conforme planilha aprovada pelas partes. Permanecerá retido 5% (cinco por cento)
                      do valor líquido de cada medição como garantia técnica até o aceite final.
                      <strong> Cláusula de Não-Aliciamento e Confidencialidade:</strong> o(a)
                      PROFISSIONAL SUBCONTRATADO(A) compromete-se a não negociar, aliciar, abordar
                      comercialmente ou executar serviços diretamente para o cliente final titular
                      da obra pelo prazo de 12 (doze) meses após o encerramento deste contrato, salvo
                      autorização expressa e por escrito do(a) PROFISSIONAL TITULAR, sob pena de
                      multa compensatória equivalente a 20% (vinte por cento) do valor global deste
                      instrumento.
                    </p>
                  )}
                </section>

                <section className="contract-clause">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#263026] border-b border-slate-200 pb-1 mb-2">
                    Cláusula 7ª — Da Vistoria de Entrega e Garantia Técnica
                  </h3>
                  <p>
                    Ao término dos serviços, as partes realizarão vistoria conjunta para conferência
                    dos itens do escopo. Constatada conformidade, será liberada a parcela final. O(A)
                    CONTRATADO(A) oferece garantia legal de 90 (noventa) dias contra vícios de
                    execução e acabamento, sem prejuízo da responsabilidade legal de 5 (cinco) anos
                    prevista no art. 618 do Código Civil nos casos de solidez e segurança da obra.
                    Excluem-se da garantia danos causados por mau uso, falta de manutenção,
                    intervenção de terceiros ou defeito comprovado de material fornecido pelo
                    CONTRATANTE.
                  </p>
                </section>

                <section className="contract-clause">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#263026] border-b border-slate-200 pb-1 mb-2">
                    Cláusula 8ª — Da Rescisão e Multa Contratual
                  </h3>
                  <p>
                    Qualquer das partes poderá rescindir este contrato mediante notificação escrita
                    com antecedência mínima de 5 (cinco) dias úteis em caso de descumprimento das
                    cláusulas pactuadas. Na rescisão sem justa causa, a parte que lhe der causa
                    pagará multa compensatória de 10% (dez por cento) sobre o saldo remanescente não
                    executado, assegurada sempre a medição e quitação proporcional dos serviços
                    efetivamente concluídos até a data da paralisação.
                  </p>
                </section>

                {form.clausulasAdicionais.trim() && (
                  <section className="contract-clause">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#263026] border-b border-slate-200 pb-1 mb-2">
                      Cláusula 9ª — Das Disposições e Acordos Adicionais
                    </h3>
                    <p className="whitespace-pre-line">{form.clausulasAdicionais.trim()}</p>
                  </section>
                )}

                <section className="contract-clause">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#263026] border-b border-slate-200 pb-1 mb-2">
                    Cláusula {form.clausulasAdicionais.trim() ? '10ª' : '9ª'} — Da Proteção de Dados (LGPD) e do Foro
                  </h3>
                  <p>
                    As partes declaram que os dados pessoais constantes neste instrumento serão
                    utilizados exclusivamente para execução, comprovação e cumprimento de obrigações
                    legais vinculadas a este contrato, em conformidade com a Lei Geral de Proteção
                    de Dados (Lei nº 13.709/2018).
                  </p>
                  <p className="mt-2">
                    Para dirimir quaisquer controvérsias oriundas deste instrumento, as partes
                    elegem o foro da Comarca de{' '}
                    <strong>{valOrBlank(form.cidadeForo, 'Andradina - SP')}</strong>, com renúncia
                    expressa a qualquer outro, por mais privilegiado que seja.
                  </p>
                </section>

                {/* Assinaturas */}
                <section className="contract-clause pt-6">
                  <p className="text-center text-xs mb-8">
                    E, por estarem justas e contratadas, as partes assinam o presente instrumento em
                    2 (duas) vias de igual teor e forma, na presença de 2 (duas) testemunhas.
                  </p>
                  <p className="text-center text-xs font-semibold mb-10">
                    {valOrBlank(form.cidadeForo, 'Andradina - SP')}, ____ de ________________ de 2026.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-center text-[11px]">
                    <div>
                      <div className="border-t border-slate-800 pt-2">
                        <p className="font-bold text-[#263026] uppercase">
                          {valOrBlank(form.contratanteNome, 'CONTRATANTE')}
                        </p>
                        <p className="text-slate-500">
                          CPF/CNPJ: {valOrBlank(form.contratanteDoc, '___.___.___-__')}
                        </p>
                      </div>
                    </div>
                    <div>
                      <div className="border-t border-slate-800 pt-2">
                        <p className="font-bold text-[#263026] uppercase">
                          {valOrBlank(form.contratadoNome, 'CONTRATADO(A)')}
                        </p>
                        <p className="text-slate-500">
                          CPF/CNPJ: {valOrBlank(form.contratadoDoc, '___.___.___-__')}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-center text-[11px] mt-10">
                    <div>
                      <div className="border-t border-slate-500 pt-2">
                        <p className="font-semibold text-slate-700">Testemunha 1</p>
                        <p className="text-slate-500">Nome / CPF:</p>
                      </div>
                    </div>
                    <div>
                      <div className="border-t border-slate-500 pt-2">
                        <p className="font-semibold text-slate-700">Testemunha 2</p>
                        <p className="text-slate-500">Nome / CPF:</p>
                      </div>
                    </div>
                  </div>
                </section>
              </div>

              {/* Card de desbloqueio sobreposto às cláusulas protegidas */}
              {!isUnlocked && (
                <div className="absolute inset-0 z-30 flex items-center justify-center p-4 no-print">
                  <div className="w-full max-w-md rounded-2xl border-2 border-[#6E7F6B] bg-white/95 p-6 text-center shadow-2xl backdrop-blur-sm">
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#6E7F6B]/15 text-[#6E7F6B]">
                      <Lock className="w-6 h-6" />
                    </span>
                    <h3 className="mt-3 text-lg font-extrabold text-[#263026]">
                      Desbloqueie o Contrato Completo
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
                      Libere as cláusulas 5ª a 10ª (Pagamento, Segurança/NRs, Não-Aliciamento,
                      Garantia, Rescisão, LGPD e Assinaturas) e baixe o PDF sem marca d&apos;água.
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowCheckoutModal(true)}
                      className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#6E7F6B] px-5 py-3 text-sm font-bold text-[#0B1917] shadow-md transition hover:bg-[#6E7F6B]"
                    >
                      <Sparkles className="w-4 h-4" />
                      Liberar PDF Oficial — R$ 12,90
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Rodapé informativo */}
            <footer className="relative z-20 mt-8 border-t border-slate-200 pt-3 text-[10px] text-slate-500 flex flex-wrap items-center justify-between gap-2">
              <span>Documento modelo orientativo — OneClickObra ({docHash})</span>
              <span>Para obras de alto valor ou complexidade, recomenda-se revisão por advogado.</span>
            </footer>
          </article>
        </div>
      </div>

      {/* Modal de Checkout (R$ 12,90) */}
      {showCheckoutModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contract-checkout-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#263026]/70 p-4 backdrop-blur-sm no-print"
          onClick={() => setShowCheckoutModal(false)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowCheckoutModal(false)}
              aria-label="Fechar"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#6E7F6B]/15 px-3 py-1 text-xs font-bold text-[#6E7F6B]">
              <CreditCard className="w-3.5 h-3.5" />
              Emissão Oficial OneClickObra
            </div>

            <h2
              id="contract-checkout-title"
              className="mt-3 text-xl font-extrabold text-[#263026]"
            >
              Emitir Contrato Blindado em PDF
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {model.badge} • Documento pronto para assinatura e impressão em A4.
            </p>

            <ul className="mt-4 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs sm:text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Todas as cláusulas preenchidas com os dados da sua obra</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>PDF limpo sem marca d&apos;água e com blocos de assinatura</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Pagamento único de <strong>R$ 12,90</strong> (sem assinatura mensal)</span>
              </li>
            </ul>

            {isCheckoutPlaceholder && (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                <span>
                  <strong>Aviso de configuração:</strong> substitua{' '}
                  a variável
                  <code className="font-mono font-bold">
                    {selectedType === 'PF_PROF'
                      ? ' VITE_KIWIFY_CONTRATO_PF_URL '
                      : selectedType === 'PJ_PROF'
                        ? ' VITE_KIWIFY_CONTRATO_B2B_URL '
                        : ' VITE_KIWIFY_CONTRATO_SUB_URL '}
                  </code>
                  pelo seu Payment Link real de R$ 12,90 da Kiwify antes de divulgar ao público.
                </span>
              </div>
            )}

            <div className="mt-5 flex flex-col gap-2.5">
              <a
                href={contractCheckoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#6E7F6B] px-5 py-3 text-sm font-bold text-[#0B1917] shadow-md transition hover:bg-[#6E7F6B]"
              >
                <CreditCard className="w-4 h-4" />
                Ir para Pagamento Seguro — R$ 12,90
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => setShowCheckoutModal(false)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Continuar editando a minuta
              </button>
            </div>

            <p className="mt-3 text-center text-[11px] text-slate-500">
              A liberação definitiva do PDF deve ocorrer após confirmação do pagamento pelo
              provedor (webhook/validação no servidor).
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
