import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Maximize2,
  Minus,
  Plus,
  Ruler,
  ShoppingBag,
  X,
} from 'lucide-react';
import { getProductBySlug, PRODUCTS } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import { useAppState } from '../state/AppStateContext';
import { ProductCard } from '../components/ProductCard';
import { StudioFashionArtwork } from '../components/StudioFashionArtwork';

interface ProductDetailPageProps {
  slug: string;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug }) => {
  const { t, lt, formatPrice } = useLanguage();
  const { searchParams, navigate, addToCart, isWishlisted, toggleWishlist } = useAppState();

  const product = useMemo(() => getProductBySlug(slug), [slug]);

  const initialColor = searchParams.get('color');
  const [selectedColorId, setSelectedColorId] = useState<string>('');
  const [imageIdx, setImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string>('description');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  // Initialize / reset when product changes
  useEffect(() => {
    if (!product) return;
    const matchedColor = product.colors.find((c) => c.id === initialColor) || product.colors[0];
    setSelectedColorId(matchedColor.id);
    setImageIdx(0);
    setSelectedSize(product.sizes.length === 1 ? product.sizes[0] : '');
    setQuantity(1);
    setSizeError(false);
  }, [product, initialColor]);

  if (!product) {
    return (
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="font-editorial text-3xl font-medium text-[#1D1D1F]">{t('product.notFoundTitle')}</h1>
        <p className="mt-2 text-sm text-[#6C676B]">{t('product.notFoundDesc')}</p>
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="mt-6 min-h-[44px] px-6 py-2.5 rounded-lg bg-[#1D1D1F] text-white text-xs font-medium cursor-pointer"
        >
          {t('common.continueShopping')}
        </button>
      </div>
    );
  }

  const activeColor = product.colors.find((c) => c.id === selectedColorId) || product.colors[0];
  const angles = activeColor.viewAngles;
  const currentAngle = angles[imageIdx] || 'front';
  const isOneSize = product.sizes.length === 1 && product.sizes[0] === 'One Size';
  const currentStock = selectedSize ? activeColor.stockBySize[selectedSize] ?? 0 : null;
  const wishlisted = isWishlisted(product.id);

  const discountPct =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  const handleSelectColor = (colorId: string) => {
    setSelectedColorId(colorId);
    setImageIdx(0); // Reset gallery index on color selection
    const nextColor = product.colors.find((c) => c.id === colorId);
    if (nextColor && selectedSize && (nextColor.stockBySize[selectedSize] ?? 0) <= 0) {
      setSelectedSize('');
    }
    setQuantity(1);
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    if ((currentStock ?? 0) <= 0) return;
    addToCart(product.id, activeColor.id, selectedSize, quantity);
  };

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.brandId === product.brandId)
  ).slice(0, 4);

  const accordionSections = [
    { id: 'description', title: t('accordion.description'), body: lt(product.longDescription) },
    { id: 'materials', title: t('accordion.materials'), body: lt(product.materials) },
    { id: 'care', title: t('accordion.care'), body: lt(product.careInstructions) },
    { id: 'delivery', title: t('accordion.delivery'), body: lt(product.deliveryInformation) },
    { id: 'returns', title: t('accordion.returns'), body: lt(product.returnInformation) },
  ];

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 pb-24 lg:pb-16">
      {/* Breadcrumb */}
      <nav aria-label={t('a11y.breadcrumb')} className="text-xs text-[#6C676B] flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => navigate('/')} className="hover:text-[#1D1D1F] cursor-pointer">
          {t('nav.home')}
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => navigate(`/shop?category=${product.category}`)}
          className="hover:text-[#1D1D1F] cursor-pointer"
        >
          {t(`category.${product.category}` as const)}
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#1D1D1F] font-medium">{product.name}</span>
      </nav>

      {/* Split Layout: ~55% Gallery / ~45% Purchase Module */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          {/* Thumbnails */}
          <div className="flex sm:flex-col gap-3 overflow-x-auto sm:w-20 shrink-0">
            {angles.map((angle, idx) => (
              <button
                key={angle}
                type="button"
                onClick={() => setImageIdx(idx)}
                aria-label={t('product.imageOf', { current: idx + 1, total: angles.length })}
                aria-current={idx === imageIdx ? 'true' : undefined}
                className={`w-16 sm:w-20 aspect-[3/4] rounded-md overflow-hidden border transition-all shrink-0 cursor-pointer ${
                  idx === imageIdx ? 'border-[#1D1D1F] ring-1 ring-[#1D1D1F]' : 'border-[#E9E6E8] opacity-75 hover:opacity-100'
                }`}
              >
                <StudioFashionArtwork
                  garmentStyle={product.garmentStyle}
                  colorHex={activeColor.hex}
                  secondaryHex={activeColor.secondaryHex}
                  angle={angle}
                  productName={`${product.name} view ${idx + 1}`}
                />
              </button>
            ))}
          </div>

          {/* Primary 3:4 Image */}
          <div className="relative flex-1 aspect-[3/4] rounded-lg overflow-hidden border border-[#E9E6E8] bg-[#F8F7F6]">
            <StudioFashionArtwork
              garmentStyle={product.garmentStyle}
              colorHex={activeColor.hex}
              secondaryHex={activeColor.secondaryHex}
              angle={currentAngle}
              productName={`${product.name} — ${lt(activeColor.name)}`}
            />

            <button
              type="button"
              onClick={() => setImageIdx((prev) => (prev === 0 ? angles.length - 1 : prev - 1))}
              aria-label={t('product.prevImage')}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 border border-[#E9E6E8] flex items-center justify-center text-[#1D1D1F] hover:bg-white cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setImageIdx((prev) => (prev + 1) % angles.length)}
              aria-label={t('product.nextImage')}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 border border-[#E9E6E8] flex items-center justify-center text-[#1D1D1F] hover:bg-white cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-white/90 border border-[#E9E6E8] text-xs text-[#3F3B40] tabular-nums">
              {t('product.imageOf', { current: imageIdx + 1, total: angles.length })}
            </div>

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={t('product.lightboxZoom')}
              className="absolute bottom-3 right-3 w-10 h-10 rounded-lg bg-white/90 border border-[#E9E6E8] flex items-center justify-center text-[#1D1D1F] hover:bg-white cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Right Purchase Info */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => navigate(`/shop?brand=${product.brandId}`)}
              className="text-xs font-medium uppercase tracking-wider text-[#6C676B] hover:text-[#1D1D1F] cursor-pointer"
            >
              {product.brandName}
            </button>
            <span className="text-xs text-[#6C676B]">{product.sku}</span>
          </div>

          <h1 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium text-[#1D1D1F]">
            {product.name}
          </h1>

          {/* Price */}
          <div className="mt-3 flex items-baseline gap-3 tabular-nums">
            <span className={`text-xl font-semibold ${product.isOnSale ? 'text-[#A600A5]' : 'text-[#1D1D1F]'}`}>
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-[#6C676B] line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            {discountPct && (
              <span className="text-xs font-semibold text-[#A600A5]">
                {t('product.offPercent', { percent: discountPct })}
              </span>
            )}
          </div>

          <p className="mt-4 text-sm text-[#3F3B40] leading-relaxed">
            {lt(product.shortDescription)}
          </p>

          {/* Color Swatches */}
          <div className="mt-6 pt-5 border-t border-[#E9E6E8]">
            <p className="text-xs font-medium text-[#3F3B40] mb-2.5">
              {t('product.color')}: <span className="text-[#1D1D1F] font-semibold">{lt(activeColor.name)}</span>
            </p>
            <div className="flex flex-wrap gap-3">
              {product.colors.map((color) => {
                const active = color.id === activeColor.id;
                return (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => handleSelectColor(color.id)}
                    aria-label={lt(color.name)}
                    aria-pressed={active}
                    className={`w-9 h-9 rounded-full border transition-all cursor-pointer ${
                      active ? 'ring-2 ring-[#FF00FE] ring-offset-2 border-[#1D1D1F]' : 'border-[#D1CCD0]'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-medium text-[#3F3B40]">{t('product.size')}</span>
              {!isOneSize && (
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="text-xs font-medium text-[#1D1D1F] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t('product.sizeGuide')}</span>
                </button>
              )}
            </div>

            {isOneSize ? (
              <div className="inline-flex items-center px-3.5 py-2 rounded-lg border border-[#1D1D1F] text-sm font-medium text-[#1D1D1F]">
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
                        setQuantity((q) => Math.min(q, stock));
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

            {/* Stock status */}
            {currentStock !== null && (
              <p
                className={`mt-2.5 text-xs font-medium ${
                  currentStock === 0
                    ? 'text-red-600'
                    : currentStock <= 3
                      ? 'text-[#A600A5]'
                      : 'text-[#047A3C]'
                }`}
              >
                {currentStock === 0
                  ? t('product.outOfStock')
                  : currentStock <= 3
                    ? t('product.lowStock', { count: currentStock })
                    : t('product.inStock', { count: currentStock })}
              </p>
            )}
          </div>

          {/* Quantity & Actions */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <div className="inline-flex items-center border border-[#E9E6E8] rounded-lg h-12 shrink-0 self-start">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label={t('product.decreaseQty')}
                className="w-11 h-full flex items-center justify-center text-[#1D1D1F] hover:bg-[#F8F7F6] cursor-pointer"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="w-10 text-center text-sm font-semibold tabular-nums" aria-live="polite">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => {
                  const max = currentStock ?? 10;
                  setQuantity((q) => Math.min(max, q + 1));
                }}
                aria-label={t('product.increaseQty')}
                className="w-11 h-full flex items-center justify-center text-[#1D1D1F] hover:bg-[#F8F7F6] cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={currentStock === 0}
              className="flex-1 min-h-[48px] px-6 rounded-lg bg-[#1D1D1F] text-white text-sm font-medium hover:bg-[#333338] disabled:bg-[#D4D0D3] disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>{t('product.addToCart')}</span>
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={wishlisted ? t('product.removeFromWishlist') : t('product.addToWishlist')}
              aria-pressed={wishlisted}
              className="min-w-[48px] min-h-[48px] px-3 rounded-lg border border-[#E9E6E8] hover:border-[#1D1D1F] flex items-center justify-center cursor-pointer"
            >
              <Heart
                className={`w-5 h-5 ${wishlisted ? 'fill-[#FF00FE] text-[#FF00FE]' : 'text-[#1D1D1F]'}`}
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Accordions */}
          <div className="mt-8 border-t border-[#E9E6E8] divide-y divide-[#E9E6E8]">
            {accordionSections.map((sec) => {
              const isOpen = openAccordion === sec.id;
              return (
                <div key={sec.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenAccordion((prev) => (prev === sec.id ? '' : sec.id))}
                    className="w-full py-4 flex items-center justify-between text-left text-sm font-medium text-[#1D1D1F] cursor-pointer"
                  >
                    <span>{sec.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#6C676B] transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-4 text-xs sm:text-sm text-[#3F3B40] leading-relaxed">
                      {sec.body}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Size Guide Accordion Row */}
            <div>
              <button
                type="button"
                aria-expanded={openAccordion === 'sizeGuide'}
                onClick={() => setOpenAccordion((prev) => (prev === 'sizeGuide' ? '' : 'sizeGuide'))}
                className="w-full py-4 flex items-center justify-between text-left text-sm font-medium text-[#1D1D1F] cursor-pointer"
              >
                <span>{t('accordion.sizeGuide')}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#6C676B] transition-transform ${openAccordion === 'sizeGuide' ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {openAccordion === 'sizeGuide' && (
                <div className="pb-4 text-xs sm:text-sm text-[#3F3B40] leading-relaxed">
                  <p>{lt(product.sizeGuideNote)}</p>
                  <p className="mt-2 text-xs text-[#6C676B]">{t('sizeGuide.intro')}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* You May Also Like */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[#E9E6E8]">
          <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#1D1D1F] mb-6">
            {t('product.relatedTitle')}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-xl w-full aspect-[3/4] bg-white rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <StudioFashionArtwork
              garmentStyle={product.garmentStyle}
              colorHex={activeColor.hex}
              secondaryHex={activeColor.secondaryHex}
              angle={currentAngle}
              productName={product.name}
            />
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label={t('product.closeLightbox')}
              className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white border border-[#E9E6E8] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSizeGuideOpen(false)}
        >
          <div
            className="max-w-md w-full bg-white rounded-xl border border-[#E9E6E8] p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E6E8]">
              <h2 className="text-base font-semibold text-[#1D1D1F]">{t('product.sizeGuide')}</h2>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                aria-label={t('common.close')}
                className="p-1.5 rounded-lg hover:bg-[#F8F7F6] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-3 text-xs text-[#3F3B40]">{lt(product.sizeGuideNote)}</p>
            <p className="mt-1 text-[11px] text-[#6C676B]">{t('sizeGuide.intro')}</p>
            <table className="mt-4 w-full text-xs text-left border-collapse tabular-nums">
              <thead>
                <tr className="border-b border-[#E9E6E8] text-[#6C676B]">
                  <th className="py-2">{t('sizeGuide.size')}</th>
                  <th className="py-2">{t('sizeGuide.bust')}</th>
                  <th className="py-2">{t('sizeGuide.waist')}</th>
                  <th className="py-2">{t('sizeGuide.hip')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9E6E8]">
                {[
                  ['XS', '80–84', '62–66', '88–92'],
                  ['S', '84–88', '66–70', '92–96'],
                  ['M', '88–93', '70–75', '96–101'],
                  ['L', '93–99', '75–81', '101–107'],
                  ['XL', '99–105', '81–87', '107–113'],
                ].map((row) => (
                  <tr key={row[0]}>
                    <td className="py-2 font-semibold">{row[0]}</td>
                    <td className="py-2">{row[1]}</td>
                    <td className="py-2">{row[2]}</td>
                    <td className="py-2">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
