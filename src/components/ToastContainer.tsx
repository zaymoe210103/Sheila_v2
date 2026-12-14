import React from 'react';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useAppState } from '../state/AppStateContext';
import { useLanguage } from '../i18n/LanguageContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useAppState();
  const { t } = useLanguage();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-20 right-4 left-4 sm:left-auto sm:w-96 z-50 flex flex-col gap-2 pointer-events-none"
      aria-live="polite"
      aria-atomic="true"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.type === 'success' ? CheckCircle2 : toast.type === 'error' ? AlertCircle : Info;
        const iconColor =
          toast.type === 'success'
            ? 'text-[#047A3C]'
            : toast.type === 'error'
              ? 'text-red-600'
              : 'text-[#1D1D1F]';

        return (
          <div
            key={toast.id}
            role="status"
            className="pointer-events-auto flex items-start gap-3 bg-white border border-[#E9E6E8] rounded-xl px-4 py-3 shadow-lg text-sm text-[#1D1D1F]"
          >
            <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${iconColor}`} aria-hidden="true" />
            <div className="flex-1 min-w-0 leading-relaxed">{toast.message}</div>
            {toast.actionLabel && toast.onAction && (
              <button
                type="button"
                onClick={() => {
                  toast.onAction?.();
                  dismissToast(toast.id);
                }}
                className="text-xs font-semibold text-[#A600A5] hover:underline whitespace-nowrap shrink-0 py-0.5 cursor-pointer"
              >
                {toast.actionLabel}
              </button>
            )}
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label={t('common.close')}
              className="text-[#6C676B] hover:text-[#1D1D1F] p-0.5 shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
