import { useEffect } from 'react';
import { getCookieConsent, clearAnalyticsCookies, unloadAnalyticsScripts, type CookieConsentStatus } from '@/lib/cookieConsent';
import { useNav } from '@/lib/nav';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    plausible?: (eventName: string, options?: { u?: string }) => void;
  }
}

const GA_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID ?? '').trim();
const PLAUSIBLE_DOMAIN = (import.meta.env.VITE_PLAUSIBLE_DOMAIN ?? '').trim();

function loadAnalyticsScripts() {
  if (typeof document === 'undefined') return;

  if (GA_ID && !document.getElementById('oco-ga4-script')) {
    const script = document.createElement('script');
    script.id = 'oco-ga4-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true, send_page_view: false });
  }

  if (PLAUSIBLE_DOMAIN && !document.getElementById('oco-plausible-script')) {
    const script = document.createElement('script');
    script.id = 'oco-plausible-script';
    script.defer = true;
    script.setAttribute('data-domain', PLAUSIBLE_DOMAIN);
    script.src = 'https://plausible.io/js/script.js';
    document.head.appendChild(script);
  }
}

export default function AnalyticsManager() {
  const { page } = useNav();

  useEffect(() => {
    if (getCookieConsent() === 'accepted') {
      loadAnalyticsScripts();
    } else {
      // Se consentimento não aceito, remover scripts/cookies já carregados
      clearAnalyticsCookies();
      unloadAnalyticsScripts();
    }

    const onConsentChange = (event: Event) => {
      const detail = (event as CustomEvent<CookieConsentStatus>).detail;
      if (detail === 'accepted') {
        loadAnalyticsScripts();
      } else if (detail === 'declined') {
        clearAnalyticsCookies();
        unloadAnalyticsScripts();
      }
    };

    window.addEventListener('OneClickObra:cookie-consent-changed', onConsentChange);
    return () => {
      window.removeEventListener('OneClickObra:cookie-consent-changed', onConsentChange);
    };
  }, []);

  useEffect(() => {
    if (getCookieConsent() !== 'accepted') return;
    loadAnalyticsScripts();

    const currentPath = window.location.pathname || '/';
    if (GA_ID && typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_path: currentPath,
        page_title: document.title,
      });
    }
    if (PLAUSIBLE_DOMAIN && typeof window.plausible === 'function') {
      window.plausible('pageview', { u: window.location.href });
    }
  }, [page.name]);

  return null;
}
