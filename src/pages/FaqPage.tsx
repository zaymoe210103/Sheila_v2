import React, { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { FAQ_ITEMS, type FaqItem } from '../data/testimonialsAndFaq';
import { useLanguage } from '../i18n/LanguageContext';

const FAQ_CATEGORIES: FaqItem['category'][] = [
  'orders',
  'payment',
  'shipping',
  'returns',
  'sizing',
  'account',
];

export const FaqPage: React.FC = () => {
  const { t, lt } = useLanguage();
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAQ_ITEMS;
    return FAQ_ITEMS.filter(
      (item) =>
        item.question.en.toLowerCase().includes(q) ||
        item.question.my.toLowerCase().includes(q) ||
        item.answer.en.toLowerCase().includes(q) ||
        item.answer.my.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="pb-6 border-b border-[#E9E6E8]">
        <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1D1D1F]">
          {t('faq.title')}
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#6C676B]">{t('faq.subtitle')}</p>
        <p className="mt-2 text-xs text-[#A600A5]">{t('demo.policyNotice')}</p>

        <div className="mt-5 relative max-w-md">
          <Search className="w-4 h-4 text-[#6C676B] absolute left-3 top-3 pointer-events-none" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('faq.searchPlaceholder')}
            aria-label={t('faq.searchPlaceholder')}
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-[#E9E6E8] bg-[#F8F7F6] text-xs sm:text-sm focus:bg-white focus:border-[#1D1D1F]"
          />
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="mt-8 p-8 rounded-xl bg-[#F8F7F6] border border-[#E9E6E8] text-center text-sm text-[#6C676B]">
          {t('faq.noResults', { query: query.trim() })}
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          {FAQ_CATEGORIES.map((cat) => {
            const group = filteredItems.filter((item) => item.category === cat);
            if (group.length === 0) return null;

            return (
              <section key={cat}>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6C676B] mb-3">
                  {t(`faq.cat.${cat}` as const)}
                </h2>
                <div className="border-t border-[#E9E6E8] divide-y divide-[#E9E6E8]">
                  {group.map((item) => {
                    const isOpen = openId === item.id;
                    return (
                      <div key={item.id}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenId((prev) => (prev === item.id ? '' : item.id))}
                          className="w-full py-4 flex items-center justify-between gap-4 text-left text-sm sm:text-base font-medium text-[#1D1D1F] cursor-pointer"
                        >
                          <span>{lt(item.question)}</span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#6C676B] shrink-0 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        {isOpen && (
                          <div className="pb-5 text-xs sm:text-sm text-[#3F3B40] leading-relaxed">
                            {lt(item.answer)}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};
