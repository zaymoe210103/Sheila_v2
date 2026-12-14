import React from 'react';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { AppStateProvider, useAppState } from './state/AppStateContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { QuickAddSheet } from './components/QuickAddSheet';
import { SupportChatWidget } from './components/SupportChatWidget';
import { ToastContainer } from './components/ToastContainer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { AuthPages } from './pages/AuthPages';
import { ProfilePage } from './pages/ProfilePage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';

const NotFoundPage: React.FC = () => {
  const { t } = useLanguage();
  const { navigate } = useAppState();
  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <h1 className="font-editorial text-4xl font-medium text-[#1D1D1F]">{t('notFound.title')}</h1>
      <p className="mt-2 text-sm text-[#6C676B]">{t('notFound.desc')}</p>
      <button
        type="button"
        onClick={() => navigate('/')}
        className="mt-6 min-h-[44px] px-6 rounded-lg bg-[#1D1D1F] text-white text-xs font-medium cursor-pointer"
      >
        {t('common.backToHome')}
      </button>
    </div>
  );
};

const AppShell: React.FC = () => {
  const { t } = useLanguage();
  const { pathname } = useAppState();

  const renderPage = () => {
    if (pathname === '/' || pathname === '') return <HomePage />;
    if (pathname === '/shop') return <ShopPage />;
    if (pathname.startsWith('/products/')) {
      const slug = decodeURIComponent(pathname.replace('/products/', '').split('/')[0] || '');
      return <ProductDetailPage slug={slug} />;
    }
    if (pathname === '/contact') return <ContactPage />;
    if (pathname === '/faq') return <FaqPage />;
    if (pathname === '/login') return <AuthPages mode="login" />;
    if (pathname === '/register') return <AuthPages mode="register" />;
    if (pathname === '/forgot-password') return <AuthPages mode="forgot" />;
    if (pathname === '/cart') return <CartPage />;
    if (pathname === '/checkout') return <CheckoutPage />;
    if (pathname === '/order-confirmation') return <OrderConfirmationPage />;
    if (pathname === '/profile') return <ProfilePage initialTab="info" />;
    if (pathname === '/profile/addresses') return <ProfilePage initialTab="addresses" />;
    if (pathname === '/profile/wishlist') return <ProfilePage initialTab="wishlist" />;
    if (pathname === '/profile/security') return <ProfilePage initialTab="security" />;
    return <NotFoundPage />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1D1D1F]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#1D1D1F] focus:text-white focus:rounded-lg focus:text-xs"
      >
        {t('a11y.skipToContent')}
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <Footer />
      <QuickAddSheet />
      <SupportChatWidget />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <AppStateProvider>
        <AppShell />
      </AppStateProvider>
    </LanguageProvider>
  );
}
