import { useState } from 'react';
import { Cookie } from 'lucide-react';
import { useNav } from '@/lib/nav';
import {
  COOKIE_CONSENT_KEY,
  getCookieConsent,
  clearAnalyticsCookies,
  unloadAnalyticsScripts,
  type CookieConsentStatus,
} from '@/lib/cookieConsent';

export default function CookieConsentBanner() {
  const { navigate } = useNav();
  const [consent, setConsent] = useState<CookieConsentStatus>(() => getCookieConsent());

  if (consent !== null) return null;

  const handleChoice = (choice: 'accepted' | 'declined') => {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_KEY, choice);
      if (choice === 'declined') {
        // LGPD: remover dados de medição de audiência já carregados
        clearAnalyticsCookies();
        unloadAnalyticsScripts();
      }
      window.dispatchEvent(new CustomEvent('OneClickObra:cookie-consent-changed', { detail: choice }));
    } catch {
      // Ignore storage access errors
    }
    setConsent(choice);
  };

  return (
    <aside
      aria-label="Aviso de cookies e privacidade"
      className="fixed bottom-4 left-0 right-0 z-[95] mx-auto w-[calc(100%-2rem)] max-w-[1100px] rounded-2xl border border-stone-200 bg-[#FFFDF9]/95 p-4 text-slate-900 shadow-2xl backdrop-blur-md sm:bottom-5 sm:p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-[#10B981]">
            <Cookie size={18} />
          </span>
          <p className="text-xs leading-relaxed text-slate-700 sm:text-sm">
            Usamos cookies essenciais e, com sua permissão, medição de audiência para melhorar a
            OneClickObra. Veja a{' '}
            <button
              type="button"
              onClick={() => navigate({ name: 'privacy' })}
              className="font-semibold text-[#10B981] underline underline-offset-2 hover:text-[#9E472A]"
            >
              Política de Privacidade
            </button>
            .
          </p>
        </div>

        <div className="flex shrink-0 items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => handleChoice('declined')}
            className="rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-stone-100"
          >
            Recusar
          </button>
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="rounded-full bg-[#10B981] px-4 py-2 text-xs font-semibold text-[#0B1917] transition hover:bg-[#059669]"
          >
            Aceitar
          </button>
        </div>
      </div>
    </aside>
  );
}
