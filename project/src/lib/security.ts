const RATE_LIMIT_PREFIX = 'OneClickObra:rl:';
const memoryRateLimits = new Map<string, number>();

/**
 * Permite apenas URLs de imagem seguras (https://, http:// ou data:image/).
 * Bloqueia protocolos perigosos como javascript:, vbscript:, file: ou entradas malformadas.
 */
export function isSafeImageUrl(url: string | null | undefined): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;

  // Bloqueia caracteres de controle que podem mascarar protocolos em navegadores
  for (let i = 0; i < trimmed.length; i += 1) {
    const code = trimmed.charCodeAt(i);
    if (code <= 0x1f || code === 0x7f) return false;
  }

  if (/^data:image\//i.test(trimmed)) {
    return /^data:image\/[a-z0-9.+-]+(?:;charset=[a-z0-9-]+)?(?:;base64)?,/i.test(trimmed);
  }

  if (!/^https?:\/\//i.test(trimmed)) {
    return false;
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Validação oficial de CNPJ com cálculo dos 2 dígitos verificadores.
 */
export function isValidCnpj(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  if (digits.length !== 14) return false;
  if (/^(\d)\1{13}$/.test(digits)) return false;

  const calcDigit = (base: string, weights: number[]) => {
    const sum = weights.reduce((acc, weight, index) => acc + Number(base[index]) * weight, 0);
    const remainder = sum % 11;
    return remainder < 2 ? 0 : 11 - remainder;
  };

  const firstWeights = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const secondWeights = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

  const firstDigit = calcDigit(digits.slice(0, 12), firstWeights);
  if (firstDigit !== Number(digits[12])) return false;

  const secondDigit = calcDigit(digits.slice(0, 13), secondWeights);
  return secondDigit === Number(digits[13]);
}

/**
 * Validação oficial de CPF com cálculo dos 2 dígitos verificadores.
 */
export function isValidCpf(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  if (digits.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(digits)) return false;

  const calcDigit = (sliceLen: number) => {
    let sum = 0;
    for (let i = 0; i < sliceLen; i += 1) {
      sum += Number(digits[i]) * (sliceLen + 1 - i);
    }
    const remainder = (sum * 10) % 11;
    return remainder === 10 ? 0 : remainder;
  };

  const firstDigit = calcDigit(9);
  if (firstDigit !== Number(digits[9])) return false;

  const secondDigit = calcDigit(10);
  return secondDigit === Number(digits[10]);
}

/**
 * Retorna quantos segundos restam de espera caso o limite ainda esteja ativo, ou 0 se liberado.
 */
export function getRemainingCooldownSeconds(key: string, cooldownMs = 30_000): number {
  const now = Date.now();
  let lastSubmit = memoryRateLimits.get(key) ?? 0;

  try {
    const stored = window.localStorage.getItem(`${RATE_LIMIT_PREFIX}${key}`);
    const parsed = stored ? Number(stored) : 0;
    if (Number.isFinite(parsed) && parsed > lastSubmit) {
      lastSubmit = parsed;
    }
  } catch {
    // Fallback automático para memória quando o localStorage estiver indisponível
  }

  const elapsed = now - lastSubmit;
  if (lastSubmit > 0 && elapsed < cooldownMs) {
    return Math.ceil((cooldownMs - elapsed) / 1000);
  }
  return 0;
}

/**
 * Registra o timestamp do último envio para controle de intervalo mínimo no navegador.
 */
export function markFormSubmitted(key: string): void {
  const now = Date.now();
  memoryRateLimits.set(key, now);
  try {
    window.localStorage.setItem(`${RATE_LIMIT_PREFIX}${key}`, String(now));
  } catch {
    // Ignora erros de quota/acesso ao localStorage
  }
}
