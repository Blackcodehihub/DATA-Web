import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import BrandLogo from '../components/BrandLogo';
import { useApp } from '../context/AppContext';

export default function ForgotPasswordPage() {
  const { requestPasswordReset, authLoading } = useApp();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const id = setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(id);
  }, [cooldown]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    const { error: reqErr } = await requestPasswordReset(email.trim());
    if (reqErr) {
      setError(reqErr);
      return;
    }
    setSent(true);
    setCooldown(45);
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
          className="inline-flex items-center gap-xs font-label text-label-lg text-forest-green dark:text-primary-90 hover:text-emerald-green"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_back
          </span>
          <span>Back to Sign In</span>
        </Link>
      </header>

      <main className="max-w-[1280px] w-full mx-auto flex-1 flex flex-col items-center justify-center gap-xl">
        {!sent ? (
          <section
            aria-labelledby="forgot-heading"
            className="w-full max-w-md bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-xl lg:p-2xl shadow-sm flex flex-col gap-lg"
          >
            <div className="w-16 h-16 rounded-xl bg-soft-mint border border-border flex items-center justify-center text-forest-green mx-auto">
              <span className="material-symbols-outlined text-[32px]" aria-hidden="true">
                lock_reset
              </span>
            </div>

            <div className="text-center flex flex-col gap-xs">
              <h1
                id="forgot-heading"
                className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white"
              >
                Forgot Your Password?
              </h1>
              <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant">
                Don't worry. Enter the email address connected to your account and we'll send instructions to reset your password.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-base">
              <div className="flex flex-col gap-xs">
                <label htmlFor="forgot-email" className="font-label text-label-md text-dark-text dark:text-white">
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined text-[18px] text-neutral-40 absolute left-md pointer-events-none"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <input
                    id="forgot-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-xl pr-base py-md rounded-md bg-white dark:bg-dark-surface border border-border dark:border-dark-outline text-body-md text-dark-text dark:text-white"
                  />
                </div>
                {error && <span className="text-body-sm text-error">{error}</span>}
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-md rounded-btn bg-forest-green text-white font-label text-label-lg hover:bg-emerald-green"
              >
                {authLoading ? 'Sending...' : 'Send Reset Instructions'}
              </button>
            </form>

            <div className="pt-sm border-t border-border dark:border-dark-outline text-center">
              <Link
                to="/signin"
                className="inline-flex items-center gap-xs font-label text-label-md text-forest-green dark:text-primary-90 hover:text-emerald-green"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_back
                </span>
                <span>Back to Sign In</span>
              </Link>
            </div>
          </section>
        ) : (
          <section
            aria-labelledby="check-email-heading"
            className="w-full max-w-md bg-white dark:bg-dark-surface-container rounded-xl border border-emerald-green p-xl lg:p-2xl shadow-sm flex flex-col items-center text-center gap-base"
          >
            <span className="w-14 h-14 rounded-full bg-soft-mint text-forest-green inline-flex items-center justify-center">
              <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
                mark_email_read
              </span>
            </span>
            <h1 id="check-email-heading" className="font-display text-headline-md text-dark-text dark:text-white">
              Check Your Email.
            </h1>
            <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant">
              If an account exists with <strong className="text-dark-text dark:text-white">{email}</strong>, password reset instructions have been sent to that address.
            </p>

            <div className="w-full flex flex-col gap-sm pt-xs">
              <button
                type="button"
                disabled={cooldown > 0}
                onClick={handleSubmit}
                className={`w-full py-md rounded-btn font-label text-label-md transition-colors ${
                  cooldown > 0
                    ? 'bg-border text-neutral-40 cursor-not-allowed'
                    : 'bg-forest-green text-white hover:bg-emerald-green'
                }`}
              >
                {cooldown > 0
                  ? `Resend Instructions (Available in ${cooldown}s)`
                  : 'Resend Instructions'}
              </button>
              <Link
                to="/reset-password"
                className="w-full py-sm rounded-btn bg-soft-mint text-forest-green font-label text-label-md hover:bg-emerald-green hover:text-white transition-colors"
              >
                Proceed to Reset Password →
              </Link>
              <Link
                to="/signin"
                className="w-full py-sm rounded-btn border border-border bg-white text-forest-green font-label text-label-md hover:bg-soft-mint"
              >
                Back to Sign In
              </Link>
            </div>
          </section>
        )}
      </main>

      <footer className="text-center font-body text-body-sm text-neutral-40">
        © 2026 D.A.T.A. — Dalaguete Adventure and Tourism Assistant
      </footer>
    </div>
  );
}
