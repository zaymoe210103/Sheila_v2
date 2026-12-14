import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useAppState } from '../state/AppStateContext';
import { StudioFashionArtwork } from '../components/StudioFashionArtwork';

export const OrderConfirmationPage: React.FC = () => {
  const { t, lt, formatPrice } = useLanguage();
  const { lastDemoOrder, navigate } = useAppState();

  if (!lastDemoOrder) {
    return (
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="font-editorial text-3xl font-medium text-[#1D1D1F]">
          {t('confirmation.noOrderTitle')}
        </h1>
        <p className="mt-2 text-sm text-[#6C676B]">{t('confirmation.noOrderDesc')}</p>
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="mt-6 min-h-[44px] px-6 rounded-lg bg-[#1D1D1F] text-white text-xs font-medium cursor-pointer"
        >
          {t('common.continueShopping')}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="p-6 sm:p-8 rounded-xl bg-white border border-[#E9E6E8]">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-7 h-7 text-[#047A3C] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold text-[#A600A5]">{t('demo.badge')}</p>
            <h1 className="mt-1 font-editorial text-3xl font-medium text-[#1D1D1F]">
              {t('confirmation.title')}
            </h1>
            <p className="mt-2 p-3 rounded-lg bg-[#F8F7F6] border border-[#E9E6E8] text-xs sm:text-sm text-[#1D1D1F] leading-relaxed">
              {t('demo.orderNotice')}
            </p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-lg bg-[#F8F7F6]">
            <dt className="text-[#6C676B]">{t('confirmation.reference')}</dt>
            <dd className="mt-1 font-semibold text-[#1D1D1F] tabular-nums">{lastDemoOrder.referenceNumber}</dd>
          </div>
          <div className="p-4 rounded-lg bg-[#F8F7F6]">
            <dt className="text-[#6C676B]">{t('confirmation.placedAt')}</dt>
            <dd className="mt-1 font-semibold text-[#1D1D1F]">{lastDemoOrder.createdAt}</dd>
          </div>
        </dl>

        <div className="mt-6 p-4 rounded-lg border border-[#E9E6E8]">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6C676B]">
            {t('confirmation.shipTo')}
          </h2>
          <p className="mt-2 text-sm font-semibold text-[#1D1D1F]">{lastDemoOrder.address.recipientName}</p>
          <p className="mt-1 text-xs text-[#3F3B40]">{lastDemoOrder.address.detailedAddress}</p>
          <p className="mt-1 text-xs text-[#6C676B] tabular-nums">
            {lastDemoOrder.address.phonePrimary}
            {lastDemoOrder.address.phoneSecondary ? ` · ${lastDemoOrder.address.phoneSecondary}` : ''}
          </p>
        </div>

        <div className="mt-6">
          <h2 className="text-sm font-semibold text-[#1D1D1F] mb-3">{t('confirmation.itemsTitle')}</h2>
          <ul className="divide-y divide-[#E9E6E8] border-y border-[#E9E6E8]">
            {lastDemoOrder.items.map((item, idx) => (
              <li key={idx} className="py-3 flex items-center gap-3">
                <div className="w-12 h-16 rounded overflow-hidden border border-[#E9E6E8] shrink-0">
                  <StudioFashionArtwork
                    garmentStyle={item.garmentStyle}
                    colorHex={item.colorHex}
                    productName={item.name}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-[#1D1D1F] truncate">{item.name}</p>
                  <p className="text-xs text-[#6C676B]">
                    {lt(item.colorName)} · {item.size === 'One Size' ? t('product.oneSize') : item.size} × {item.quantity}
                  </p>
                </div>
                <span className="text-sm font-semibold text-[#1D1D1F] tabular-nums">
                  {formatPrice(item.unitPrice * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex justify-between items-center text-base font-bold text-[#1D1D1F] tabular-nums">
            <span>{t('cart.estimatedTotal')}</span>
            <span>{formatPrice(lastDemoOrder.estimatedTotal)}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="min-h-[44px] px-5 rounded-lg bg-[#1D1D1F] text-white text-xs font-medium cursor-pointer"
          >
            {t('common.backToHome')}
          </button>
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="min-h-[44px] px-5 rounded-lg border border-[#E9E6E8] text-xs font-medium text-[#1D1D1F] hover:border-[#1D1D1F] cursor-pointer"
          >
            {t('common.continueShopping')}
          </button>
        </div>
      </div>
    </div>
  );
};
