import React, { useEffect, useState } from 'react';
import { getProductById } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import { useAppState } from '../state/AppStateContext';
import { AddressManager } from '../components/AddressManager';
import { StudioFashionArtwork } from '../components/StudioFashionArtwork';

export const CheckoutPage: React.FC = () => {
  const { t, lt, formatPrice } = useLanguage();
  const {
    user,
    cart,
    cartSubtotal,
    addresses,
    defaultAddress,
    navigate,
    setPendingAction,
    placeDemoOrder,
  } = useAppState();

  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(defaultAddress?.id || null);

  // Auth Guard
  useEffect(() => {
    if (!user) {
      setPendingAction({ type: 'checkout' });
      navigate('/login', { replace: true });
    }
  }, [user, navigate, setPendingAction]);

  // Keep selectedAddressId valid when addresses change
  useEffect(() => {
    if (addresses.length === 0) {
      setSelectedAddressId(null);
      return;
    }
    if (!selectedAddressId || !addresses.some((a) => a.id === selectedAddressId)) {
      setSelectedAddressId(defaultAddress?.id || addresses[0].id);
    }
  }, [addresses, defaultAddress, selectedAddressId]);

  if (!user) return null;

  const canPlaceOrder = cart.length > 0 && !!selectedAddressId;

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="pb-6 border-b border-[#E9E6E8]">
        <p className="text-xs font-medium text-[#A600A5]">{t('demo.badge')}</p>
        <h1 className="mt-1 font-editorial text-3xl sm:text-4xl font-medium text-[#1D1D1F]">
          {t('checkout.title')}
        </h1>
      </div>

      {cart.length === 0 ? (
        <div className="my-10 p-8 rounded-xl bg-[#F8F7F6] border border-[#E9E6E8] text-center">
          <p className="text-sm text-[#3F3B40]">{t('checkout.invalidCart')}</p>
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="mt-4 min-h-[44px] px-6 rounded-lg bg-[#1D1D1F] text-white text-xs font-medium cursor-pointer"
          >
            {t('common.continueShopping')}
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Address + Delivery/Payment */}
          <div className="lg:col-span-8 space-y-8">
            <section className="p-6 rounded-xl border border-[#E9E6E8] bg-white">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6C676B] mb-4">
                {t('checkout.shippingSection')}
              </p>
              <AddressManager
                selectable
                selectedId={selectedAddressId}
                onSelect={(id) => setSelectedAddressId(id)}
              />
              {addresses.length === 0 && (
                <p className="mt-3 text-xs text-red-600">{t('checkout.noAddressWarning')}</p>
              )}
            </section>

            <section className="p-6 rounded-xl border border-[#E9E6E8] bg-white space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6C676B]">
                {t('checkout.deliverySection')}
              </h2>
              <p className="text-sm text-[#3F3B40] leading-relaxed">{t('checkout.deliveryNote')}</p>
              <div className="p-3.5 rounded-lg bg-[#F8F7F6] border border-[#E9E6E8] text-xs text-[#3F3B40]">
                {t('demo.paymentPlaceholder')}
              </div>
            </section>
          </div>

          {/* Right: Order Recap */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 p-6 rounded-xl bg-[#F8F7F6] border border-[#E9E6E8]">
            <h2 className="text-base font-semibold text-[#1D1D1F] pb-3 border-b border-[#E9E6E8]">
              {t('checkout.orderRecap')}
            </h2>

            <ul className="mt-4 divide-y divide-[#E9E6E8] max-h-72 overflow-y-auto">
              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                const color = product.colors.find((c) => c.id === item.colorId) || product.colors[0];
                return (
                  <li
                    key={`${item.productId}-${item.colorId}-${item.size}`}
                    className="py-3 flex items-center gap-3"
                  >
                    <div className="w-12 h-16 rounded overflow-hidden border border-[#E9E6E8] shrink-0">
                      <StudioFashionArtwork
                        garmentStyle={product.garmentStyle}
                        colorHex={color.hex}
                        productName={product.name}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-[#1D1D1F] truncate">{product.name}</p>
                      <p className="text-[11px] text-[#6C676B]">
                        {lt(color.name)} · {item.size === 'One Size' ? t('product.oneSize') : item.size} × {item.quantity}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#1D1D1F] tabular-nums shrink-0">
                      {formatPrice(product.price * item.quantity)}
                    </span>
                  </li>
                );
              })}
            </ul>

            <dl className="mt-4 pt-4 border-t border-[#E9E6E8] space-y-2.5 text-sm">
              <div className="flex justify-between tabular-nums">
                <dt className="text-[#6C676B]">{t('cart.subtotal')}</dt>
                <dd className="font-semibold text-[#1D1D1F]">{formatPrice(cartSubtotal)}</dd>
              </div>
              <div className="flex justify-between gap-2 text-xs">
                <dt className="text-[#6C676B]">{t('cart.shipping')}</dt>
                <dd className="text-right text-[#3F3B40]">{t('demo.shippingNotice')}</dd>
              </div>
              <div className="pt-2.5 border-t border-[#E9E6E8] flex justify-between tabular-nums">
                <dt className="font-semibold text-[#1D1D1F]">{t('cart.estimatedTotal')}</dt>
                <dd className="text-base font-bold text-[#1D1D1F]">{formatPrice(cartSubtotal)}</dd>
              </div>
            </dl>

            <p className="mt-3 text-[11px] text-[#6C676B] leading-relaxed">{t('demo.orderNotice')}</p>

            <button
              type="button"
              disabled={!canPlaceOrder}
              onClick={() => selectedAddressId && placeDemoOrder(selectedAddressId)}
              className="mt-5 w-full min-h-[46px] px-4 rounded-lg bg-[#1D1D1F] text-white text-sm font-medium hover:bg-[#333338] disabled:bg-[#D4D0D3] disabled:cursor-not-allowed cursor-pointer"
            >
              {t('checkout.placeOrder')}
            </button>
          </aside>
        </div>
      )}
    </div>
  );
};
