export const COOKIE_CONSENT_KEY = 'OneClickObra:cookie-consent';
export type CookieConsentStatus = 'accepted' | 'declined' | null;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    plausible?: (eventName: string, options?: { u?: string }) => void;
  }
}

export function getCookieConsent(): CookieConsentStatus {
  try {
    const value = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (value === 'accepted' || value === 'declined') return value;
  } catch {
    // Ignore storage access errors
  }
  return null;
}

const ANALYTICS_COOKIE_PREFIXES = ['_ga', '_gid', '_gat', '__gads', '__gpi', 'plausible'];

/**
 * Remove cookies de medição de audiência (Google Analytics, Plausible) do navegador.
 * Cookies essenciais do Supabase/localStorage permanecem intactos.
 */
export function clearAnalyticsCookies(): void {
  if (typeof document === 'undefined' || !document.cookie) return;

  const cookies = document.cookie.split(';');
  for (const cookie of cookies) {
    const name = cookie.split('=')[0].trim();
    if (ANALYTICS_COOKIE_PREFIXES.some((prefix) => name.startsWith(prefix))) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${window.location.hostname}`;
    }
  }
}

/**
 * Remove os scripts de analytics (GA4/Plausible) que foram injetados no documento.
 */
export function unloadAnalyticsScripts(): void {
  if (typeof document === 'undefined') return;
  document.getElementById('oco-ga4-script')?.remove();
  document.getElementById('oco-plausible-script')?.remove();
  window.dataLayer = undefined;
  window.gtag = undefined;
  window.plausible = undefined;
}

