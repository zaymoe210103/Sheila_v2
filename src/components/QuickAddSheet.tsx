import React, { useEffect, useState } from 'react';
import { X, ShoppingBag } from 'lucide-react';
import { getProductById } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import { useAppState } from '../state/AppStateContext';
import { StudioFashionArtwork } from './StudioFashionArtwork';

export const QuickAddSheet: React.FC = () => {
  const { quickAddProductId, quickAddColorId, closeQuickAdd, addToCart, navigate } = useAppState();
  const { t, lt, formatPrice } = useLanguage();

  const product = quickAddProductId ? getProductById(quickAddProductId) : undefined;
  const [selectedColorId, setSelectedColorId] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [sizeError, setSizeError] = useState(false);

  useEffect(() => {
    if (!product) return;
    const initialColor =
      product.colors.find((c) => c.id === quickAddColorId)?.id || product.colors[0].id;
    setSelectedColorId(initialColor);
    setSelectedSize(product.sizes.length === 1 ? product.sizes[0] : '');
    setSizeError(false);
  }, [product, quickAddColorId]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuickAdd();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, closeQuickAdd]);

  if (!product) return null;

  const activeColor = product.colors.find((c) => c.id === selectedColorId) || product.colors[0];
  const isOneSize = product.sizes.length === 1 && product.sizes[0] === 'One Size';
  const availableStock = selectedSize ? activeColor.stockBySize[selectedSize] ?? 0 : 0;

  const handleAdd = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    if (availableStock <= 0) return;
    const ok = addToCart(product.id, activeColor.id, selectedSize, 1);
    if (ok) {
      closeQuickAdd();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-add-title"
      onClick={closeQuickAdd}
    >
      <div
        className="w-full sm:max-w-md bg-white rounded-t-2xl sm:rounded-xl border border-[#E9E6E8] p-5 sm:p-6 shadow-xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E9E6E8]">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-16 h-20 rounded-md overflow-hidden border border-[#E9E6E8] shrink-0">
              <StudioFashionArtwork
                garmentStyle={product.garmentStyle}
                colorHex={activeColor.hex}
                secondaryHex={activeColor.secondaryHex}
                angle="front"
                productName={product.name}
              />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-[#6C676B]">{product.brandName}</p>
              <h2 id="quick-add-title" className="text-base font-semibold text-[#1D1D1F] truncate">
                {product.name}
              </h2>
              <div className="mt-1 flex items-center gap-2 tabular-nums">
                <span className="text-sm font-semibold text-[#1D1D1F]">{formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <span className="text-xs text-[#6C676B] line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={closeQuickAdd}
            aria-label={t('common.close')}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#6C676B] hover:text-[#1D1D1F] hover:bg-[#F8F7F6] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Color selection */}
        <div className="mt-4">
          <p className="text-xs font-medium text-[#3F3B40] mb-2">
            {t('product.color')}: <span className="text-[#1D1D1F]">{lt(activeColor.name)}</span>
          </p>
          <div className="flex flex-wrap gap-2.5">
            {product.colors.map((color) => {
              const selected = color.id === activeColor.id;
              return (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => {
                    setSelectedColorId(color.id);
                    if (!isOneSize && selectedSize && (color.stockBySize[selectedSize] ?? 0) <= 0) {
                      setSelectedSize('');
                    }
                  }}
                  aria-label={lt(color.name)}
                  aria-pressed={selected}
                  className={`w-8 h-8 rounded-full border transition-all cursor-pointer flex items-center justify-center ${
                    selected ? 'ring-2 ring-[#FF00FE] ring-offset-2 border-[#1D1D1F]' : 'border-[#D1CCD0]'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              );
            })}
          </div>
        </div>

        {/* Size selection */}
        <div className="mt-5">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-medium text-[#3F3B40]">{t('product.size')}</p>
            {selectedSize && (
              <p className="text-xs text-[#047A3C]">
                {availableStock > 0
                  ? t('product.inStock', { count: availableStock })
                  : t('product.outOfStock')}
              </p>
            )}
          </div>
          {isOneSize ? (
            <div className="inline-flex items-center px-3 py-2 rounded-lg border border-[#1D1D1F] text-sm font-medium text-[#1D1D1F]">
              {t('product.oneSize')}
            </div>
          ) : (
            <div className="grid grid-cols-5 gap-2">
              {product.sizes.map((size) => {
                const stock = activeColor.stockBySize[size] ?? 0;
                const disabled = stock <= 0;
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    disabled={disabled}
                    onClick={() => {
                      setSelectedSize(size);
                      setSizeError(false);
                    }}
                    className={`min-h-[44px] rounded-lg border text-sm font-medium transition-colors ${
                      disabled
                        ? 'border-[#E9E6E8] bg-[#F8F7F6] text-[#B4AFB3] line-through cursor-not-allowed'
                        : active
                          ? 'border-[#1D1D1F] bg-[#1D1D1F] text-white cursor-pointer'
                          : 'border-[#E9E6E8] bg-white text-[#1D1D1F] hover:border-[#1D1D1F] cursor-pointer'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          )}
          {sizeError && (
            <p className="mt-2 text-xs text-red-600" role="alert">
              {t('product.selectSize')}
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={handleAdd}
            disabled={!!selectedSize && availableStock <= 0}
            className="w-full min-h-[46px] px-4 py-2.5 rounded-lg bg-[#1D1D1F] text-white text-sm font-medium hover:bg-[#333338] disabled:bg-[#D4D0D3] disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>{t('product.addToCart')}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              const slug = product.slug;
              closeQuickAdd();
              navigate(`/products/${slug}`);
            }}
            className="w-full min-h-[42px] px-4 py-2 rounded-lg border border-[#E9E6E8] text-xs font-medium text-[#3F3B40] hover:border-[#1D1D1F] hover:text-[#1D1D1F] transition-colors cursor-pointer"
          >
            {t('product.viewDetails')}
          </button>
        </div>
      </div>
    </div>
  );
};
