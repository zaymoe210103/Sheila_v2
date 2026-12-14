import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { useAppState } from '../state/AppStateContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const { navigate, pushToast } = useAppState();

  const handleSocialPlaceholder = (platform: string) => {
    pushToast({
      type: 'info',
      message: t('toast.placeholderSocial', { platform }),
    });
  };

  return (
    <footer className="bg-[#F8F7F6] border-t border-[#E9E6E8] text-[#3F3B40]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="font-editorial text-3xl font-semibold text-[#1D1D1F] cursor-pointer"
            >
              {t('brand.name')}
            </button>
            <p className="mt-1 text-xs font-medium tracking-wide text-[#A600A5]">
              {t('brand.slogan')}
            </p>
            <p className="mt-3 text-sm text-[#6C676B] leading-relaxed max-w-sm">
              {t('brand.tagline')}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#1D1D1F] mb-3.5">
              {t('footer.quickLinks')}
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <button type="button" onClick={() => navigate('/')} className="hover:text-[#1D1D1F] cursor-pointer">
                  {t('nav.home')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/shop')} className="hover:text-[#1D1D1F] cursor-pointer">
                  {t('nav.products')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/shop?brand=sheila-atelier')}
                  className="hover:text-[#1D1D1F] cursor-pointer"
                >
                  {t('nav.brands')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/shop?sale=true')}
                  className="hover:text-[#A600A5] cursor-pointer"
                >
                  {t('nav.sale')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/contact')} className="hover:text-[#1D1D1F] cursor-pointer">
                  {t('nav.contact')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/faq')} className="hover:text-[#1D1D1F] cursor-pointer">
                  {t('nav.faq')}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#1D1D1F] mb-3.5">
              {t('footer.contactTitle')}
            </h2>
            <dl className="space-y-2.5 text-xs text-[#6C676B] leading-relaxed">
              <div>
                <dt className="font-medium text-[#3F3B40]">{t('contact.info.addressLabel')}</dt>
                <dd>{t('contact.info.addressValue')}</dd>
              </div>
              <div>
                <dt className="font-medium text-[#3F3B40]">{t('contact.info.phoneLabel')}</dt>
                <dd>{t('contact.info.phoneValue')}</dd>
              </div>
              <div>
                <dt className="font-medium text-[#3F3B40]">{t('contact.info.emailLabel')}</dt>
                <dd>{t('contact.info.emailValue')}</dd>
              </div>
            </dl>
          </div>

          {/* Social Placeholders */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#1D1D1F] mb-3.5">
              {t('footer.followTitle')}
            </h2>
            <div className="flex flex-col items-start gap-2 text-sm">
              {['Facebook', 'TikTok', 'Telegram'].map((platform) => (
                <button
                  key={platform}
                  type="button"
                  onClick={() => handleSocialPlaceholder(platform)}
                  className="text-left text-sm text-[#3F3B40] hover:text-[#1D1D1F] hover:underline cursor-pointer"
                >
                  {platform}
                </button>
              ))}
            </div>
            <p className="mt-2.5 text-[11px] text-[#6C676B] leading-relaxed">
              {t('footer.placeholderTag')}
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#E9E6E8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#6C676B]">
          <p>{t('footer.copyright')}</p>
          <p>{t('footer.prototypeNote')}</p>
        </div>
      </div>
    </footer>
  );
};
