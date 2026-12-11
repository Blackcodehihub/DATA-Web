import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import BrandLogo from '../components/BrandLogo';
import { useApp } from '../context/AppContext';
import { MEDIA } from '../data/destinations';

export default function SignInPage() {
  const { signIn, signInWithGoogle, authLoading } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(true);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!password) {
      errs.password = 'Please enter your password.';
    }
    setFieldErrors(errs);
    setFormError('');
    if (Object.keys(errs).length > 0) return;

    const { error } = await signIn({ email: email.trim(), password });
    if (error) {
      setFormError('Unable to sign in. Please check your credentials and try again.');
      return;
    }
    setSuccess(true);
    setTimeout(() => navigate('/account'), 650);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-warm-cream dark:bg-dark-surface">
      {/* Left Editorial Brand Panel */}
      <aside
        aria-label="D.A.T.A. Brand Overview"
        className="hidden lg:flex lg:col-span-5 relative bg-forest-green text-white flex-col justify-between p-2xl overflow-hidden"
      >
        <img
          src={MEDIA.osmenaPeak}
          alt="Osmeña Peak highlands in Dalaguete"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="relative z-10 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-md">
            <BrandLogo className="w-11 h-11" />
            <span className="font-body text-title-lg font-extrabold text-white">D.A.T.A.</span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-xs font-label text-label-md text-soft-mint hover:text-white"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="relative z-10 flex flex-col gap-base max-w-md">
          <span className="px-md py-xs rounded-full bg-forest-green border border-emerald-green font-label text-label-md uppercase tracking-widest text-muted-gold self-start">
            Discover. Explore. Experience.
          </span>
          <h2 className="font-display text-headline-lg text-white text-balance">
            Your personal companion for exploring Dalaguete.
          </h2>
          <p className="font-body text-body-lg text-soft-mint text-pretty">
            Welcome back to Dalaguete Adventure and Tourism Assistant. Access your saved destinations, itineraries, and travel notes.
          </p>
        </div>

        <div className="relative z-10 pt-lg border-t border-emerald-green/50 flex items-center justify-between text-body-sm text-soft-mint">
          <span>Dalaguete Adventure and Tourism Assistant</span>
          <span className="px-sm py-xs rounded bg-forest-green text-muted-gold">Dalaguete, Cebu</span>
        </div>
      </aside>

      {/* Right Sign In Form */}
      <main className="lg:col-span-7 flex flex-col items-center justify-center p-base sm:p-xl lg:p-2xl gap-lg">
        {/* Mobile Top Bar */}
        <div className="lg:hidden w-full max-w-md flex items-center justify-between">
          <Link to="/" className="flex items-center gap-sm">
            <BrandLogo className="w-9 h-9" />
            <span className="font-body text-title-lg font-extrabold text-forest-green dark:text-white">
              D.A.T.A.
            </span>
          </Link>
          <Link to="/" className="font-label text-label-md text-forest-green dark:text-primary-90">
            ← Home
          </Link>
        </div>

        <div className="w-full max-w-md bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-xl lg:p-2xl shadow-sm flex flex-col gap-lg">
          <div className="flex flex-col gap-xs">
            <h1 className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white">
              Welcome Back!
            </h1>
            <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant">
              Sign in to continue exploring Dalaguete and managing your travel experiences.
            </p>
          </div>

          {formError && (
            <div className="p-md rounded-md border border-error bg-white flex items-start gap-xs text-body-sm text-error">
              <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                error
              </span>
              <span>{formError}</span>
            </div>
          )}

          {success && (
            <div className="p-md rounded-md border border-success bg-soft-mint flex items-start gap-xs text-body-sm text-forest-green">
              <span className="material-symbols-outlined text-[18px] text-success shrink-0" aria-hidden="true">
                check_circle
              </span>
              <span>Sign in successful. Redirecting to your account...</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-base">
            <div className="flex flex-col gap-xs">
              <label htmlFor="signin-email" className="font-label text-label-md text-dark-text dark:text-white">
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
                  id="signin-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={`w-full pl-xl pr-base py-md rounded-md bg-white dark:bg-dark-surface border text-body-md text-dark-text dark:text-white placeholder:text-neutral-40 focus:ring-1 ${
                    fieldErrors.email
                      ? 'border-error focus:border-error focus:ring-error'
                      : 'border-border dark:border-dark-outline focus:border-forest-green focus:ring-forest-green'
                  }`}
                />
              </div>
              {fieldErrors.email && (
                <span className="font-body text-body-sm text-error">{fieldErrors.email}</span>
              )}
            </div>

            <div className="flex flex-col gap-xs">
              <div className="flex items-center justify-between">
                <label htmlFor="signin-password" className="font-label text-label-md text-dark-text dark:text-white">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="font-label text-label-sm text-emerald-green hover:text-forest-green"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative flex items-center">
                <span
                  className="material-symbols-outlined text-[18px] text-neutral-40 absolute left-md pointer-events-none"
                  aria-hidden="true"
                >
                  lock
                </span>
                <input
                  id="signin-password"
                  type={showPw ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className={`w-full pl-xl pr-xl py-md rounded-md bg-white dark:bg-dark-surface border text-body-md text-dark-text dark:text-white placeholder:text-neutral-40 focus:ring-1 ${
                    fieldErrors.password
                      ? 'border-error focus:border-error focus:ring-error'
                      : 'border-border dark:border-dark-outline focus:border-forest-green focus:ring-forest-green'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPw((s) => !s)}
                  aria-label="Toggle password visibility"
                  className="absolute right-md text-neutral-40 hover:text-forest-green"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {showPw ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
              {fieldErrors.password && (
                <span className="font-body text-body-sm text-error">{fieldErrors.password}</span>
              )}
            </div>

            <div className="flex items-center justify-between pt-xs">
              <label className="inline-flex items-center gap-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="rounded border-border text-forest-green focus:ring-forest-green"
                />
                <span className="font-body text-body-sm text-dark-text dark:text-white">Remember Me</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-md rounded-btn bg-forest-green text-white font-label text-label-lg hover:bg-emerald-green disabled:bg-emerald-green inline-flex items-center justify-center gap-xs transition-colors"
            >
              {authLoading ? (
                <>
                  <span className="material-symbols-outlined text-[18px] animate-spin" aria-hidden="true">
                    progress_activity
                  </span>
                  <span>Signing In...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>
          </form>

          <div className="flex items-center gap-md">
            <div className="h-px flex-1 bg-border dark:bg-dark-outline" />
            <span className="font-label text-label-sm text-neutral-40">Optional</span>
            <div className="h-px flex-1 bg-border dark:bg-dark-outline" />
          </div>

          <button
            type="button"
            onClick={async () => {
              await signInWithGoogle();
              navigate('/account');
            }}
            className="w-full py-md rounded-btn border border-border bg-white text-dark-text font-label text-label-md hover:bg-warm-cream/60 inline-flex items-center justify-center gap-sm"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          <div className="pt-base border-t border-border dark:border-dark-outline text-center">
            <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant">
              Don't have an account?{' '}
              <Link to="/signup" className="font-label text-forest-green dark:text-primary-90 hover:text-emerald-green">
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
