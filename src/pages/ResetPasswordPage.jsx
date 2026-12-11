import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BrandLogo from '../components/BrandLogo';
import { useApp } from '../context/AppContext';

export default function ResetPasswordPage() {
  const { updatePassword, authLoading } = useApp();
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [updated, setUpdated] = useState(false);

  const hasMin8 = newPw.length >= 8;
  const hasNumber = /\d/.test(newPw);
  const hasUpper = /[A-Z]/.test(newPw);
  const score = [hasMin8, hasNumber, hasUpper].filter(Boolean).length;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (score < 3) {
      setError('Password does not meet security requirements.');
      return;
    }
    if (newPw !== confirmPw) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    const { error: err } = await updatePassword(newPw);
    if (err) {
      setError(err);
      return;
    }
    setUpdated(true);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between p-base md:p-xl gap-xl bg-warm-cream dark:bg-dark-surface">
      <header className="max-w-[1280px] w-full mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-sm">
          <BrandLogo className="w-10 h-10" />
          <span className="font-body text-title-lg font-extrabold text-forest-green dark:text-white">
            D.A.T.A.
          </span>
        </Link>
        <Link
          to="/signin"
          className="font-label text-label-lg text-forest-green dark:text-primary-90 hover:text-emerald-green"
        >
          Return to Sign In
        </Link>
      </header>

      <main className="max-w-[1280px] w-full mx-auto flex-1 flex flex-col items-center justify-center gap-xl">
        {updated ? (
          <section className="w-full max-w-md bg-white dark:bg-dark-surface-container rounded-xl border border-success p-2xl shadow-sm flex flex-col items-center text-center gap-base">
            <span className="w-14 h-14 rounded-full bg-soft-mint text-success inline-flex items-center justify-center">
              <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
                check_circle
              </span>
            </span>
            <h1 className="font-display text-headline-md text-dark-text dark:text-white">
              Password Updated Successfully.
            </h1>
            <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant">
              Your password has been updated. You can now sign in using your new password.
            </p>
            <Link
              to="/signin"
              className="mt-xs w-full py-md rounded-btn bg-forest-green text-white font-label text-label-lg hover:bg-emerald-green"
            >
              Return to Sign In
            </Link>
          </section>
        ) : (
          <section
            aria-labelledby="reset-heading"
            className="w-full max-w-md bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-xl lg:p-2xl shadow-sm flex flex-col gap-lg"
          >
            <div className="flex flex-col gap-xs">
              <span className="font-label text-label-md uppercase tracking-widest text-emerald-green">
                Account Security
              </span>
              <h1
                id="reset-heading"
                className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white"
              >
                Create a New Password.
              </h1>
              <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant">
                Choose a new password to secure your D.A.T.A. account.
              </p>
            </div>

            {error && (
              <div className="p-md rounded-md border border-error text-error text-body-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-base">
              <div className="flex flex-col gap-xs">
                <label htmlFor="new-pw" className="font-label text-label-md text-dark-text dark:text-white">
                  New Password
                </label>
                <div className="relative flex items-center">
                  <input
                    id="new-pw"
                    type={showNew ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={newPw}
                    onChange={(e) => setNewPw(e.target.value)}
                    placeholder="Enter new password"
                    className="w-full px-base pr-xl py-md rounded-md bg-white dark:bg-dark-surface border border-border dark:border-dark-outline text-body-md text-dark-text dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNew((s) => !s)}
                    aria-label="Toggle new password visibility"
                    className="absolute right-md text-neutral-40 hover:text-forest-green"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {showNew ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-xs pt-xs" aria-label="Password strength">
                  {[1, 2, 3].map((step) => (
                    <div
                      key={step}
                      className={`h-1.5 rounded-full ${score >= step ? 'bg-success' : 'bg-border'}`}
                    />
                  ))}
                </div>

                <div className="p-sm rounded-md bg-warm-cream/60 dark:bg-dark-surface border border-border dark:border-dark-outline flex flex-wrap gap-md text-body-sm mt-xs">
                  {[
                    { met: hasMin8, label: 'Minimum 8 characters' },
                    { met: hasNumber, label: 'One number' },
                    { met: hasUpper, label: 'One uppercase letter' },
                  ].map((req) => (
                    <span
                      key={req.label}
                      className={`inline-flex items-center gap-xs ${
                        req.met ? 'text-forest-green dark:text-primary-90' : 'text-neutral-40'
                      }`}
                    >
                      <span className={`material-symbols-outlined text-[16px] ${req.met ? 'text-success' : ''}`}>
                        {req.met ? 'check_circle' : 'radio_button_unchecked'}
                      </span>
                      <span>{req.label}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-xs">
                <label htmlFor="confirm-new-pw" className="font-label text-label-md text-dark-text dark:text-white">
                  Confirm New Password
                </label>
                <div className="relative flex items-center">
                  <input
                    id="confirm-new-pw"
                    type={showConfirm ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={confirmPw}
                    onChange={(e) => setConfirmPw(e.target.value)}
                    placeholder="Re-enter new password"
                    className="w-full px-base pr-xl py-md rounded-md bg-white dark:bg-dark-surface border border-border dark:border-dark-outline text-body-md text-dark-text dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((s) => !s)}
                    aria-label="Toggle confirm password visibility"
                    className="absolute right-md text-neutral-40 hover:text-forest-green"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {showConfirm ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-md rounded-btn bg-forest-green text-white font-label text-label-lg hover:bg-emerald-green inline-flex items-center justify-center gap-xs"
              >
                {authLoading ? (
                  <>
                    <span className="material-symbols-outlined text-[18px] animate-spin">
                      progress_activity
                    </span>
                    <span>Updating Password...</span>
                  </>
                ) : (
                  <span>Update Password</span>
                )}
              </button>
            </form>
          </section>
        )}
      </main>

      <footer className="text-center font-body text-body-sm text-neutral-40">
        © 2026 D.A.T.A. — Dalaguete Adventure and Tourism Assistant
      </footer>
    </div>
  );
}
