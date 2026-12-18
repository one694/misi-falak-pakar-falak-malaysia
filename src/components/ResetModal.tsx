import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { Language } from '../types/falak';
import { TRANSLATIONS } from '../data/translations';

interface ResetModalProps {
  language: Language;
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ResetModal: React.FC<ResetModalProps> = ({
  language,
  isOpen,
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null;
  const t = TRANSLATIONS[language].resetModal;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-modal-title"
    >
      <div className="w-full max-w-md rounded-xl border border-[#D4AF37]/30 bg-[#0D172A] p-6 shadow-2xl">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-6 w-6 shrink-0 text-amber-400 mt-0.5" />
          <div>
            <h3 id="reset-modal-title" className="text-lg font-semibold text-[#F4F1EA]">
              {t.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{t.message}</p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 hover:border-slate-500 hover:text-white"
          >
            {t.cancelBtn}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-500"
          >
            {t.confirmBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
