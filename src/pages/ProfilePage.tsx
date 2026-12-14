import React, { useEffect, useMemo, useState } from 'react';
import { Camera, Heart, KeyRound, LogOut, MapPin, User as UserIcon } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import { useAppState } from '../state/AppStateContext';
import { AddressManager } from '../components/AddressManager';
import { ProductCard } from '../components/ProductCard';

interface ProfilePageProps {
  initialTab?: 'info' | 'addresses' | 'wishlist' | 'security';
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ initialTab = 'info' }) => {
  const { t } = useLanguage();
  const {
    user,
    pathname,
    navigate,
    setPendingAction,
    logoutDemo,
    updateProfileDemo,
    wishlist,
    toggleWishlist,
    pushToast,
  } = useAppState();

  const activeTab = useMemo(() => {
    if (pathname === '/profile/wishlist') return 'wishlist';
    if (pathname === '/profile/addresses') return 'addresses';
    if (pathname === '/profile/security') return 'security';
    return initialTab;
  }, [initialTab, pathname]);

  // Auth Guard
  useEffect(() => {
    if (!user) {
      setPendingAction({ type: 'navigate', path: pathname });
      navigate('/login', { replace: true });
    }
  }, [user, pathname, navigate, setPendingAction]);

  // Profile Edit State
  const [editingInfo, setEditingInfo] = useState(false);
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [infoErrors, setInfoErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (user) {
      setFullName(user.fullName);
      setEmail(user.email);
    }
  }, [user]);

  // Password Change State
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [pwErrors, setPwErrors] = useState<Record<string, string>>({});
  const [pwSuccess, setPwSuccess] = useState(false);

  if (!user) return null;

  const wishlistProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = t('validation.required');
    if (!email.trim()) errs.email = t('validation.required');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errs.email = t('validation.invalidEmail');

    setInfoErrors(errs);
    if (Object.keys(errs).length > 0) return;

    updateProfileDemo({ fullName: fullName.trim(), email: email.trim() });
    setEditingInfo(false);
    pushToast({ type: 'success', message: t('profile.saveSuccess') });
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateProfileDemo({ avatarImage: reader.result });
        pushToast({ type: 'success', message: t('profile.saveSuccess') });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!currentPw) errs.currentPw = t('validation.required');
    if (!newPw) errs.newPw = t('validation.required');
    else if (newPw.length < 6) errs.newPw = t('validation.passwordLength');
    if (!confirmPw) errs.confirmPw = t('validation.required');
    else if (confirmPw !== newPw) errs.confirmPw = t('validation.passwordMismatch');

    setPwErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setCurrentPw('');
    setNewPw('');
    setConfirmPw('');
    setPwSuccess(true);
    pushToast({ type: 'success', message: t('profile.passwordUpdated') });
  };

  const tabs: Array<{ id: 'info' | 'addresses' | 'wishlist' | 'security'; label: string; path: string; icon: React.ReactNode }> = [
    { id: 'info', label: t('profile.tab.info'), path: '/profile', icon: <UserIcon className="w-4 h-4" /> },
    { id: 'addresses', label: t('profile.tab.addresses'), path: '/profile/addresses', icon: <MapPin className="w-4 h-4" /> },
    { id: 'wishlist', label: t('profile.tab.wishlist'), path: '/profile/wishlist', icon: <Heart className="w-4 h-4" /> },
    { id: 'security', label: t('profile.tab.security'), path: '/profile/security', icon: <KeyRound className="w-4 h-4" /> },
  ];

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E9E6E8]">
        <div>
          <p className="text-xs text-[#6C676B]">{t('profile.title')}</p>
          <h1 className="mt-1 font-editorial text-3xl sm:text-4xl font-medium text-[#1D1D1F]">
            {t('profile.welcome', { name: user.fullName })}
          </h1>
        </div>
        <button
          type="button"
          onClick={logoutDemo}
          className="min-h-[42px] px-4 py-2 rounded-lg border border-[#E9E6E8] text-xs font-medium text-[#3F3B40] hover:border-[#1D1D1F] hover:text-[#1D1D1F] inline-flex items-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          <LogOut className="w-4 h-4" aria-hidden="true" />
          <span>{t('nav.logout')}</span>
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar / Mobile Tabs */}
        <aside className="lg:col-span-3">
          <nav className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0" aria-label={t('profile.title')}>
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => navigate(tab.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`min-h-[44px] px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium flex items-center gap-2.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1D1D1F] text-white'
                      : 'bg-[#F8F7F6] text-[#3F3B40] hover:text-[#1D1D1F] border border-[#E9E6E8]'
                  }`}
                >
                  <span aria-hidden="true">{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9">
          {activeTab === 'info' && (
            <div className="p-6 sm:p-8 rounded-xl border border-[#E9E6E8] bg-white">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E9E6E8]">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden border border-[#E9E6E8] bg-[#E9DFCE] flex items-center justify-center text-lg font-semibold text-[#1D1D1F] shrink-0">
                    {user.avatarImage ? (
                      <img src={user.avatarImage} alt={user.fullName} className="w-full h-full object-cover" />
                    ) : (
                      user.avatarInitials
                    )}
                  </div>
                  <div>
                    <p className="text-base font-semibold text-[#1D1D1F]">{user.fullName}</p>
                    <p className="text-xs text-[#6C676B]">{user.email}</p>
                    <div className="mt-2 flex items-center gap-3">
                      <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A600A5] hover:underline cursor-pointer">
                        <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t('profile.avatarUpload')}</span>
                        <input type="file" accept="image/*" onChange={handleAvatarUpload} className="sr-only" />
                      </label>
                      {user.avatarImage && (
                        <button
                          type="button"
                          onClick={() => updateProfileDemo({ avatarImage: undefined })}
                          className="text-xs text-[#6C676B] hover:text-[#1D1D1F] cursor-pointer"
                        >
                          {t('profile.avatarReset')}
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {!editingInfo && (
                  <button
                    type="button"
                    onClick={() => setEditingInfo(true)}
                    className="min-h-[40px] px-4 rounded-lg border border-[#1D1D1F] text-xs font-medium text-[#1D1D1F] hover:bg-[#1D1D1F] hover:text-white transition-colors self-start sm:self-auto cursor-pointer"
                  >
                    {t('common.edit')}
                  </button>
                )}
              </div>

              <p className="mt-4 text-xs text-[#6C676B]">{t('demo.profileNotice')}</p>

              {editingInfo ? (
                <form onSubmit={handleSaveProfile} noValidate className="mt-5 space-y-4 max-w-md">
                  <div>
                    <label htmlFor="prof-name" className="block text-xs font-medium text-[#3F3B40] mb-1">
                      {t('auth.fullName')}
                    </label>
                    <input
                      id="prof-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-[#E9E6E8] text-sm"
                    />
                    {infoErrors.fullName && <p className="mt-1 text-xs text-red-600">{infoErrors.fullName}</p>}
                  </div>
                  <div>
                    <label htmlFor="prof-email" className="block text-xs font-medium text-[#3F3B40] mb-1">
                      {t('auth.email')}
                    </label>
                    <input
                      id="prof-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-[#E9E6E8] text-sm"
                    />
                    {infoErrors.email && <p className="mt-1 text-xs text-red-600">{infoErrors.email}</p>}
                  </div>
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="submit"
                      className="min-h-[42px] px-5 rounded-lg bg-[#1D1D1F] text-white text-xs font-medium cursor-pointer"
                    >
                      {t('common.save')}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingInfo(false);
                        setFullName(user.fullName);
                        setEmail(user.email);
                        setInfoErrors({});
                      }}
                      className="min-h-[42px] px-4 rounded-lg border border-[#E9E6E8] text-xs font-medium text-[#3F3B40] cursor-pointer"
                    >
                      {t('common.cancel')}
                    </button>
                  </div>
                </form>
              ) : (
                <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="p-4 rounded-lg bg-[#F8F7F6]">
                    <dt className="text-xs text-[#6C676B]">{t('auth.fullName')}</dt>
                    <dd className="mt-1 font-medium text-[#1D1D1F]">{user.fullName}</dd>
                  </div>
                  <div className="p-4 rounded-lg bg-[#F8F7F6]">
                    <dt className="text-xs text-[#6C676B]">{t('auth.email')}</dt>
                    <dd className="mt-1 font-medium text-[#1D1D1F]">{user.email}</dd>
                  </div>
                </dl>
              )}
            </div>
          )}

          {activeTab === 'addresses' && (
            <div className="p-6 sm:p-8 rounded-xl border border-[#E9E6E8] bg-white">
              <AddressManager />
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div className="p-6 sm:p-8 rounded-xl border border-[#E9E6E8] bg-white">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#E9E6E8]">
                <h2 className="text-lg font-semibold text-[#1D1D1F]">{t('wishlist.title')}</h2>
                <span className="text-xs text-[#6C676B] tabular-nums">
                  {t('wishlist.count', { count: wishlistProducts.length })}
                </span>
              </div>

              {wishlistProducts.length === 0 ? (
                <div className="py-12 text-center">
                  <Heart className="w-8 h-8 text-[#6C676B] mx-auto" aria-hidden="true" />
                  <h3 className="mt-3 font-editorial text-2xl font-medium text-[#1D1D1F]">
                    {t('wishlist.emptyTitle')}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#6C676B] max-w-md mx-auto">
                    {t('wishlist.emptyDesc')}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('/shop')}
                    className="mt-5 min-h-[44px] px-6 rounded-lg bg-[#1D1D1F] text-white text-xs font-medium cursor-pointer"
                  >
                    {t('wishlist.exploreCta')}
                  </button>
                </div>
              ) : (
                <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
                  {wishlistProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onRemoveWishlist={(id) => toggleWishlist(id)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'security' && (
            <div className="p-6 sm:p-8 rounded-xl border border-[#E9E6E8] bg-white">
              <h2 className="text-lg font-semibold text-[#1D1D1F]">{t('profile.tab.security')}</h2>
              <p className="mt-1 text-xs text-[#6C676B]">{t('demo.authNotice')}</p>

              {pwSuccess && (
                <p className="mt-4 p-3 rounded-lg bg-[#F8F7F6] border border-[#05A652]/40 text-xs text-[#047A3C]">
                  {t('profile.passwordUpdated')}
                </p>
              )}

              <form onSubmit={handleChangePassword} noValidate className="mt-5 space-y-4 max-w-md">
                <div>
                  <label htmlFor="pw-current" className="block text-xs font-medium text-[#3F3B40] mb-1">
                    {t('profile.currentPassword')}
                  </label>
                  <input
                    id="pw-current"
                    type="password"
                    value={currentPw}
                    onChange={(e) => setCurrentPw(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-[#E9E6E8] text-sm"
                  />
                  {pwErrors.currentPw && <p className="mt-1 text-xs text-red-600">{pwErrors.currentPw}</p>}
                </div>
                <div>
                  <label htmlFor="pw-new" className="block text-xs font-medium text-[#3F3B40] mb-1">
                    {t('profile.newPassword')}
                  </label>
                  <input
                    id="pw-new"
                    type="password"
                    value={newPw}
                    onChange={(e) => setNewPw(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-[#E9E6E8] text-sm"
                  />
                  {pwErrors.newPw && <p className="mt-1 text-xs text-red-600">{pwErrors.newPw}</p>}
                </div>
                <div>
                  <label htmlFor="pw-confirm" className="block text-xs font-medium text-[#3F3B40] mb-1">
                    {t('profile.confirmNewPassword')}
                  </label>
                  <input
                    id="pw-confirm"
                    type="password"
                    value={confirmPw}
                    onChange={(e) => setConfirmPw(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-[#E9E6E8] text-sm"
                  />
                  {pwErrors.confirmPw && <p className="mt-1 text-xs text-red-600">{pwErrors.confirmPw}</p>}
                </div>
                <button
                  type="submit"
                  className="min-h-[44px] px-5 rounded-lg bg-[#1D1D1F] text-white text-xs font-medium cursor-pointer"
                >
                  {t('common.save')}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
