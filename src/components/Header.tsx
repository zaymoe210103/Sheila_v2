import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { BRANDS, CATEGORY_LIST, PRODUCTS } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import { useAppState } from '../state/AppStateContext';
import type { CategoryKey } from '../types';
import { LanguageSwitcher } from './LanguageSwitcher';
import { StudioFashionArtwork } from './StudioFashionArtwork';

type MegaMenuType = 'products' | 'brands' | 'sale' | null;

const SUBCATEGORY_GROUPS: Array<{
  category: CategoryKey;
  subcategories: Array<{ key: string; en: string; my: string }>;
}> = [
  {
    category: 'shirts',
    subcategories: [
      { key: 'classic', en: 'Classic', my: 'ဂန္ထဝင်' },
      { key: 'linen', en: 'Linen', my: 'လီနင်' },
      { key: 'formal', en: 'Formal', my: 'ရုံးတက်' },
      { key: 'oversized', en: 'Oversized', my: 'အပွပုံစံ' },
    ],
  },
  {
    category: 't-shirts',
    subcategories: [
      { key: 'basic', en: 'Basic', my: 'အခြေခံ' },
      { key: 'premium', en: 'Premium', my: 'အထူးချည်သား' },
      { key: 'printed', en: 'Printed', my: 'ပုံနှိပ်' },
    ],
  },
  {
    category: 'handbags',
    subcategories: [
      { key: 'shoulder', en: 'Shoulder', my: 'ပခုံးလွယ်' },
      { key: 'tote', en: 'Tote', my: 'Tote အိတ်' },
      { key: 'crossbody', en: 'Crossbody', my: 'စလင်းဘက်' },
    ],
  },
  {
    category: 'shoes',
    subcategories: [
      { key: 'heels', en: 'Heels', my: 'ဒေါက်ဖိနပ်' },
      { key: 'flats', en: 'Flats', my: 'ဖိနပ်အပါး' },
      { key: 'sneakers', en: 'Sneakers', my: 'စနီကာ' },
      { key: 'sandals', en: 'Sandals', my: 'ကြိုးသိုင်းဖိနပ်' },
    ],
  },
];

