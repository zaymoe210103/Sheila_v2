import React, { useState } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useAppState } from '../state/AppStateContext';

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();
  const { pushToast, setChatOpen } = useAppState();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('sizing');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [submittedDemo, setSubmittedDemo] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = t('validation.required');
    if (!email.trim()) errs.email = t('validation.required');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errs.email = t('validation.invalidEmail');
    if (!phone.trim()) errs.phone = t('validation.required');
    else if (phone.replace(/[^0-9]/g, '').length < 7) errs.phone = t('validation.invalidPhone');
    if (!message.trim()) errs.message = t('validation.required');

    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSubmittedDemo(true);
    }, 350);
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="max-w-2xl pb-8 border-b border-[#E9E6E8]">
        <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1D1D1F]">
          {t('contact.title')}
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#6C676B] leading-relaxed">
          {t('contact.subtitle')}
        </p>
      </div>

      {/* Contact Info Cards (All honest placeholders) */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: MapPin, label: t('contact.info.addressLabel'), value: t('contact.info.addressValue') },
          { icon: Phone, label: t('contact.info.phoneLabel'), value: t('contact.info.phoneValue') },
          { icon: Mail, label: t('contact.info.emailLabel'), value: t('contact.info.emailValue') },
          { icon: Clock, label: t('contact.info.hoursLabel'), value: t('contact.info.hoursValue') },
        ].map((card, idx) => {
          const Icon = card.icon;
          return (
            <div key={idx} className="p-5 rounded-xl bg-[#F8F7F6] border border-[#E9E6E8]">
              <Icon className="w-5 h-5 text-[#1D1D1F]" aria-hidden="true" />
              <h2 className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
                {card.label}
              </h2>
              <p className="mt-1.5 text-xs text-[#6C676B] leading-relaxed">{card.value}</p>
            </div>
          );
        })}
      </div>

      {/* Social Channels Placeholder Card */}
      <div className="mt-4 p-5 rounded-xl bg-white border border-[#E9E6E8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
            {t('contact.info.socialLabel')}
          </h2>
          <p className="mt-1 text-xs text-[#6C676B]">{t('contact.info.socialNote')}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {['Facebook', 'TikTok', 'Telegram'].map((platform) => (
            <button
              key={platform}
              type="button"
              onClick={() =>
                pushToast({ type: 'info', message: t('toast.placeholderSocial', { platform }) })
              }
              className="min-h-[38px] px-3.5 rounded-lg border border-[#E9E6E8] text-xs font-medium text-[#3F3B40] hover:border-[#1D1D1F] hover:text-[#1D1D1F] cursor-pointer"
            >
              {platform}
            </button>
          ))}
        </div>
      </div>

      {/* Form + Map & Immediate Help */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl border border-[#E9E6E8] bg-white">
          <h2 className="font-editorial text-2xl font-medium text-[#1D1D1F]">
            {t('contact.formTitle')}
          </h2>
          <p className="mt-2 p-3 rounded-lg bg-[#F8F7F6] border border-[#E9E6E8] text-xs text-[#6C676B]">
            {t('demo.contactNotice')}
          </p>

          {submittedDemo ? (
            <div className="mt-6 p-5 rounded-xl bg-[#F8F7F6] border border-[#05A652]/40">
              <h3 className="text-sm font-semibold text-[#047A3C]">{t('contact.form.successTitle')}</h3>
              <p className="mt-1.5 text-xs text-[#3F3B40] leading-relaxed">{t('demo.contactNotice')}</p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedDemo(false);
                  setName('');
                  setEmail('');
                  setPhone('');
                  setMessage('');
                }}
                className="mt-4 min-h-[40px] px-4 rounded-lg bg-[#1D1D1F] text-white text-xs font-medium cursor-pointer"
              >
                {t('common.back')}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ct-name" className="block text-xs font-medium text-[#3F3B40] mb-1">
                    {t('contact.form.name')}
                  </label>
                  <input
                    id="ct-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg border border-[#E9E6E8] text-sm"
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="ct-email" className="block text-xs font-medium text-[#3F3B40] mb-1">
                    {t('contact.form.email')}
                  </label>
                  <input
                    id="ct-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg border border-[#E9E6E8] text-sm"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ct-phone" className="block text-xs font-medium text-[#3F3B40] mb-1">
                    {t('contact.form.phone')}
                  </label>
                  <input
                    id="ct-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg border border-[#E9E6E8] text-sm"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                </div>
                <div>
                  <label htmlFor="ct-subject" className="block text-xs font-medium text-[#3F3B40] mb-1">
                    {t('contact.form.subject')}
                  </label>
                  <select
                    id="ct-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg border border-[#E9E6E8] bg-white text-sm"
                  >
                    <option value="sizing">{t('contact.form.subject.sizing')}</option>
                    <option value="product">{t('contact.form.subject.product')}</option>
                    <option value="order">{t('contact.form.subject.order')}</option>
                    <option value="returns">{t('contact.form.subject.returns')}</option>
                    <option value="other">{t('contact.form.subject.other')}</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="ct-message" className="block text-xs font-medium text-[#3F3B40] mb-1">
                  {t('contact.form.message')}
                </label>
                <textarea
                  id="ct-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-3 rounded-lg border border-[#E9E6E8] text-sm"
                />
                {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={sending}
                className="min-h-[46px] px-6 rounded-lg bg-[#1D1D1F] text-white text-sm font-medium hover:bg-[#333338] disabled:opacity-60 cursor-pointer"
              >
                {sending ? t('contact.form.sending') : t('contact.form.submit')}
              </button>
            </form>
          )}
        </div>

        {/* Right: Map Placeholder & Need Immediate Help */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-xl bg-[#F8F7F6] border border-[#E9E6E8]">
            <h2 className="text-sm font-semibold text-[#1D1D1F]">{t('contact.mapTitle')}</h2>
            <div className="mt-4 aspect-[16/10] rounded-lg border border-dashed border-[#C7C1C5] bg-[#F5F1EC] flex flex-col items-center justify-center p-6 text-center">
              <MapPin className="w-7 h-7 text-[#6C676B]" aria-hidden="true" />
              <p className="mt-2.5 text-xs text-[#3F3B40] leading-relaxed max-w-xs">
                {t('contact.mapPlaceholder')}
              </p>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-white border border-[#E9E6E8] space-y-3">
            <h2 className="text-base font-semibold text-[#1D1D1F]">{t('contact.immediate.title')}</h2>
            <p className="text-xs text-[#6C676B] leading-relaxed">{t('contact.immediate.desc')}</p>
            <div className="pt-2 space-y-2">
              <button
                type="button"
                disabled
                className="w-full min-h-[42px] px-4 rounded-lg border border-[#E9E6E8] bg-[#F8F7F6] text-xs text-[#6C676B] text-left flex items-center gap-2 cursor-not-allowed"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{t('contact.immediate.call')}</span>
              </button>
              <button
                type="button"
                disabled
                className="w-full min-h-[42px] px-4 rounded-lg border border-[#E9E6E8] bg-[#F8F7F6] text-xs text-[#6C676B] text-left flex items-center gap-2 cursor-not-allowed"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{t('contact.immediate.email')}</span>
              </button>
              <button
                type="button"
                onClick={() => setChatOpen(true)}
                className="w-full min-h-[44px] px-4 rounded-lg bg-[#1D1D1F] text-white text-xs font-medium flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t('contact.immediate.chat')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
