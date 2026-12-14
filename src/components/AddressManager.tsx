import React, { useState } from 'react';
import { Check, Edit2, MapPin, Plus, Trash2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useAppState } from '../state/AppStateContext';
import type { Address } from '../types';

interface AddressManagerProps {
  selectable?: boolean;
  selectedId?: string | null;
  onSelect?: (id: string) => void;
}

export const AddressManager: React.FC<AddressManagerProps> = ({
  selectable = false,
  selectedId,
  onSelect,
}) => {
  const { t } = useLanguage();
  const { addresses, addAddress, updateAddress, deleteAddress, setDefaultAddress } = useAppState();

  const [formMode, setFormMode] = useState<'closed' | 'add' | 'edit'>('closed');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Address | null>(null);

  const [recipientName, setRecipientName] = useState('');
  const [detailedAddress, setDetailedAddress] = useState('');
  const [phonePrimary, setPhonePrimary] = useState('');
  const [phoneSecondary, setPhoneSecondary] = useState('');
  const [isDefault, setIsDefault] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const atMaxLimit = addresses.length >= 3;

  const openAdd = () => {
    if (atMaxLimit) return;
    setFormMode('add');
    setEditingId(null);
    setRecipientName('');
    setDetailedAddress('');
    setPhonePrimary('');
    setPhoneSecondary('');
    setIsDefault(addresses.length === 0);
    setErrors({});
  };

  const openEdit = (addr: Address) => {
    setFormMode('edit');
    setEditingId(addr.id);
    setRecipientName(addr.recipientName);
    setDetailedAddress(addr.detailedAddress);
    setPhonePrimary(addr.phonePrimary);
    setPhoneSecondary(addr.phoneSecondary);
    setIsDefault(addr.isDefault);
    setErrors({});
  };

  const validatePhone = (val: string) => val.replace(/[^0-9]/g, '').length >= 7;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!recipientName.trim()) nextErrors.recipientName = t('validation.required');
    if (!detailedAddress.trim()) nextErrors.detailedAddress = t('validation.required');
    if (!phonePrimary.trim()) nextErrors.phonePrimary = t('validation.required');
    else if (!validatePhone(phonePrimary)) nextErrors.phonePrimary = t('validation.invalidPhone');

    if (phoneSecondary.trim() && !validatePhone(phoneSecondary)) {
      nextErrors.phoneSecondary = t('validation.invalidPhone');
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const payload = {
      recipientName: recipientName.trim(),
      detailedAddress: detailedAddress.trim(),
      phonePrimary: phonePrimary.trim(),
      phoneSecondary: phoneSecondary.trim(),
      isDefault,
    };

    if (formMode === 'add') {
      const res = addAddress(payload);
      if (res.ok) setFormMode('closed');
    } else if (formMode === 'edit' && editingId) {
      updateAddress(editingId, payload);
      setFormMode('closed');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-[#1D1D1F]">{t('address.title')}</h2>
          <p className="text-xs text-[#6C676B] tabular-nums">
            {t('address.countLimit', { count: addresses.length })}
          </p>
        </div>

        <button
          type="button"
          onClick={openAdd}
          disabled={atMaxLimit}
          className="min-h-[42px] px-4 py-2 rounded-lg bg-[#1D1D1F] text-white text-xs font-medium hover:bg-[#333338] disabled:bg-[#D4D0D3] disabled:cursor-not-allowed inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>{t('address.addNew')}</span>
        </button>
      </div>

      {atMaxLimit && (
        <p className="p-3 rounded-lg bg-[#F8F7F6] border border-[#E9E6E8] text-xs text-[#6C676B]">
          {t('address.maxLimitReached')}
        </p>
      )}

      {/* Address Form */}
      {formMode !== 'closed' && (
        <form
          onSubmit={handleSave}
          noValidate
          className="p-5 rounded-xl bg-[#F8F7F6] border border-[#E9E6E8] space-y-4"
        >
          <h3 className="text-sm font-semibold text-[#1D1D1F]">
            {formMode === 'add' ? t('address.addNew') : t('address.editTitle')}
          </h3>

          <div>
            <label htmlFor="addr-name" className="block text-xs font-medium text-[#3F3B40] mb-1">
              {t('address.recipientName')}
            </label>
            <input
              id="addr-name"
              type="text"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-[#E9E6E8] bg-white text-sm"
            />
            {errors.recipientName && <p className="mt-1 text-xs text-red-600">{errors.recipientName}</p>}
          </div>

          <div>
            <label htmlFor="addr-detail" className="block text-xs font-medium text-[#3F3B40] mb-1">
              {t('address.detailedAddress')}
            </label>
            <textarea
              id="addr-detail"
              rows={2}
              value={detailedAddress}
              onChange={(e) => setDetailedAddress(e.target.value)}
              className="w-full p-3 rounded-lg border border-[#E9E6E8] bg-white text-sm"
            />
            {errors.detailedAddress && (
              <p className="mt-1 text-xs text-red-600">{errors.detailedAddress}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="addr-phone1" className="block text-xs font-medium text-[#3F3B40] mb-1">
                {t('address.phonePrimary')}
              </label>
              <input
                id="addr-phone1"
                type="tel"
                value={phonePrimary}
                onChange={(e) => setPhonePrimary(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-[#E9E6E8] bg-white text-sm"
              />
              {errors.phonePrimary && <p className="mt-1 text-xs text-red-600">{errors.phonePrimary}</p>}
            </div>

            <div>
              <label htmlFor="addr-phone2" className="block text-xs font-medium text-[#3F3B40] mb-1">
                {t('address.phoneSecondary')}
              </label>
              <input
                id="addr-phone2"
                type="tel"
                value={phoneSecondary}
                onChange={(e) => setPhoneSecondary(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-[#E9E6E8] bg-white text-sm"
              />
              {errors.phoneSecondary && (
                <p className="mt-1 text-xs text-red-600">{errors.phoneSecondary}</p>
              )}
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs text-[#3F3B40] cursor-pointer">
            <input
              type="checkbox"
              checked={isDefault}
              onChange={(e) => setIsDefault(e.target.checked)}
              className="w-4 h-4 accent-[#1D1D1F]"
            />
            <span>{t('address.makeDefaultCheckbox')}</span>
          </label>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="min-h-[42px] px-5 rounded-lg bg-[#1D1D1F] text-white text-xs font-medium cursor-pointer"
            >
              {t('common.save')}
            </button>
            <button
              type="button"
              onClick={() => setFormMode('closed')}
              className="min-h-[42px] px-4 rounded-lg border border-[#E9E6E8] bg-white text-xs font-medium text-[#3F3B40] cursor-pointer"
            >
              {t('common.cancel')}
            </button>
          </div>
        </form>
      )}

      {/* Address List */}
      {addresses.length === 0 ? (
        <div className="p-8 rounded-xl bg-[#F8F7F6] border border-[#E9E6E8] text-center">
          <MapPin className="w-6 h-6 text-[#6C676B] mx-auto" aria-hidden="true" />
          <h3 className="mt-2 text-sm font-semibold text-[#1D1D1F]">{t('address.emptyTitle')}</h3>
          <p className="mt-1 text-xs text-[#6C676B]">{t('address.emptyDesc')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((addr) => {
            const isSelected = selectable && selectedId === addr.id;
            return (
              <div
                key={addr.id}
                onClick={selectable && onSelect ? () => onSelect(addr.id) : undefined}
                className={`p-4 sm:p-5 rounded-xl border transition-colors ${
                  isSelected
                    ? 'border-[#1D1D1F] bg-[#F8F7F6] ring-1 ring-[#1D1D1F]'
                    : 'border-[#E9E6E8] bg-white'
                } ${selectable ? 'cursor-pointer' : ''}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#1D1D1F]">{addr.recipientName}</p>
                    {addr.isDefault && (
                      <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#047A3C]">
                        <Check className="w-3 h-3" aria-hidden="true" />
                        <span>{t('address.defaultBadge')}</span>
                      </span>
                    )}
                  </div>
                  {selectable && (
                    <input
                      type="radio"
                      name="checkout-address"
                      checked={isSelected}
                      onChange={() => onSelect?.(addr.id)}
                      aria-label={addr.recipientName}
                      className="w-4 h-4 accent-[#1D1D1F] mt-1"
                    />
                  )}
                </div>

                <p className="mt-2.5 text-xs text-[#3F3B40] leading-relaxed">{addr.detailedAddress}</p>
                <div className="mt-2 text-xs text-[#6C676B] space-y-0.5 tabular-nums">
                  <p>{addr.phonePrimary}</p>
                  {addr.phoneSecondary && <p>{addr.phoneSecondary}</p>}
                </div>

                <div
                  className="mt-4 pt-3 border-t border-[#E9E6E8] flex flex-wrap items-center gap-3 text-xs"
                  onClick={(e) => e.stopPropagation()}
                >
                  {!addr.isDefault && (
                    <button
                      type="button"
                      onClick={() => setDefaultAddress(addr.id)}
                      className="font-medium text-[#1D1D1F] hover:underline cursor-pointer"
                    >
                      {t('address.setAsDefault')}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => openEdit(addr)}
                    className="inline-flex items-center gap-1 text-[#3F3B40] hover:text-[#1D1D1F] cursor-pointer"
                  >
                    <Edit2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t('common.edit')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(addr)}
                    className="inline-flex items-center gap-1 text-red-600 hover:underline cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t('common.delete')}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            className="max-w-sm w-full bg-white rounded-xl border border-[#E9E6E8] p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-semibold text-[#1D1D1F]">{t('address.deleteConfirmTitle')}</h3>
            <p className="mt-2 text-xs sm:text-sm text-[#3F3B40] leading-relaxed">
              {t('address.deleteConfirmBody', { name: deleteTarget.recipientName })}
            </p>
            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="min-h-[40px] px-4 rounded-lg border border-[#E9E6E8] text-xs font-medium text-[#3F3B40] cursor-pointer"
              >
                {t('common.cancel')}
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteAddress(deleteTarget.id);
                  setDeleteTarget(null);
                }}
                className="min-h-[40px] px-4 rounded-lg bg-red-600 text-white text-xs font-medium cursor-pointer"
              >
                {t('common.delete')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
