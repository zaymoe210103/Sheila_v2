import React from 'react';
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { getProductById } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import { useAppState } from '../state/AppStateContext';
import { StudioFashionArtwork } from '../components/StudioFashionArtwork';

export const CartPage: React.FC = () => {
  const { t, lt, formatPrice } = useLanguage();
  const {
    cart,
    cartCount,
    cartSubtotal,
    updateCartQty,
    removeFromCart,
    navigate,
    user,
    setPendingAction,
  } = useAppState();

  const handleProceedToCheckout = () => {
    if (cart.length === 0) return;
    if (user) {
      navigate('/checkout');
    } else {
      setPendingAction({ type: 'checkout' });
      navigate('/login');
    }
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="pb-6 border-b border-[#E9E6E8] flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="font-editorial text-3xl sm:text-4xl font-medium text-[#1D1D1F]">
          {t('cart.title')}
        </h1>
        <span className="text-xs text-[#6C676B] tabular-nums">
          {t('cart.itemCount', { count: cartCount })}
        </span>
      </div>

      {cart.length === 0 ? (
        <div className="my-12 py-16 px-6 rounded-xl bg-[#F8F7F6] border border-[#E9E6E8] text-center">
          <ShoppingBag className="w-8 h-8 text-[#6C676B] mx-auto" aria-hidden="true" />
          <h2 className="mt-4 font-editorial text-2xl font-medium text-[#1D1D1F]">
            {t('cart.emptyTitle')}
          </h2>
          <p className="mt-2 text-sm text-[#6C676B] max-w-md mx-auto">
            {t('cart.emptyDesc')}
          </p>
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="mt-6 min-h-[46px] px-6 rounded-lg bg-[#1D1D1F] text-white text-xs font-medium hover:bg-[#333338] cursor-pointer"
          >
            {t('common.continueShopping')}
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Cart Items */}
          <div className="lg:col-span-8 divide-y divide-[#E9E6E8] border-y border-[#E9E6E8]">
            {cart.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              const color = product.colors.find((c) => c.id === item.colorId) || product.colors[0];
              const maxStock = color.stockBySize[item.size] ?? 10;
              const lineTotal = product.price * item.quantity;

              return (
                <div
                  key={`${item.productId}-${item.colorId}-${item.size}`}
                  className="py-5 flex gap-4 sm:gap-6 items-start"
                >
                  <button
                    type="button"
                    onClick={() => navigate(`/products/${product.slug}?color=${color.id}`)}
                    className="w-20 sm:w-24 aspect-[3/4] rounded-md overflow-hidden border border-[#E9E6E8] shrink-0 cursor-pointer"
                  >
                    <StudioFashionArtwork
                      garmentStyle={product.garmentStyle}
                      colorHex={color.hex}
                      secondaryHex={color.secondaryHex}
                      productName={product.name}
                    />
                  </button>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[11px] uppercase tracking-wider text-[#6C676B]">
                          {product.brandName}
                        </p>
                        <button
                          type="button"
                          onClick={() => navigate(`/products/${product.slug}?color=${color.id}`)}
                          className="text-left text-base font-semibold text-[#1D1D1F] hover:text-[#A600A5] cursor-pointer"
                        >
                          {product.name}
                        </button>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6C676B]">
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              className="w-3 h-3 rounded-full border border-[#D1CCD0] inline-block"
                              style={{ backgroundColor: color.hex }}
                            />
                            {lt(color.name)}
                          </span>
                          <span>
                            {t('product.size')}: {item.size === 'One Size' ? t('product.oneSize') : item.size}
                          </span>
                        </div>
                      </div>

                      <div className="text-left sm:text-right tabular-nums">
                        <p className="text-sm font-semibold text-[#1D1D1F]">{formatPrice(lineTotal)}</p>
                        <p className="text-[11px] text-[#6C676B]">
                          {t('cart.unitPrice')}: {formatPrice(product.price)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center border border-[#E9E6E8] rounded-lg h-9">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQty(item.productId, item.colorId, item.size, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                          aria-label={t('product.decreaseQty')}
                          className="w-9 h-full flex items-center justify-center text-[#1D1D1F] disabled:opacity-40 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQty(item.productId, item.colorId, item.size, item.quantity + 1)
                          }
                          disabled={item.quantity >= maxStock}
                          aria-label={t('product.increaseQty')}
                          className="w-9 h-full flex items-center justify-center text-[#1D1D1F] disabled:opacity-40 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.colorId, item.size)}
                        className="inline-flex items-center gap-1.5 text-xs text-[#6C676B] hover:text-red-600 py-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t('cart.remove')}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sticky Summary */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 p-6 rounded-xl bg-[#F8F7F6] border border-[#E9E6E8]">
            <h2 className="text-base font-semibold text-[#1D1D1F] pb-4 border-b border-[#E9E6E8]">
              {t('cart.summaryTitle')}
            </h2>

            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-2 tabular-nums">
                <dt className="text-[#6C676B]">{t('cart.subtotal')}</dt>
                <dd className="font-semibold text-[#1D1D1F]">{formatPrice(cartSubtotal)}</dd>
              </div>
              <div className="flex items-start justify-between gap-2 text-xs">
                <dt className="text-[#6C676B]">{t('cart.shipping')}</dt>
                <dd className="text-right text-[#3F3B40]">{t('demo.shippingNotice')}</dd>
              </div>
              <div className="pt-3 border-t border-[#E9E6E8] flex items-center justify-between gap-2 tabular-nums">
                <dt className="font-semibold text-[#1D1D1F]">{t('cart.estimatedTotal')}</dt>
                <dd className="text-base font-bold text-[#1D1D1F]">{formatPrice(cartSubtotal)}</dd>
              </div>
            </dl>

            <p className="mt-3 text-[11px] text-[#6C676B] leading-relaxed">
              {t('cart.estimateDisclaimer')}
            </p>

            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={handleProceedToCheckout}
                className="w-full min-h-[46px] px-4 rounded-lg bg-[#1D1D1F] text-white text-sm font-medium hover:bg-[#333338] transition-colors cursor-pointer"
              >
                {t('cart.checkout')}
              </button>
              <button
                type="button"
                onClick={() => navigate('/shop')}
                className="w-full min-h-[42px] px-4 rounded-lg border border-[#E9E6E8] bg-white text-xs font-medium text-[#1D1D1F] hover:border-[#1D1D1F] cursor-pointer"
              >
                {t('common.continueShopping')}
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
