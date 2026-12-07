export const COOKIE_CONSENT_KEY = 'OneClickObra:cookie-consent';
export type CookieConsentStatus = 'accepted' | 'declined' | null;

export function getCookieConsent(): CookieConsentStatus {
  try {
    const value = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (value === 'accepted' || value === 'declined') return value;
  } catch {
    // Ignore storage access errors
  }
  return null;
}
