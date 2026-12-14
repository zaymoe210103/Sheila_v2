import React, { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { BRANDS, CATEGORY_LIST, PRODUCTS } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import { useAppState } from '../state/AppStateContext';
import type { BrandId, CategoryKey, SortOption } from '../types';
import { ProductCard } from '../components/ProductCard';

const MIN_PRICE_BOUND = 30000;
const MAX_PRICE_BOUND = 250000;

export const ShopPage: React.FC = () => {
  const { t, formatPrice } = useLanguage();
  const { searchParams, navigate } = useAppState();

  // Derive current filters directly from URL query parameters
  const qParam = searchParams.get('q') || '';
  const saleParam = searchParams.get('sale') === 'true';
  const newParam = searchParams.get('new') === 'true';
  const categoriesParam = useMemo(() => {
    const raw = searchParams.get('category') || '';
    return raw
      .split(',')
      .map((s) => s.trim())
      .filter((s): s is CategoryKey => CATEGORY_LIST.includes(s as CategoryKey));
  }, [searchParams]);

  const brandsParam = useMemo(() => {
    const raw = searchParams.get('brand') || '';
    const validIds = BRANDS.map((b) => b.id);
    return raw
      .split(',')
      .map((s) => s.trim())
      .filter((s): s is BrandId => validIds.includes(s as BrandId));
  }, [searchParams]);

  const minParam = useMemo(() => {
    const n = Number(searchParams.get('min'));
    return searchParams.get('min') && !Number.isNaN(n)
      ? Math.max(MIN_PRICE_BOUND, Math.min(MAX_PRICE_BOUND, n))
      : MIN_PRICE_BOUND;
  }, [searchParams]);

  const maxParam = useMemo(() => {
    const n = Number(searchParams.get('max'));
    return searchParams.get('max') && !Number.isNaN(n)
      ? Math.max(MIN_PRICE_BOUND, Math.min(MAX_PRICE_BOUND, n))
      : MAX_PRICE_BOUND;
  }, [searchParams]);

  const sortParam = (searchParams.get('sort') as SortOption) || 'featured';

  const [localSearch, setLocalSearch] = useState(qParam);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [priceAdjustedNote, setPriceAdjustedNote] = useState(false);

  // Sync local search input with URL changes
  useEffect(() => {
    setLocalSearch(qParam);
  }, [qParam]);

  const updateUrlParams = (updater: (next: URLSearchParams) => void) => {
    const next = new URLSearchParams(searchParams.toString());
    updater(next);
    const qs = next.toString();
    navigate(qs ? `/shop?${qs}` : '/shop', { replace: true });
  };

  const toggleCategory = (cat: CategoryKey) => {
    updateUrlParams((next) => {
      const current = new Set(categoriesParam);
      if (current.has(cat)) current.delete(cat);
      else current.add(cat);
      if (current.size === 0) next.delete('category');
      else next.set('category', Array.from(current).join(','));
    });
  };

  const toggleBrand = (brand: BrandId) => {
    updateUrlParams((next) => {
      const current = new Set(brandsParam);
      if (current.has(brand)) current.delete(brand);
      else current.add(brand);
      if (current.size === 0) next.delete('brand');
      else next.set('brand', Array.from(current).join(','));
    });
  };

  const handlePriceChange = (type: 'min' | 'max', rawVal: number) => {
    const clamped = Math.max(MIN_PRICE_BOUND, Math.min(MAX_PRICE_BOUND, rawVal || MIN_PRICE_BOUND));
    let nextMin = minParam;
    let nextMax = maxParam;

    if (type === 'min') {
      if (clamped > maxParam) {
        nextMin = maxParam;
        setPriceAdjustedNote(true);
      } else {
        nextMin = clamped;
        setPriceAdjustedNote(false);
      }
    } else {
      if (clamped < minParam) {
        nextMax = minParam;
        setPriceAdjustedNote(true);
      } else {
        nextMax = clamped;
        setPriceAdjustedNote(false);
      }
    }

    updateUrlParams((next) => {
      if (nextMin <= MIN_PRICE_BOUND) next.delete('min');
      else next.set('min', String(nextMin));
      if (nextMax >= MAX_PRICE_BOUND) next.delete('max');
      else next.set('max', String(nextMax));
    });
  };

  const clearAllFilters = () => {
    setLocalSearch('');
    setPriceAdjustedNote(false);
    navigate('/shop', { replace: true });
  };

  // Compound filtering (AND across families, OR within categories/brands)
  const filteredProducts = useMemo(() => {
    const query = qParam.trim().toLowerCase();
    const filtered = PRODUCTS.filter((p) => {
      if (saleParam && !p.isOnSale) return false;
      if (newParam && !p.isNew) return false;
      if (categoriesParam.length > 0 && !categoriesParam.includes(p.category)) return false;
      if (brandsParam.length > 0 && !brandsParam.includes(p.brandId)) return false;
      if (p.price < minParam || p.price > maxParam) return false;
      if (query) {
        const catEn = t(`category.${p.category}` as const).toLowerCase();
        const matches =
          p.name.toLowerCase().includes(query) ||
          p.brandName.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          catEn.includes(query) ||
          p.shortDescription.en.toLowerCase().includes(query) ||
          p.shortDescription.my.toLowerCase().includes(query) ||
          p.materials.en.toLowerCase().includes(query) ||
          p.materials.my.toLowerCase().includes(query);
        if (!matches) return false;
      }
      return true;
    });

    const sorted = [...filtered];
    switch (sortParam) {
      case 'newest':
        sorted.sort((a, b) => b.arrivalDate.localeCompare(a.arrivalDate));
        break;
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'best-selling':
        sorted.sort((a, b) => a.salesRank - b.salesRank);
        break;
      case 'featured':
      default:
        sorted.sort((a, b) => a.featuredRank - b.featuredRank);
        break;
    }
    return sorted;
  }, [brandsParam, categoriesParam, maxParam, minParam, newParam, qParam, saleParam, sortParam, t]);

  const hasActiveFilters =
    saleParam ||
    newParam ||
    categoriesParam.length > 0 ||
    brandsParam.length > 0 ||
    minParam > MIN_PRICE_BOUND ||
    maxParam < MAX_PRICE_BOUND ||
    qParam.trim().length > 0;

  const renderFilterSections = () => (
    <div className="space-y-6">
      {/* Special Edits: On Sale / New Arrivals */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1D1D1F] mb-3">
          {t('filter.specialEdits')}
        </h3>
        <div className="space-y-2">
          <label className="flex items-center gap-2.5 text-sm text-[#3F3B40] cursor-pointer min-h-[32px]">
            <input
              type="checkbox"
              checked={saleParam}
              onChange={(e) =>
                updateUrlParams((next) => {
                  if (e.target.checked) next.set('sale', 'true');
                  else next.delete('sale');
                })
              }
              className="w-4 h-4 accent-[#1D1D1F] rounded"
            />
            <span>{t('filter.onSale')}</span>
          </label>
          <label className="flex items-center gap-2.5 text-sm text-[#3F3B40] cursor-pointer min-h-[32px]">
            <input
              type="checkbox"
              checked={newParam}
              onChange={(e) =>
                updateUrlParams((next) => {
                  if (e.target.checked) next.set('new', 'true');
                  else next.delete('new');
                })
              }
              className="w-4 h-4 accent-[#1D1D1F] rounded"
            />
            <span>{t('filter.newArrivals')}</span>
          </label>
        </div>
      </div>

      {/* Categories */}
      <div className="pt-5 border-t border-[#E9E6E8]">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1D1D1F] mb-3">
          {t('filter.categories')}
        </h3>
        <div className="space-y-1.5">
          {CATEGORY_LIST.map((cat) => (
            <label key={cat} className="flex items-center gap-2.5 text-sm text-[#3F3B40] cursor-pointer min-h-[32px]">
              <input
                type="checkbox"
                checked={categoriesParam.includes(cat)}
                onChange={() => toggleCategory(cat)}
                className="w-4 h-4 accent-[#1D1D1F] rounded"
              />
              <span>{t(`category.${cat}` as const)}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Brands */}
      <div className="pt-5 border-t border-[#E9E6E8]">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1D1D1F] mb-3">
          {t('filter.brands')}
        </h3>
        <div className="space-y-1.5">
          {BRANDS.map((brand) => (
            <label
              key={brand.id}
              className="flex items-center gap-2.5 text-sm text-[#3F3B40] cursor-pointer min-h-[32px]"
            >
              <input
                type="checkbox"
                checked={brandsParam.includes(brand.id)}
                onChange={() => toggleBrand(brand.id)}
                className="w-4 h-4 accent-[#1D1D1F] rounded"
              />
              <span>{brand.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="pt-5 border-t border-[#E9E6E8]">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1D1D1F] mb-3">
          {t('filter.priceRange')}
        </h3>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label htmlFor="filter-min-price" className="block text-[11px] text-[#6C676B] mb-1">
                {t('filter.minPrice')}
              </label>
              <input
                id="filter-min-price"
                type="number"
                step={5000}
                min={MIN_PRICE_BOUND}
                max={MAX_PRICE_BOUND}
                value={minParam}
                onChange={(e) => handlePriceChange('min', Number(e.target.value))}
                className="w-full h-9 px-2.5 rounded-lg border border-[#E9E6E8] text-xs tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="filter-max-price" className="block text-[11px] text-[#6C676B] mb-1">
                {t('filter.maxPrice')}
              </label>
              <input
                id="filter-max-price"
                type="number"
                step={5000}
                min={MIN_PRICE_BOUND}
                max={MAX_PRICE_BOUND}
                value={maxParam}
                onChange={(e) => handlePriceChange('max', Number(e.target.value))}
                className="w-full h-9 px-2.5 rounded-lg border border-[#E9E6E8] text-xs tabular-nums"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <input
              type="range"
              aria-label={t('filter.minPrice')}
              min={MIN_PRICE_BOUND}
              max={MAX_PRICE_BOUND}
              step={5000}
              value={minParam}
              onChange={(e) => handlePriceChange('min', Number(e.target.value))}
              className="w-full accent-[#1D1D1F]"
            />
            <input
              type="range"
              aria-label={t('filter.maxPrice')}
              min={MIN_PRICE_BOUND}
              max={MAX_PRICE_BOUND}
              step={5000}
              value={maxParam}
              onChange={(e) => handlePriceChange('max', Number(e.target.value))}
              className="w-full accent-[#1D1D1F]"
            />
          </div>
          {priceAdjustedNote && (
            <p className="text-[11px] text-[#A600A5]">{t('filter.priceError')}</p>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      {/* Breadcrumb */}
      <nav aria-label={t('a11y.breadcrumb')} className="text-xs text-[#6C676B] flex items-center gap-2">
        <button type="button" onClick={() => navigate('/')} className="hover:text-[#1D1D1F] cursor-pointer">
          {t('nav.home')}
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#1D1D1F] font-medium">{t('nav.products')}</span>
      </nav>

      {/* Heading & Toolbar */}
      <div className="mt-4 pb-6 border-b border-[#E9E6E8] flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1D1D1F]">
            {t('shop.title')}
          </h1>
          <p className="mt-2 text-sm text-[#6C676B]">{t('shop.subtitle')}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search within shop */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateUrlParams((next) => {
                if (localSearch.trim()) next.set('q', localSearch.trim());
                else next.delete('q');
              });
            }}
            className="relative w-full sm:w-56"
          >
            <Search className="w-4 h-4 text-[#6C676B] absolute left-3 top-3 pointer-events-none" aria-hidden="true" />
            <input
              type="search"
              value={localSearch}
              onChange={(e) => {
                const v = e.target.value;
                setLocalSearch(v);
                updateUrlParams((next) => {
                  if (v.trim()) next.set('q', v.trim());
                  else next.delete('q');
                });
              }}
              placeholder={t('shop.searchPlaceholder')}
              aria-label={t('search.label')}
              className="w-full h-10 pl-9 pr-3 rounded-lg border border-[#E9E6E8] bg-[#F8F7F6] text-xs text-[#1D1D1F] focus:bg-white focus:border-[#1D1D1F]"
            />
          </form>

          {/* Mobile Filter & Sort Trigger */}
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden min-h-[40px] px-3.5 rounded-lg border border-[#1D1D1F] text-xs font-medium text-[#1D1D1F] flex items-center gap-2 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('shop.filterAndSort')}</span>
          </button>

          {/* Sort Select */}
          <div className="flex items-center gap-2">
            <label htmlFor="shop-sort-select" className="text-xs text-[#6C676B] whitespace-nowrap">
              {t('sort.label')}
            </label>
            <select
              id="shop-sort-select"
              value={sortParam}
              onChange={(e) =>
                updateUrlParams((next) => {
                  const v = e.target.value as SortOption;
                  if (v === 'featured') next.delete('sort');
                  else next.set('sort', v);
                })
              }
              className="h-10 px-3 rounded-lg border border-[#E9E6E8] bg-white text-xs font-medium text-[#1D1D1F]"
            >
              <option value="featured">{t('sort.featured')}</option>
              <option value="newest">{t('sort.newest')}</option>
              <option value="price-asc">{t('sort.priceAsc')}</option>
              <option value="price-desc">{t('sort.priceDesc')}</option>
              <option value="best-selling">{t('sort.bestSelling')}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Result Count & Active Filter Chips */}
      <div className="py-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-medium text-[#3F3B40] tabular-nums">
          {filteredProducts.length === 1
            ? t('shop.resultSingle')
            : t('shop.resultCount', { count: filteredProducts.length })}
        </p>

        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2">
            {saleParam && (
              <button
                type="button"
                onClick={() => updateUrlParams((next) => next.delete('sale'))}
                aria-label={t('filter.removeChip', { label: t('filter.chip.sale') })}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#E9E6E8] bg-[#F8F7F6] text-xs text-[#1D1D1F] hover:border-[#1D1D1F] cursor-pointer"
              >
                <span>{t('filter.chip.sale')}</span>
                <X className="w-3 h-3" aria-hidden="true" />
              </button>
            )}
            {newParam && (
              <button
                type="button"
                onClick={() => updateUrlParams((next) => next.delete('new'))}
                aria-label={t('filter.removeChip', { label: t('filter.chip.new') })}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#E9E6E8] bg-[#F8F7F6] text-xs text-[#1D1D1F] hover:border-[#1D1D1F] cursor-pointer"
              >
                <span>{t('filter.chip.new')}</span>
                <X className="w-3 h-3" aria-hidden="true" />
              </button>
            )}
            {categoriesParam.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => toggleCategory(cat)}
                aria-label={t('filter.removeChip', { label: t(`category.${cat}` as const) })}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#E9E6E8] bg-[#F8F7F6] text-xs text-[#1D1D1F] hover:border-[#1D1D1F] cursor-pointer"
              >
                <span>{t(`category.${cat}` as const)}</span>
                <X className="w-3 h-3" aria-hidden="true" />
              </button>
            ))}
            {brandsParam.map((brandId) => {
              const brandName = BRANDS.find((b) => b.id === brandId)?.name || brandId;
              return (
                <button
                  key={brandId}
                  type="button"
                  onClick={() => toggleBrand(brandId)}
                  aria-label={t('filter.removeChip', { label: brandName })}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#E9E6E8] bg-[#F8F7F6] text-xs text-[#1D1D1F] hover:border-[#1D1D1F] cursor-pointer"
                >
                  <span>{brandName}</span>
                  <X className="w-3 h-3" aria-hidden="true" />
                </button>
              );
            })}
            {(minParam > MIN_PRICE_BOUND || maxParam < MAX_PRICE_BOUND) && (
              <button
                type="button"
                onClick={() =>
                  updateUrlParams((next) => {
                    next.delete('min');
                    next.delete('max');
                  })
                }
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#E9E6E8] bg-[#F8F7F6] text-xs text-[#1D1D1F] hover:border-[#1D1D1F] tabular-nums cursor-pointer"
              >
                <span>
                  {t('filter.chip.price', {
                    min: formatPrice(minParam),
                    max: formatPrice(maxParam),
                  })}
                </span>
                <X className="w-3 h-3" aria-hidden="true" />
              </button>
            )}
            {qParam.trim() && (
              <button
                type="button"
                onClick={() => {
                  setLocalSearch('');
                  updateUrlParams((next) => next.delete('q'));
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#E9E6E8] bg-[#F8F7F6] text-xs text-[#1D1D1F] hover:border-[#1D1D1F] cursor-pointer"
              >
                <span>{t('filter.chip.query', { query: qParam.trim() })}</span>
                <X className="w-3 h-3" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              onClick={clearAllFilters}
              className="text-xs font-semibold text-[#A600A5] hover:underline px-2 py-1 cursor-pointer"
            >
              {t('shop.clearAll')}
            </button>
          </div>
        )}
      </div>

      {/* Main Content: Desktop Left Filter Sidebar + Product Grid */}
      <div className="mt-2 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="hidden lg:block lg:col-span-3 pr-4 border-r border-[#E9E6E8]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-[#1D1D1F]">{t('shop.filters')}</h2>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs text-[#A600A5] hover:underline cursor-pointer"
              >
                {t('shop.resetFilters')}
              </button>
            )}
          </div>
          {renderFilterSections()}
        </aside>

        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="py-16 px-6 rounded-xl bg-[#F8F7F6] border border-[#E9E6E8] text-center">
              <h2 className="font-editorial text-2xl font-medium text-[#1D1D1F]">
                {t('shop.emptyTitle')}
              </h2>
              <p className="mt-2 text-sm text-[#6C676B] max-w-md mx-auto">
                {t('shop.emptyDescription')}
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-5 min-h-[44px] px-5 py-2 rounded-lg bg-[#1D1D1F] text-white text-xs font-medium hover:bg-[#333338] cursor-pointer"
              >
                {t('shop.clearAll')}
              </button>

              <div className="mt-12 text-left">
                <h3 className="text-sm font-semibold text-[#1D1D1F] mb-4">
                  {t('shop.recommendedTitle')}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {PRODUCTS.slice(0, 3).map((rec) => (
                    <ProductCard key={rec.id} product={rec} />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Off-Canvas Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileFiltersOpen(false)}
            aria-hidden="true"
          />
          <div className="relative w-full max-w-sm bg-white h-full flex flex-col shadow-xl">
            <div className="px-5 h-16 border-b border-[#E9E6E8] flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#1D1D1F]">{t('shop.filters')}</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label={t('common.close')}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{renderFilterSections()}</div>
            <div className="p-4 border-t border-[#E9E6E8] bg-[#F8F7F6] flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  clearAllFilters();
                  setMobileFiltersOpen(false);
                }}
                className="flex-1 min-h-[44px] rounded-lg border border-[#E9E6E8] bg-white text-xs font-medium text-[#1D1D1F]"
              >
                {t('shop.resetFilters')}
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 min-h-[44px] rounded-lg bg-[#1D1D1F] text-white text-xs font-medium"
              >
                {t('shop.applyFilters')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
