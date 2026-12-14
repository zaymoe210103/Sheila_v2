import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useAppState } from '../state/AppStateContext';

interface AuthPagesProps {
  mode: 'login' | 'register' | 'forgot';
}

export const AuthPages: React.FC<AuthPagesProps> = ({ mode }) => {
  const { t } = useLanguage();
  const { user, pendingAction, navigate, loginDemo, registerDemo } = useAppState();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [resetSubmittedEmail, setResetSubmittedEmail] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Redirect authenticated users away from login/register
  useEffect(() => {
    if (user && (mode === 'login' || mode === 'register')) {
      navigate('/profile', { replace: true });
    }
  }, [user, mode, navigate]);

  const validateEmail = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (mode === 'register' && !fullName.trim()) {
      nextErrors.fullName = t('validation.required');
    }

    if (!email.trim()) {
      nextErrors.email = t('validation.required');
    } else if (!validateEmail(email)) {
      nextErrors.email = t('validation.invalidEmail');
    }

    if (mode !== 'forgot') {
      if (!password) {
        nextErrors.password = t('validation.required');
      } else if (password.length < 6) {
        nextErrors.password = t('validation.passwordLength');
      }
    }

    if (mode === 'register') {
      if (!confirmPassword) {
        nextErrors.confirmPassword = t('validation.required');
      } else if (confirmPassword !== password) {
        nextErrors.confirmPassword = t('validation.passwordMismatch');
      }
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      if (mode === 'login') {
        loginDemo(email);
      } else if (mode === 'register') {
        registerDemo(fullName, email);
      } else {
        setResetSubmittedEmail(email.trim());
      }
    }, 280);
  };

  const redirectMessage =
    pendingAction?.type === 'checkout'
      ? t('auth.redirectNotice.checkout')
      : pendingAction?.type === 'wishlist'
        ? t('auth.redirectNotice.wishlist')
        : pendingAction?.type === 'navigate'
          ? t('auth.redirectNotice.profile')
          : null;

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="max-w-md mx-auto">
        <div className="p-6 sm:p-8 rounded-xl bg-white border border-[#E9E6E8]">
          <div className="flex items-center gap-2 text-xs font-medium text-[#6C676B] mb-2">
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('demo.badge')}</span>
          </div>

          <h1 className="font-editorial text-3xl font-medium text-[#1D1D1F]">
            {mode === 'login'
              ? t('auth.loginTitle')
              : mode === 'register'
                ? t('auth.registerTitle')
                : t('auth.forgotTitle')}
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-[#6C676B] leading-relaxed">
            {mode === 'login'
              ? t('auth.loginSubtitle')
              : mode === 'register'
                ? t('auth.registerSubtitle')
                : t('auth.forgotSubtitle')}
          </p>

          {redirectMessage && (
            <div className="mt-4 p-3 rounded-lg bg-[#F5F1EC] border border-[#E9E6E8] text-xs text-[#1D1D1F] leading-relaxed">
              {redirectMessage}
            </div>
          )}

          <p className="mt-4 p-3 rounded-lg bg-[#F8F7F6] border border-[#E9E6E8] text-[11px] text-[#6C676B] leading-relaxed">
            {t('demo.authNotice')}
          </p>

          {mode === 'forgot' && resetSubmittedEmail ? (
            <div className="mt-6 p-4 rounded-lg bg-[#F8F7F6] border border-[#E9E6E8]">
              <h2 className="text-sm font-semibold text-[#047A3C]">{t('auth.resetSuccessTitle')}</h2>
              <p className="mt-1.5 text-xs text-[#3F3B40] leading-relaxed">
                {t('auth.resetSuccessBody', { email: resetSubmittedEmail })}
              </p>
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="mt-4 w-full min-h-[44px] rounded-lg bg-[#1D1D1F] text-white text-xs font-medium cursor-pointer"
              >
                {t('auth.backToLogin')}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              {mode === 'register' && (
                <div>
                  <label htmlFor="auth-fullname" className="block text-xs font-medium text-[#3F3B40] mb-1.5">
                    {t('auth.fullName')}
                  </label>
                  <input
                    id="auth-fullname"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    aria-invalid={!!errors.fullName}
                    className="w-full h-11 px-3 rounded-lg border border-[#E9E6E8] text-sm focus:border-[#1D1D1F]"
                  />
                  {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
                </div>
              )}

              <div>
                <label htmlFor="auth-email" className="block text-xs font-medium text-[#3F3B40] mb-1.5">
                  {t('auth.email')}
                </label>
                <input
                  id="auth-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={!!errors.email}
                  className="w-full h-11 px-3 rounded-lg border border-[#E9E6E8] text-sm focus:border-[#1D1D1F]"
                />
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
              </div>

              {mode !== 'forgot' && (
                <div>
                  <label htmlFor="auth-password" className="block text-xs font-medium text-[#3F3B40] mb-1.5">
                    {t('auth.password')}
                  </label>
                  <div className="relative">
                    <input
                      id="auth-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      aria-invalid={!!errors.password}
                      className="w-full h-11 pl-3 pr-11 rounded-lg border border-[#E9E6E8] text-sm focus:border-[#1D1D1F]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? t('auth.hidePassword') : t('auth.showPassword')}
                      className="absolute right-1 top-1 w-9 h-9 flex items-center justify-center text-[#6C676B] hover:text-[#1D1D1F] cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
                </div>
              )}

              {mode === 'register' && (
                <div>
                  <label htmlFor="auth-confirm-password" className="block text-xs font-medium text-[#3F3B40] mb-1.5">
                    {t('auth.confirmPassword')}
                  </label>
                  <input
                    id="auth-confirm-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    aria-invalid={!!errors.confirmPassword}
                    className="w-full h-11 px-3 rounded-lg border border-[#E9E6E8] text-sm focus:border-[#1D1D1F]"
                  />
                  {errors.confirmPassword && (
                    <p className="mt-1 text-xs text-red-600">{errors.confirmPassword}</p>
                  )}
                </div>
              )}

              {mode === 'login' && (
                <div className="flex items-center justify-between gap-2 text-xs">
                  <label className="flex items-center gap-2 text-[#3F3B40] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 accent-[#1D1D1F]"
                    />
                    <span>{t('auth.rememberMe')}</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => navigate('/forgot-password')}
                    className="text-[#A600A5] hover:underline cursor-pointer"
                  >
                    {t('auth.forgotLink')}
                  </button>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[46px] rounded-lg bg-[#1D1D1F] text-white text-sm font-medium hover:bg-[#333338] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {submitting
                  ? t('common.loading')
                  : mode === 'login'
                    ? t('auth.login')
                    : mode === 'register'
                      ? t('auth.register')
                      : t('auth.submitReset')}
              </button>

              {mode === 'login' && (
                <button
                  type="button"
                  onClick={() => {
                    setEmail('maythu.demo@sheila.example');
                    setPassword('sheila-demo-2026');
                    setErrors({});
                  }}
                  className="w-full min-h-[42px] rounded-lg border border-[#E9E6E8] text-xs font-medium text-[#3F3B40] hover:border-[#1D1D1F] hover:text-[#1D1D1F] transition-colors cursor-pointer"
                >
                  {t('auth.demoQuickFill')}
                </button>
              )}
            </form>
          )}

          <div className="mt-6 pt-5 border-t border-[#E9E6E8] text-center text-xs text-[#6C676B]">
            {mode === 'login' && (
              <p>
                {t('auth.noAccount')}{' '}
                <button
                  type="button"
                  onClick={() => navigate('/register')}
                  className="font-semibold text-[#1D1D1F] hover:underline cursor-pointer"
                >
                  {t('auth.createOne')}
                </button>
              </p>
            )}
            {mode === 'register' && (
              <p>
                {t('auth.hasAccount')}{' '}
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="font-semibold text-[#1D1D1F] hover:underline cursor-pointer"
                >
                  {t('auth.signInInstead')}
                </button>
              </p>
            )}
            {mode === 'forgot' && !resetSubmittedEmail && (
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="font-semibold text-[#1D1D1F] hover:underline cursor-pointer"
              >
                {t('auth.backToLogin')}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