export const Header: React.FC = () => {
  const { t, lt, locale, formatPrice } = useLanguage();
  const { pathname, searchParams, navigate, user, cartCount, wishlist, setPendingAction } = useAppState();

  const [activeMega, setActiveMega] = useState<MegaMenuType>(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<'products' | 'brands' | 'sale' | null>('products');
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState(-1);

  const hoverTimeoutRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  const clearHoverTimeout = () => {
    if (hoverTimeoutRef.current) {
      window.clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
  };

  const handleMegaEnter = (menu: MegaMenuType) => {
    clearHoverTimeout();
    setActiveMega(menu);
  };

  const handleMegaLeave = () => {
    clearHoverTimeout();
    hoverTimeoutRef.current = window.setTimeout(() => {
      setActiveMega(null);
    }, 160);
  };

  // Close menus on outside click or Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMega(null);
        setSearchOpen(false);
        setMobileDrawerOpen(false);
        setMobileSearchOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveMega(null);
      }
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, []);

  // Lock body scroll when mobile drawer open
  useEffect(() => {
    if (mobileDrawerOpen) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [mobileDrawerOpen]);

  // Bilingual search matching across EN + MY descriptions, names, brands, categories
  const searchSuggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter((p) => {
      const enCat = t(`category.${p.category}` as const).toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.brandName.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        enCat.includes(q) ||
        p.shortDescription.en.toLowerCase().includes(q) ||
        p.shortDescription.my.toLowerCase().includes(q) ||
        p.subcategoryLabel.en.toLowerCase().includes(q) ||
        p.subcategoryLabel.my.toLowerCase().includes(q)
      );
    }).slice(0, 6);
  }, [searchQuery, t]);

  const go = (to: string) => {
    setActiveMega(null);
    setSearchOpen(false);
    setMobileDrawerOpen(false);
    setMobileSearchOpen(false);
    navigate(to);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (highlightedIdx >= 0 && searchSuggestions[highlightedIdx]) {
      go(`/products/${searchSuggestions[highlightedIdx].slug}`);
      return;
    }
    if (q) {
      go(`/shop?q=${encodeURIComponent(q)}`);
    } else {
      go('/shop');
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent) => {
    if (!searchOpen || searchSuggestions.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev + 1) % searchSuggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev <= 0 ? searchSuggestions.length - 1 : prev - 1));
    }
  };

  const handleWishlistNav = () => {
    if (user) {
      go('/profile/wishlist');
    } else {
      setPendingAction({ type: 'navigate', path: '/profile/wishlist' });
      go('/login');
    }
  };

  const handleProfileNav = () => {
    if (user) {
      go('/profile');
    } else {
      setPendingAction({ type: 'navigate', path: '/profile' });
      go('/login');
    }
  };

  const saleProducts = useMemo(() => PRODUCTS.filter((p) => p.isOnSale).slice(0, 4), []);
  const isShopSale = pathname === '/shop' && searchParams.get('sale') === 'true';
  const isShopBrand = pathname === '/shop' && !!searchParams.get('brand');
  const isShopProducts = pathname === '/shop' && !isShopSale && !isShopBrand;

  return (
    <header ref={headerRef} className="sticky top-0 z-40 bg-white border-b border-[#E9E6E8]">
      {/* Slim prototype banner */}
      <div className="bg-[#F8F7F6] border-b border-[#E9E6E8] px-4 py-1.5 text-center text-[11px] sm:text-xs text-[#3F3B40]">
        <span className="inline-block leading-snug">{t('demo.banner')}</span>
      </div>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Mobile menu trigger + Wordmark */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              aria-label={t('nav.menu')}
              className="lg:hidden min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center rounded-lg text-[#1D1D1F] hover:bg-[#F8F7F6] cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go('/')}
              className="font-editorial text-2xl sm:text-[28px] font-semibold tracking-tight text-[#1D1D1F] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t('brand.name')}
            </button>
          </div>

          {/* Desktop 5 Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#3F3B40]" aria-label="Main navigation">
            <button
              type="button"
              onClick={() => go('/')}
              className={`py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                pathname === '/'
                  ? 'border-[#1D1D1F] text-[#1D1D1F]'
                  : 'border-transparent hover:text-[#1D1D1F]'
              }`}
            >
              {t('nav.home')}
            </button>

            <div
              onMouseEnter={() => handleMegaEnter('products')}
              onMouseLeave={handleMegaLeave}
            >
              <button
                type="button"
                aria-expanded={activeMega === 'products'}
                onClick={() => setActiveMega((prev) => (prev === 'products' ? null : 'products'))}
                onFocus={() => handleMegaEnter('products')}
                className={`py-2 flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                  isShopProducts || activeMega === 'products'
                    ? 'border-[#1D1D1F] text-[#1D1D1F]'
                    : 'border-transparent hover:text-[#1D1D1F]'
                }`}
              >
                <span>{t('nav.products')}</span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div
              onMouseEnter={() => handleMegaEnter('brands')}
              onMouseLeave={handleMegaLeave}
            >
              <button
                type="button"
                aria-expanded={activeMega === 'brands'}
                onClick={() => setActiveMega((prev) => (prev === 'brands' ? null : 'brands'))}
                onFocus={() => handleMegaEnter('brands')}
                className={`py-2 flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                  isShopBrand || activeMega === 'brands'
                    ? 'border-[#1D1D1F] text-[#1D1D1F]'
                    : 'border-transparent hover:text-[#1D1D1F]'
                }`}
              >
                <span>{t('nav.brands')}</span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div
              onMouseEnter={() => handleMegaEnter('sale')}
              onMouseLeave={handleMegaLeave}
            >
              <button
                type="button"
                aria-expanded={activeMega === 'sale'}
                onClick={() => setActiveMega((prev) => (prev === 'sale' ? null : 'sale'))}
                onFocus={() => handleMegaEnter('sale')}
                className={`py-2 flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                  isShopSale || activeMega === 'sale'
                    ? 'border-[#FF00FE] text-[#A600A5]'
                    : 'border-transparent text-[#A600A5] hover:text-[#1D1D1F]'
                }`}
              >
                <span>{t('nav.sale')}</span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => go('/contact')}
              className={`py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                pathname === '/contact'
                  ? 'border-[#1D1D1F] text-[#1D1D1F]'
                  : 'border-transparent hover:text-[#1D1D1F]'
              }`}
            >
              {t('nav.contact')}
            </button>
          </nav>

          {/* Right Utilities: Search, Language Switcher, Wishlist, Cart, Profile */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Desktop Search */}
            <div ref={searchRef} className="relative hidden md:block w-56 xl:w-72">
              <form onSubmit={handleSearchSubmit} role="search">
                <label htmlFor="desktop-search-input" className="sr-only">
                  {t('search.label')}
                </label>
                <div className="relative flex items-center">
                  <Search className="w-4 h-4 text-[#6C676B] absolute left-3 pointer-events-none" aria-hidden="true" />
                  <input
                    id="desktop-search-input"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setSearchOpen(true);
                      setHighlightedIdx(-1);
                    }}
                    onFocus={() => setSearchOpen(true)}
                    onKeyDown={handleSearchKeyDown}
                    placeholder={t('search.placeholder')}
                    className="w-full h-10 pl-9 pr-8 rounded-lg border border-[#E9E6E8] bg-[#F8F7F6] text-xs text-[#1D1D1F] placeholder:text-[#6C676B] focus:bg-white focus:border-[#1D1D1F] transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setHighlightedIdx(-1);
                      }}
                      aria-label={t('search.clear')}
                      className="absolute right-2 p-1 text-[#6C676B] hover:text-[#1D1D1F] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </form>

              {/* Desktop Search Suggestions Panel */}
              {searchOpen && searchQuery.trim().length > 0 && (
                <div
                  className="absolute right-0 mt-2 w-[360px] bg-white rounded-xl border border-[#E9E6E8] shadow-xl overflow-hidden z-50"
                  role="listbox"
                >
                  {searchSuggestions.length === 0 ? (
                    <div className="p-5 text-center">
                      <p className="text-sm font-medium text-[#1D1D1F]">
                        {t('search.noResults', { query: searchQuery.trim() })}
                      </p>
                      <p className="mt-1 text-xs text-[#6C676B]">{t('search.tryAnother')}</p>
                    </div>
                  ) : (
                    <>
                      <div className="px-4 py-2 bg-[#F8F7F6] border-b border-[#E9E6E8] text-[11px] text-[#6C676B]">
                        {t('search.suggestionsCount', { count: searchSuggestions.length })}
                      </div>
                      <ul className="divide-y divide-[#E9E6E8] max-h-80 overflow-y-auto">
                        {searchSuggestions.map((item, idx) => (
                          <li key={item.id}>
                            <button
                              type="button"
                              role="option"
                              aria-selected={idx === highlightedIdx}
                              onClick={() => go(`/products/${item.slug}`)}
                              className={`w-full px-4 py-2.5 flex items-center gap-3 text-left transition-colors cursor-pointer ${
                                idx === highlightedIdx ? 'bg-[#F8F7F6]' : 'hover:bg-[#F8F7F6]'
                              }`}
                            >
                              <div className="w-11 h-14 rounded overflow-hidden border border-[#E9E6E8] shrink-0">
                                <StudioFashionArtwork
                                  garmentStyle={item.garmentStyle}
                                  colorHex={item.colors[0].hex}
                                  secondaryHex={item.colors[0].secondaryHex}
                                  productName={item.name}
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="text-[11px] text-[#6C676B]">{item.brandName}</p>
                                <p className="text-sm font-medium text-[#1D1D1F] truncate">{item.name}</p>
                                <p className="text-xs text-[#6C676B] truncate">{lt(item.shortDescription)}</p>
                              </div>
                              <div className="text-right tabular-nums shrink-0">
                                <p className={`text-xs font-semibold ${item.isOnSale ? 'text-[#A600A5]' : 'text-[#1D1D1F]'}`}>
                                  {formatPrice(item.price)}
                                </p>
                                {item.originalPrice && (
                                  <p className="text-[11px] text-[#6C676B] line-through">
                                    {formatPrice(item.originalPrice)}
                                  </p>
                                )}
                              </div>
                            </button>
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={() => go(`/shop?q=${encodeURIComponent(searchQuery.trim())}`)}
                        className="w-full px-4 py-3 text-xs font-semibold text-center text-[#1D1D1F] bg-[#F8F7F6] hover:bg-[#EFECE8] border-t border-[#E9E6E8] cursor-pointer"
                      >
                        {t('search.viewAllResults', { query: searchQuery.trim() })}
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Mobile search trigger */}
            <button
              type="button"
              onClick={() => setMobileSearchOpen((v) => !v)}
              aria-label={mobileSearchOpen ? t('search.closeSearch') : t('search.openSearch')}
              className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#1D1D1F] hover:bg-[#F8F7F6] cursor-pointer"
            >
              <Search className="w-5 h-5" aria-hidden="true" />
            </button>

            {/* Compact EN | မြန်မာ Language Switcher (always visible on desktop/tablet, compact on mobile) */}
            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>

            {/* Wishlist */}
            <button
              type="button"
              onClick={handleWishlistNav}
              aria-label={t('nav.wishlist')}
              className="relative min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#1D1D1F] hover:bg-[#F8F7F6] cursor-pointer"
            >
              <Heart className="w-5 h-5" aria-hidden="true" />
              {user && wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#A600A5] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              type="button"
              onClick={() => go('/cart')}
              aria-label={`${t('nav.cart')} (${cartCount})`}
              className="relative min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#1D1D1F] hover:bg-[#F8F7F6] cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#1D1D1F] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Profile / Login */}
            <button
              type="button"
              onClick={handleProfileNav}
              aria-label={user ? t('nav.profile') : t('nav.login')}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#1D1D1F] hover:bg-[#F8F7F6] cursor-pointer"
            >
              {user ? (
                <span className="w-7 h-7 rounded-full bg-[#1D1D1F] text-white text-xs font-semibold flex items-center justify-center">
                  {user.avatarInitials}
                </span>
              ) : (
                <User className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Expandable Search Panel */}
        {mobileSearchOpen && (
          <div className="md:hidden pb-3 pt-1 border-t border-[#E9E6E8]">
            <form onSubmit={handleSearchSubmit} className="relative">
              <label htmlFor="mobile-search-input" className="sr-only">
                {t('search.label')}
              </label>
              <Search className="w-4 h-4 text-[#6C676B] absolute left-3 top-3 pointer-events-none" aria-hidden="true" />
              <input
                id="mobile-search-input"
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('search.placeholder')}
                className="w-full h-10 pl-9 pr-9 rounded-lg border border-[#E9E6E8] bg-[#F8F7F6] text-sm text-[#1D1D1F]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={t('search.clear')}
                  className="absolute right-2.5 top-2.5 text-[#6C676B]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </form>
            {searchQuery.trim() && (
              <div className="mt-2 rounded-lg border border-[#E9E6E8] bg-white divide-y divide-[#E9E6E8] max-h-72 overflow-y-auto">
                {searchSuggestions.length === 0 ? (
                  <p className="p-3 text-xs text-[#6C676B]">
                    {t('search.noResults', { query: searchQuery.trim() })}
                  </p>
                ) : (
                  <>
                    {searchSuggestions.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => go(`/products/${item.slug}`)}
                        className="w-full p-2.5 flex items-center gap-3 text-left hover:bg-[#F8F7F6]"
                      >
                        <div className="w-10 h-12 rounded overflow-hidden border border-[#E9E6E8] shrink-0">
                          <StudioFashionArtwork
                            garmentStyle={item.garmentStyle}
                            colorHex={item.colors[0].hex}
                            productName={item.name}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-medium text-[#1D1D1F] truncate">{item.name}</p>
                          <p className="text-[11px] text-[#6C676B] tabular-nums">{formatPrice(item.price)}</p>
                        </div>
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => go(`/shop?q=${encodeURIComponent(searchQuery.trim())}`)}
                      className="w-full py-2.5 text-xs font-semibold text-center text-[#1D1D1F] bg-[#F8F7F6]"
                    >
                      {t('search.viewAllResults', { query: searchQuery.trim() })}
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Desktop Mega Menu Panels */}
      {activeMega && (
        <div
          onMouseEnter={clearHoverTimeout}
          onMouseLeave={handleMegaLeave}
          className="hidden lg:block absolute left-0 right-0 bg-white border-b border-[#E9E6E8] shadow-lg z-40"
        >
          <div className="max-w-[1320px] mx-auto px-8 py-8">
            {activeMega === 'products' && (
              <div className="grid grid-cols-12 gap-8">
                {/* All Categories + View All */}
                <div className="col-span-3 border-r border-[#E9E6E8] pr-6">
                  <button
                    type="button"
                    onClick={() => go('/shop')}
                    className="w-full text-left px-3 py-2.5 rounded-lg bg-[#1D1D1F] text-white text-sm font-medium hover:bg-[#333338] transition-colors flex items-center justify-between cursor-pointer"
                  >
                    <span>{t('nav.viewAllProducts')}</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <p className="mt-5 mb-2 text-xs font-semibold text-[#6C676B]">
                    {t('menu.shopByCategory')}
                  </p>
                  <ul className="space-y-1">
                    {CATEGORY_LIST.map((cat) => (
                      <li key={cat}>
                        <button
                          type="button"
                          onClick={() => go(`/shop?category=${cat}`)}
                          className="w-full text-left py-1.5 text-sm text-[#3F3B40] hover:text-[#1D1D1F] hover:underline cursor-pointer"
                        >
                          {t(`category.${cat}` as const)}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Detailed Subcategory Columns (Shirts, T-Shirts, Handbags, Shoes) */}
                <div className="col-span-6 grid grid-cols-2 gap-6">
                  {SUBCATEGORY_GROUPS.map((group) => {
                    const sampleProducts = PRODUCTS.filter((p) => p.category === group.category).slice(0, 2);
                    return (
                      <div key={group.category}>
                        <button
                          type="button"
                          onClick={() => go(`/shop?category=${group.category}`)}
                          className="text-sm font-semibold text-[#1D1D1F] hover:text-[#A600A5] cursor-pointer"
                        >
                          {t(`category.${group.category}` as const)}
                        </button>
                        <ul className="mt-2 space-y-1">
                          {group.subcategories.map((sub) => (
                            <li key={sub.key}>
                              <button
                                type="button"
                                onClick={() => go(`/shop?category=${group.category}`)}
                                className="text-xs text-[#6C676B] hover:text-[#1D1D1F] cursor-pointer"
                              >
                                {locale === 'my' ? sub.my : sub.en}
                              </button>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-2.5 pt-2 border-t border-[#E9E6E8]/80 space-y-1">
                          {sampleProducts.map((sp) => (
                            <button
                              key={sp.id}
                              type="button"
                              onClick={() => go(`/products/${sp.slug}`)}
                              className="block text-left text-xs font-medium text-[#3F3B40] hover:text-[#A600A5] truncate max-w-full cursor-pointer"
                            >
                              {sp.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Featured Direct Product Links */}
                <div className="col-span-3 border-l border-[#E9E6E8] pl-6">
                  <p className="text-xs font-semibold text-[#6C676B] mb-3">
                    {t('menu.featuredPieces')}
                  </p>
                  <div className="space-y-3">
                    {PRODUCTS.slice(0, 3).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => go(`/products/${item.slug}`)}
                        className="w-full flex items-center gap-3 text-left group cursor-pointer"
                      >
                        <div className="w-12 h-16 rounded overflow-hidden border border-[#E9E6E8] shrink-0">
                          <StudioFashionArtwork
                            garmentStyle={item.garmentStyle}
                            colorHex={item.colors[0].hex}
                            productName={item.name}
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-[#1D1D1F] group-hover:text-[#A600A5] truncate">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-[#6C676B] tabular-nums">{formatPrice(item.price)}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeMega === 'brands' && (
              <div>
                <div className="flex items-center justify-between mb-5">
                  <p className="text-xs font-semibold text-[#6C676B]">{t('menu.ourLabels')}</p>
                  <button
                    type="button"
                    onClick={() => go('/shop')}
                    className="text-xs font-medium text-[#1D1D1F] hover:underline cursor-pointer"
                  >
                    {t('nav.viewAllProducts')}
                  </button>
                </div>
                <div className="grid grid-cols-4 gap-6">
                  {BRANDS.map((brand) => {
                    const brandProducts = PRODUCTS.filter((p) => p.brandId === brand.id).slice(0, 3);
                    return (
                      <div key={brand.id} className="p-4 rounded-xl border border-[#E9E6E8] bg-[#F8F7F6]/60">
                        <button
                          type="button"
                          onClick={() => go(`/shop?brand=${brand.id}`)}
                          className="font-editorial text-xl font-semibold text-[#1D1D1F] hover:text-[#A600A5] cursor-pointer text-left"
                        >
                          {brand.name}
                        </button>
                        <p className="mt-1 text-xs text-[#6C676B] leading-relaxed">
                          {t(`brandDesc.${brand.id}` as const)}
                        </p>
                        <ul className="mt-3 pt-3 border-t border-[#E9E6E8] space-y-1.5">
                          {brandProducts.map((bp) => (
                            <li key={bp.id}>
                              <button
                                type="button"
                                onClick={() => go(`/products/${bp.slug}`)}
                                className="text-xs font-medium text-[#3F3B40] hover:text-[#1D1D1F] hover:underline text-left cursor-pointer"
                              >
                                {bp.name}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeMega === 'sale' && (
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-4">
                  <p className="text-xs font-semibold text-[#A600A5]">{t('menu.saleHighlights')}</p>
                  <p className="mt-2 font-editorial text-2xl font-semibold text-[#1D1D1F]">
                    {t('home.promotion.title')}
                  </p>
                  <p className="mt-2 text-xs text-[#6C676B] leading-relaxed">
                    {t('menu.saleCollectionNote')}
                  </p>
                  <button
                    type="button"
                    onClick={() => go('/shop?sale=true')}
                    className="mt-4 px-4 py-2.5 rounded-lg bg-[#1D1D1F] text-white text-xs font-medium hover:bg-[#333338] cursor-pointer"
                  >
                    {t('nav.viewAllSale')}
                  </button>
                  <div className="mt-5 pt-4 border-t border-[#E9E6E8]">
                    <p className="text-xs font-semibold text-[#6C676B] mb-2">{t('menu.saleCategories')}</p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                      {(['shirts', 'dresses', 'skirts', 'handbags', 'shoes'] as CategoryKey[]).map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => go(`/shop?sale=true&category=${cat}`)}
                          className="text-xs text-[#3F3B40] hover:text-[#A600A5] hover:underline cursor-pointer"
                        >
                          {t(`category.${cat}` as const)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="col-span-8 grid grid-cols-4 gap-4">
                  {saleProducts.map((sp) => (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => go(`/products/${sp.slug}`)}
                      className="text-left group cursor-pointer"
                    >
                      <div className="aspect-[3/4] rounded-md overflow-hidden border border-[#E9E6E8]">
                        <StudioFashionArtwork
                          garmentStyle={sp.garmentStyle}
                          colorHex={sp.colors[0].hex}
                          productName={sp.name}
                        />
                      </div>
                      <p className="mt-2 text-xs font-medium text-[#1D1D1F] group-hover:text-[#A600A5] truncate">
                        {sp.name}
                      </p>
                      <div className="flex items-center gap-1.5 tabular-nums text-xs">
                        <span className="font-semibold text-[#A600A5]">{formatPrice(sp.price)}</span>
                        {sp.originalPrice && (
                          <span className="text-[#6C676B] line-through">{formatPrice(sp.originalPrice)}</span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex" role="dialog" aria-modal="true" aria-label={t('nav.menu')}>
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileDrawerOpen(false)}
            aria-hidden="true"
          />
          <div className="relative w-full max-w-xs bg-white h-full overflow-y-auto shadow-xl flex flex-col">
            <div className="flex items-center justify-between px-4 h-16 border-b border-[#E9E6E8]">
              <span className="font-editorial text-2xl font-semibold text-[#1D1D1F]">
                {t('brand.name')}
              </span>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label={t('nav.closeMenu')}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#1D1D1F]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="px-4 py-3 border-b border-[#E9E6E8] flex items-center justify-between">
              <span className="text-xs font-medium text-[#6C676B]">{t('nav.language')}</span>
              <LanguageSwitcher compact />
            </div>

            <nav className="flex-1 px-4 py-4 space-y-1">
              <button
                type="button"
                onClick={() => go('/')}
                className="w-full text-left py-3 px-2 rounded-lg text-sm font-medium text-[#1D1D1F] hover:bg-[#F8F7F6]"
              >
                {t('nav.home')}
              </button>

              {/* Products Accordion */}
              <div className="border-t border-[#E9E6E8]/70 pt-1">
                <button
                  type="button"
                  onClick={() => setMobileAccordion((v) => (v === 'products' ? null : 'products'))}
                  aria-expanded={mobileAccordion === 'products'}
                  className="w-full flex items-center justify-between py-3 px-2 rounded-lg text-sm font-medium text-[#1D1D1F]"
                >
                  <span>{t('nav.products')}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${mobileAccordion === 'products' ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                {mobileAccordion === 'products' && (
                  <div className="pl-3 pb-3 space-y-1">
                    <button
                      type="button"
                      onClick={() => go('/shop')}
                      className="block w-full text-left py-2 px-2 text-xs font-semibold text-[#A600A5]"
                    >
                      {t('nav.viewAllProducts')}
                    </button>
                    {CATEGORY_LIST.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => go(`/shop?category=${cat}`)}
                        className="block w-full text-left py-1.5 px-2 text-xs text-[#3F3B40]"
                      >
                        {t(`category.${cat}` as const)}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Brands Accordion */}
              <div className="border-t border-[#E9E6E8]/70 pt-1">
                <button
                  type="button"
                  onClick={() => setMobileAccordion((v) => (v === 'brands' ? null : 'brands'))}
                  aria-expanded={mobileAccordion === 'brands'}
                  className="w-full flex items-center justify-between py-3 px-2 rounded-lg text-sm font-medium text-[#1D1D1F]"
                >
                  <span>{t('nav.brands')}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${mobileAccordion === 'brands' ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                {mobileAccordion === 'brands' && (
                  <div className="pl-3 pb-3 space-y-1">
                    {BRANDS.map((brand) => (
                      <button
                        key={brand.id}
                        type="button"
                        onClick={() => go(`/shop?brand=${brand.id}`)}
                        className="block w-full text-left py-2 px-2 text-xs text-[#3F3B40]"
                      >
                        {brand.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Sale Accordion */}
              <div className="border-t border-[#E9E6E8]/70 pt-1">
                <button
                  type="button"
                  onClick={() => setMobileAccordion((v) => (v === 'sale' ? null : 'sale'))}
                  aria-expanded={mobileAccordion === 'sale'}
                  className="w-full flex items-center justify-between py-3 px-2 rounded-lg text-sm font-medium text-[#A600A5]"
                >
                  <span>{t('nav.sale')}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${mobileAccordion === 'sale' ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                {mobileAccordion === 'sale' && (
                  <div className="pl-3 pb-3 space-y-1">
                    <button
                      type="button"
                      onClick={() => go('/shop?sale=true')}
                      className="block w-full text-left py-2 px-2 text-xs font-semibold text-[#1D1D1F]"
                    >
                      {t('nav.viewAllSale')}
                    </button>
                    {(['shirts', 'dresses', 'handbags', 'shoes'] as CategoryKey[]).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => go(`/shop?sale=true&category=${cat}`)}
                        className="block w-full text-left py-1.5 px-2 text-xs text-[#3F3B40]"
                      >
                        {t(`category.${cat}` as const)}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-t border-[#E9E6E8]/70 pt-1">
                <button
                  type="button"
                  onClick={() => go('/contact')}
                  className="w-full text-left py-3 px-2 rounded-lg text-sm font-medium text-[#1D1D1F]"
                >
                  {t('nav.contact')}
                </button>
                <button
                  type="button"
                  onClick={() => go('/faq')}
                  className="w-full text-left py-3 px-2 rounded-lg text-sm font-medium text-[#1D1D1F]"
                >
                  {t('nav.faq')}
                </button>
              </div>
            </nav>

            <div className="p-4 border-t border-[#E9E6E8] bg-[#F8F7F6] space-y-2">
              <button
                type="button"
                onClick={handleProfileNav}
                className="w-full min-h-[44px] rounded-lg bg-[#1D1D1F] text-white text-xs font-medium flex items-center justify-center gap-2"
              >
                <User className="w-4 h-4" aria-hidden="true" />
                <span>{user ? t('nav.profile') : t('nav.login')}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
