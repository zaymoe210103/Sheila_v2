import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { BRANDS, PRODUCTS } from '../data/products';
import { DEMO_TESTIMONIALS } from '../data/testimonialsAndFaq';
import { useLanguage } from '../i18n/LanguageContext';
import { useAppState } from '../state/AppStateContext';
import { ProductCard } from '../components/ProductCard';
import { HeroEditorialBackdrop, StudioFashionArtwork } from '../components/StudioFashionArtwork';

export const HomePage: React.FC = () => {
  const { t, lt } = useLanguage();
  const { navigate } = useAppState();

  const [heroIdx, setHeroIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const heroSlides = useMemo(
    () => [
      {
        eyebrow: t('hero.slide1.eyebrow'),
        title: t('hero.slide1.title'),
        description: t('hero.slide1.description'),
        cta: t('hero.slide1.cta'),
        to: '/shop?new=true',
      },
      {
        eyebrow: t('hero.slide2.eyebrow'),
        title: t('hero.slide2.title'),
        description: t('hero.slide2.description'),
        cta: t('hero.slide2.cta'),
        to: '/shop?brand=sheila-essentials',
      },
      {
        eyebrow: t('hero.slide3.eyebrow'),
        title: t('hero.slide3.title'),
        description: t('hero.slide3.description'),
        cta: t('hero.slide3.cta'),
        to: '/shop?category=dresses',
      },
      {
        eyebrow: t('hero.slide4.eyebrow'),
        title: t('hero.slide4.title'),
        description: t('hero.slide4.description'),
        cta: t('hero.slide4.cta'),
        to: '/shop?category=handbags',
      },
    ],
    [t]
  );

  useEffect(() => {
    if (heroPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [heroPaused, heroSlides.length]);

  const bestSellers = useMemo(
    () =>
      PRODUCTS.filter((p) => p.isBestSeller)
        .sort((a, b) => a.salesRank - b.salesRank)
        .slice(0, 8),
    []
  );

  const newArrivals = useMemo(
    () =>
      PRODUCTS.filter((p) => p.isNew)
        .sort((a, b) => b.arrivalDate.localeCompare(a.arrivalDate))
        .slice(0, 4),
    []
  );

  const promoShowcaseProduct = useMemo(
    () => PRODUCTS.find((p) => p.slug === 'the-camille-linen-shirt') || PRODUCTS[0],
    []
  );

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        setHeroIdx((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
      } else {
        setHeroIdx((prev) => (prev + 1) % heroSlides.length);
      }
    }
    touchStartX.current = null;
  };

  const activeSlide = heroSlides[heroIdx];

  return (
    <div>
      {/* 1. HERO CAROUSEL */}
      <section
        aria-label="Featured collections"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
        onFocus={() => setHeroPaused(true)}
        onBlur={() => setHeroPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative w-full h-[460px] sm:h-[540px] lg:h-[620px] overflow-hidden bg-[#ECE6DC]"
      >
        <HeroEditorialBackdrop slideIndex={heroIdx} />

        {/* Lower-left editorial text block */}
        <div className="relative z-10 h-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-12 sm:pb-16">
          <div className="max-w-xl text-white">
            <p className="text-xs sm:text-sm font-medium tracking-wider uppercase text-white/85">
              {activeSlide.eyebrow}
            </p>
            <h1 className="mt-2 font-editorial text-4xl sm:text-5xl lg:text-[62px] font-medium leading-[1.08] text-balance drop-shadow-xs">
              {activeSlide.title}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-white/90 leading-relaxed max-w-lg">
              {activeSlide.description}
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => navigate(activeSlide.to)}
                className="min-h-[46px] px-6 py-2.5 rounded-lg bg-white text-[#1D1D1F] text-sm font-medium hover:bg-[#F5F1EC] transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <span>{activeSlide.cta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Hero Controls */}
        <div className="absolute bottom-5 right-4 sm:right-8 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setHeroIdx((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1))}
            aria-label={t('hero.prevSlide')}
            className="w-10 h-10 rounded-full bg-white/90 text-[#1D1D1F] flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div className="flex items-center gap-1.5 px-2">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setHeroIdx(idx)}
                aria-label={t('hero.goToSlide', { number: idx + 1 })}
                aria-current={idx === heroIdx ? 'true' : undefined}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === heroIdx ? 'w-6 bg-white' : 'w-2 bg-white/55 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setHeroIdx((prev) => (prev + 1) % heroSlides.length)}
            aria-label={t('hero.nextSlide')}
            className="w-10 h-10 rounded-full bg-white/90 text-[#1D1D1F] flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* 2. BEST SELLERS */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E9E6E8]">
          <div className="max-w-xl">
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#1D1D1F]">
              {t('home.bestSellers.title')}
            </h2>
            <p className="mt-2 text-sm text-[#6C676B] leading-relaxed">
              {t('home.bestSellers.subtitle')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/shop?sort=best-selling')}
            className="min-h-[42px] px-4 py-2 rounded-lg border border-[#1D1D1F] text-xs font-medium text-[#1D1D1F] hover:bg-[#1D1D1F] hover:text-white transition-colors inline-flex items-center gap-2 self-start sm:self-auto whitespace-nowrap cursor-pointer"
          >
            <span>{t('home.bestSellers.viewAll')}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-7">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 3. LIMITED-TIME PROMOTION */}
      <section className="bg-[#F5F1EC] border-y border-[#E9E6E8]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#A600A5]">
                {t('home.promotion.eyebrow')}
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl lg:text-[44px] font-medium text-[#1D1D1F] leading-tight text-balance">
                {t('home.promotion.title')}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#3F3B40] leading-relaxed max-w-xl">
                {t('home.promotion.description')}
              </p>
              <p className="mt-3 text-xs text-[#6C676B]">
                {t('home.promotion.validity')} · {t('demo.promoNotice')}
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => navigate('/shop?sale=true')}
                  className="min-h-[46px] px-6 py-2.5 rounded-lg bg-[#1D1D1F] text-white text-sm font-medium hover:bg-[#333338] transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>{t('home.promotion.cta')}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() => navigate(`/products/${promoShowcaseProduct.slug}`)}
                className="w-full max-w-sm mx-auto block aspect-[3/4] rounded-lg overflow-hidden border border-[#E9E6E8] bg-white shadow-xs cursor-pointer group"
              >
                <StudioFashionArtwork
                  garmentStyle={promoShowcaseProduct.garmentStyle}
                  colorHex={promoShowcaseProduct.colors[0].hex}
                  angle="styled"
                  productName={promoShowcaseProduct.name}
                />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. NEW ARRIVALS */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E9E6E8]">
          <div className="max-w-xl">
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#1D1D1F]">
              {t('home.newArrivals.title')}
            </h2>
            <p className="mt-2 text-sm text-[#6C676B] leading-relaxed">
              {t('home.newArrivals.subtitle')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/shop?new=true')}
            className="min-h-[42px] px-4 py-2 rounded-lg border border-[#1D1D1F] text-xs font-medium text-[#1D1D1F] hover:bg-[#1D1D1F] hover:text-white transition-colors inline-flex items-center gap-2 self-start sm:self-auto whitespace-nowrap cursor-pointer"
          >
            <span>{t('home.newArrivals.viewAll')}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-7">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. FEATURED BRANDS */}
      <section className="bg-[#F8F7F6] border-y border-[#E9E6E8]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-xl">
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#1D1D1F]">
              {t('home.brands.title')}
            </h2>
            <p className="mt-2 text-sm text-[#6C676B] leading-relaxed">
              {t('home.brands.subtitle')}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BRANDS.map((brand) => (
              <button
                key={brand.id}
                type="button"
                onClick={() => navigate(`/shop?brand=${brand.id}`)}
                className="group text-left p-6 rounded-xl bg-white border border-[#E9E6E8] hover:border-[#1D1D1F] transition-colors flex flex-col justify-between min-h-[180px] cursor-pointer"
              >
                <div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#1D1D1F] group-hover:text-[#A600A5] transition-colors">
                    {brand.name}
                  </h3>
                  <p className="mt-2 text-xs text-[#6C676B] leading-relaxed">
                    {t(`brandDesc.${brand.id}` as const)}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#1D1D1F]">
                  <span>{t('home.brands.explore')}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E9E6E8]">
          <div className="max-w-xl">
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#1D1D1F]">
              {t('home.testimonials.title')}
            </h2>
            <p className="mt-2 text-sm text-[#6C676B] leading-relaxed">
              {t('home.testimonials.subtitle')}
            </p>
            <p className="mt-1 text-xs text-[#6C676B]">{t('demo.reviewsNotice')}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                setTestimonialIdx((prev) => (prev === 0 ? DEMO_TESTIMONIALS.length - 1 : prev - 1))
              }
              aria-label={t('home.testimonials.prev')}
              className="w-10 h-10 rounded-lg border border-[#E9E6E8] flex items-center justify-center text-[#1D1D1F] hover:border-[#1D1D1F] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setTestimonialIdx((prev) => (prev + 1) % DEMO_TESTIMONIALS.length)}
              aria-label={t('home.testimonials.next')}
              className="w-10 h-10 rounded-lg border border-[#E9E6E8] flex items-center justify-center text-[#1D1D1F] hover:border-[#1D1D1F] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {[0, 1].map((offset) => {
            const item = DEMO_TESTIMONIALS[(testimonialIdx + offset) % DEMO_TESTIMONIALS.length];
            return (
              <article
                key={item.id}
                className="p-6 sm:p-8 rounded-xl bg-[#F8F7F6] border border-[#E9E6E8] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-[#1D1D1F]" aria-label={`${item.rating} / 5`}>
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-[#1D1D1F]" aria-hidden="true" />
                      ))}
                    </div>
                    <span className="text-[11px] text-[#6C676B]">{lt(item.roleLabel)}</span>
                  </div>
                  {/* Original submission language preserved regardless of active UI locale */}
                  <blockquote
                    lang={item.originalLanguage}
                    className="mt-4 text-sm sm:text-base text-[#1D1D1F] leading-relaxed"
                  >
                    “{item.quote}”
                  </blockquote>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E9E6E8] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold text-[#1D1D1F] shrink-0"
                      style={{ backgroundColor: item.avatarColor }}
                      aria-hidden="true"
                    >
                      {item.avatarInitials}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#1D1D1F] truncate">{item.author}</p>
                      <p className="text-[11px] text-[#6C676B]">{t('home.testimonials.originalNote')}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/products/${item.productSlug}`)}
                    className="text-xs font-medium text-[#A600A5] hover:underline shrink-0 cursor-pointer"
                  >
                    {item.productName}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
