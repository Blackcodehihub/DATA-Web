import React from 'react';
import { useApp } from '../context/AppContext';

export default function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-lg right-lg z-50 flex flex-col gap-sm max-w-sm w-full pointer-events-none"
    >
      {toasts.map((toast) => {
        const isError = toast.type === 'error';
        const isInfo = toast.type === 'info';
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto rounded-lg border px-base py-md shadow-md flex items-start justify-between gap-sm ${
              isError
                ? 'bg-white border-error text-error'
                : isInfo
                ? 'bg-white border-emerald-green text-dark-text'
                : 'bg-soft-mint border-success text-forest-green'
            }`}
          >
            <div className="flex items-start gap-sm">
              <span
                className={`material-symbols-outlined text-[20px] shrink-0 ${
                  isError ? 'text-error' : isInfo ? 'text-emerald-green' : 'text-success'
                }`}
                aria-hidden="true"
              >
                {isError ? 'error' : isInfo ? 'info' : 'check_circle'}
              </span>
              <span className="font-body text-body-md">{toast.message}</span>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-neutral-40 hover:text-dark-text"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>
        );
      })}
    </div>
  );
}
