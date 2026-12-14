import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { en, type TranslationKey } from '../locales/en';
import { my } from '../locales/my';
import type { Locale, LocalizedText } from '../types';

const LOCALE_STORAGE_KEY = 'sheila.locale';

function readInitialLocale(): Locale {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (stored === 'en' || stored === 'my') {
        return stored;
      }
    }
  } catch {
    // Graceful fallback when storage is blocked
  }
  // Always default to 'en' on first visit regardless of browser/OS language
  return 'en';
}

// Dev-time parity verification
if (import.meta.env.DEV) {
  const enKeys = Object.keys(en) as TranslationKey[];
  const myKeys = Object.keys(my) as TranslationKey[];
  const missingInMy = enKeys.filter((k) => !(k in my));
  const extraInMy = myKeys.filter((k) => !(k in en));
  if (missingInMy.length > 0 || extraInMy.length > 0) {
    console.warn('[i18n] Translation dictionary mismatch:', { missingInMy, extraInMy });
  }
}

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  lt: (text: LocalizedText) => string;
  formatPrice: (amount: number) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>(() => readInitialLocale());

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
      }
    } catch {
      // Ignore storage failures
    }
  }, []);

  const t = useCallback(
    (key: TranslationKey, params?: Record<string, string | number>): string => {
      const dict = locale === 'my' ? my : en;
      let template: string = dict[key] ?? en[key] ?? key;
      if (params) {
        Object.entries(params).forEach(([paramKey, value]) => {
          template = template.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), String(value));
        });
      }
      return template;
    },
    [locale]
  );

  const lt = useCallback(
    (text: LocalizedText): string => {
      return locale === 'my' ? text.my || text.en : text.en;
    },
    [locale]
  );

  const formatPrice = useCallback((amount: number): string => {
    const formatted = new Intl.NumberFormat('en-US').format(amount);
    return `${formatted} MMK`;
  }, []);

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t, lt, formatPrice }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
