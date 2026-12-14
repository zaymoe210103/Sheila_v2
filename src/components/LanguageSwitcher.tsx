import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

interface LanguageSwitcherProps {
  compact?: boolean;
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ compact = false, className = '' }) => {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      className={`inline-flex items-center rounded-lg border border-[#E9E6E8] bg-[#F8F7F6] p-0.5 shrink-0 ${className}`}
      role="group"
      aria-label={t('nav.language')}
    >
      <button
        type="button"
        onClick={() => setLocale('en')}
        aria-pressed={locale === 'en'}
        aria-label={t('a11y.switchToEn')}
        className={`min-h-[34px] px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          locale === 'en'
            ? 'bg-[#1D1D1F] text-white shadow-xs'
            : 'text-[#3F3B40] hover:text-[#1D1D1F]'
        }`}
      >
        EN
      </button>
      <span className="text-[#C7C1C5] text-xs px-0.5 select-none" aria-hidden="true">
        |
      </span>
      <button
        type="button"
        onClick={() => setLocale('my')}
        aria-pressed={locale === 'my'}
        aria-label={t('a11y.switchToMy')}
        className={`min-h-[34px] px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          locale === 'my'
            ? 'bg-[#1D1D1F] text-white shadow-xs'
            : 'text-[#3F3B40] hover:text-[#1D1D1F]'
        } ${compact ? 'text-[11px]' : ''}`}
      >
        မြန်မာ
      </button>
    </div>
  );
};
