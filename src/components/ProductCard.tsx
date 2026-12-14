import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, ShoppingBag } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useAppState } from '../state/AppStateContext';
import type { Product } from '../types';
import { StudioFashionArtwork } from './StudioFashionArtwork';

interface ProductCardProps {
  product: Product;
  onRemoveWishlist?: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onRemoveWishlist }) => {
  const { t, lt, formatPrice } = useLanguage();
  const { navigate, openQuickAdd, addToCart, isWishlisted, toggleWishlist } = useAppState();

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [imageIdx, setImageIdx] = useState(0);

  const activeColor = product.colors[selectedColorIdx] || product.colors[0];
  const angles = activeColor.viewAngles;
  const currentAngle = angles[imageIdx] || 'front';
  const wishlisted = isWishlisted(product.id);

  const isOneSize = product.sizes.length === 1 && product.sizes[0] === 'One Size';
  const totalColorStock = Object.values(activeColor.stockBySize).reduce((s, n) => s + n, 0);
  const discountPct =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  const handleSelectColor = (e: React.MouseEvent, idx: number) => {
    e.stopPropagation();
    setSelectedColorIdx(idx);
    setImageIdx(0); // Reset gallery index on color change
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImageIdx((prev) => (prev === 0 ? angles.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImageIdx((prev) => (prev + 1) % angles.length);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (totalColorStock <= 0) return;
    if (isOneSize) {
      addToCart(product.id, activeColor.id, 'One Size', 1);
    } else {
      openQuickAdd(product.id, activeColor.id);
    }
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onRemoveWishlist) {
      onRemoveWishlist(product.id);
    } else {
      toggleWishlist(product.id);
    }
  };

  const goToDetail = () => {
    navigate(`/products/${product.slug}?color=${activeColor.id}`);
  };

  return (
    <article className="group flex flex-col bg-white transition-transform duration-200 hover:-translate-y-0.5">
      {/* 3:4 Image Frame */}
      <div
        onClick={goToDetail}
        className="relative aspect-[3/4] w-full overflow-hidden rounded-md bg-[#F8F7F6] cursor-pointer border border-[#E9E6E8]/80"
      >
        <StudioFashionArtwork
          garmentStyle={product.garmentStyle}
          colorHex={activeColor.hex}
          secondaryHex={activeColor.secondaryHex}
          angle={currentAngle}
          productName={`${product.name} — ${lt(activeColor.name)}`}
        />

        {/* Single restrained text tag (max 1 to prevent badge spam) */}
        {(product.isOnSale && discountPct) || product.isNew ? (
          <span
            className={`absolute top-2.5 left-2.5 px-2 py-0.5 text-[11px] font-medium rounded bg-white/95 border border-[#E9E6E8] ${
              product.isOnSale ? 'text-[#A600A5]' : 'text-[#047A3C]'
            }`}
          >
            {product.isOnSale && discountPct
              ? t('product.offPercent', { percent: discountPct })
              : t('product.newBadge')}
          </span>
        ) : null}

        {/* Wishlist button — always visible on touch, subtle on desktop */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={wishlisted ? t('product.removeFromWishlist') : t('product.addToWishlist')}
          aria-pressed={wishlisted}
          className="absolute top-2 right-2 min-w-[38px] min-h-[38px] w-9 h-9 rounded-full bg-white/90 border border-[#E9E6E8] flex items-center justify-center text-[#1D1D1F] hover:border-[#1D1D1F] transition-colors cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 ${wishlisted ? 'fill-[#FF00FE] text-[#FF00FE]' : 'text-[#3F3B40]'}`}
            aria-hidden="true"
          />
        </button>

        {/* Image carousel arrows */}
        {angles.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrevImage}
              aria-label={t('product.prevImage')}
              className="absolute left-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 border border-[#E9E6E8] flex items-center justify-center text-[#1D1D1F] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNextImage}
              aria-label={t('product.nextImage')}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 border border-[#E9E6E8] flex items-center justify-center text-[#1D1D1F] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </>
        )}

        {/* Image dots + Quick Add touch-friendly action bar */}
        <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 bg-white/85 px-2 py-1 rounded-full border border-[#E9E6E8]">
            {angles.map((_, idx) => (
              <span
                key={idx}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  idx === imageIdx ? 'bg-[#1D1D1F]' : 'bg-[#C9C4C8]'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={totalColorStock <= 0}
            aria-label={`${t('product.quickAdd')} ${product.name}`}
            className="min-h-[36px] px-2.5 py-1 rounded-lg bg-white/95 border border-[#E9E6E8] text-xs font-medium text-[#1D1D1F] hover:bg-[#1D1D1F] hover:text-white hover:border-[#1D1D1F] disabled:opacity-50 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden xs:inline sm:inline whitespace-nowrap">{t('product.quickAdd')}</span>
          </button>
        </div>
      </div>

      {/* Product info below image */}
      <div className="pt-3 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium tracking-wider uppercase text-[#6C676B] truncate">
            {product.brandName}
          </span>
          <span className="text-[11px] text-[#6C676B] shrink-0">
            {t('product.colorsCount', { count: product.colors.length })}
          </span>
        </div>

        <button
          type="button"
          onClick={goToDetail}
          className="mt-1 text-left text-[15px] font-semibold text-[#1D1D1F] hover:text-[#A600A5] transition-colors line-clamp-1 cursor-pointer"
        >
          {product.name}
        </button>

        <p className="mt-1 text-xs text-[#6C676B] line-clamp-2 leading-relaxed flex-1">
          {lt(product.shortDescription)}
        </p>

        {/* Price line */}
        <div className="mt-2.5 flex items-baseline gap-2 tabular-nums flex-wrap">
          <span className={`text-sm font-semibold ${product.isOnSale ? 'text-[#A600A5]' : 'text-[#1D1D1F]'}`}>
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-[#6C676B] line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Color Swatches */}
        <div className="mt-2.5 flex items-center gap-2" role="group" aria-label={t('product.color')}>
          {product.colors.map((color, idx) => {
            const active = idx === selectedColorIdx;
            return (
              <button
                key={color.id}
                type="button"
                onClick={(e) => handleSelectColor(e, idx)}
                title={lt(color.name)}
                aria-label={`${lt(color.name)}`}
                aria-pressed={active}
                className={`w-5 h-5 rounded-full border transition-all cursor-pointer ${
                  active ? 'ring-2 ring-[#FF00FE] ring-offset-1 border-[#1D1D1F]' : 'border-[#D1CCD0] hover:border-[#6C676B]'
                }`}
                style={{ backgroundColor: color.hex }}
              />
            );
          })}
        </div>
      </div>
    </article>
  );
};
