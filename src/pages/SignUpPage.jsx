import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import BrandLogo from '../components/BrandLogo';
import { useApp } from '../context/AppContext';
import { MEDIA } from '../data/destinations';
import { LANGUAGES } from '../data/translations';

export default function SignUpPage() {
  const { signUp, signInWithGoogle, authLoading } = useApp();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState('English');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [created, setCreated] = useState(false);

  const hasMin8 = password.length >= 8;
  const hasNumber = /\d/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const strengthScore = [hasMin8, hasNumber, hasUpper].filter(Boolean).length;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!fullName.trim()) errs.fullName = 'Full name is required.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (strengthScore < 3) {
      errs.password = 'Password does not meet all security requirements.';
    }
    if (password !== confirmPw) {
      errs.confirmPw = 'Passwords do not match.';
    }
    if (!acceptedTerms) {
      errs.terms = 'Please accept the Terms and Conditions and Privacy Policy.';
    }
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const { error } = await signUp({
      fullName: fullName.trim(),
      email: email.trim(),
      password,
      preferredLanguage,
    });
    if (error) {
      setErrors({ form: error });
      return;
    }
    setCreated(true);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-warm-cream dark:bg-dark-surface">
      {/* Left Editorial Brand Panel */}
      <aside
        aria-label="D.A.T.A. Brand Introduction"
        className="hidden lg:flex lg:col-span-5 relative bg-forest-green text-white flex-col justify-between p-2xl overflow-hidden"
      >
        <img
          src={MEDIA.heroPanorama}
          alt="Dalaguete natural landscape"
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
            Plan smarter adventures across Dalaguete.
          </h2>
          <p className="font-body text-body-lg text-soft-mint text-pretty">
            Create your free traveler account to save destinations, build personal itineraries, and explore Dalaguete at your own pace.
          </p>
        </div>

        <div className="relative z-10 pt-lg border-t border-emerald-green/50 flex items-center justify-between text-body-sm text-soft-mint">
          <span>Dalaguete Adventure and Tourism Assistant</span>
          <span className="px-sm py-xs rounded bg-forest-green text-muted-gold">Dalaguete, Cebu</span>
        </div>
      </aside>

      {/* Right Registration Form */}
      <main className="lg:col-span-7 flex flex-col items-center justify-center p-base sm:p-xl lg:p-2xl gap-lg">
        <div className="lg:hidden w-full max-w-lg flex items-center justify-between">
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

        {created ? (
          <div className="w-full max-w-lg bg-white dark:bg-dark-surface-container rounded-xl border border-success p-2xl shadow-sm flex flex-col items-center text-center gap-base">
            <span className="w-14 h-14 rounded-full bg-soft-mint text-success inline-flex items-center justify-center">
              <span className="material-symbols-outlined text-[30px]" aria-hidden="true">
                check_circle
              </span>
            </span>
            <h1 className="font-display text-headline-md text-dark-text dark:text-white">
              Your account has been created successfully.
            </h1>
            <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant">
              Welcome to D.A.T.A.! If email verification is enabled, please check your inbox to confirm your email address.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-sm pt-sm">
              <Link
                to="/account"
                className="px-xl py-md rounded-btn bg-forest-green text-white font-label text-label-lg hover:bg-emerald-green"
              >
                Continue to D.A.T.A.
              </Link>
              <Link
                to="/explore"
                className="px-lg py-md rounded-btn border border-border bg-white text-forest-green font-label text-label-lg hover:bg-soft-mint"
              >
                Start Exploring
              </Link>
            </div>
          </div>
        ) : (
          <div className="w-full max-w-lg bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-xl lg:p-2xl shadow-sm flex flex-col gap-lg">
            <div className="flex flex-col gap-xs">
              <h1 className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white">
                Start Your Adventure.
              </h1>
              <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant">
                Create your D.A.T.A. account and start discovering the beauty of Dalaguete.
              </p>
            </div>

            {errors.form && (
              <div className="p-md rounded-md border border-error text-error text-body-sm">
                {errors.form}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-base">
              {/* Full Name */}
              <div className="flex flex-col gap-xs">
                <label htmlFor="reg-name" className="font-label text-label-md text-dark-text dark:text-white">
                  Full Name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-base py-md rounded-md bg-white dark:bg-dark-surface border border-border dark:border-dark-outline text-body-md text-dark-text dark:text-white"
                />
                {errors.fullName && <span className="text-body-sm text-error">{errors.fullName}</span>}
              </div>

              {/* Email */}
              <div className="flex flex-col gap-xs">
                <label htmlFor="reg-email" className="font-label text-label-md text-dark-text dark:text-white">
                  Email Address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-base py-md rounded-md bg-white dark:bg-dark-surface border border-border dark:border-dark-outline text-body-md text-dark-text dark:text-white"
                />
                {errors.email && <span className="text-body-sm text-error">{errors.email}</span>}
              </div>

              {/* Password + Strength Meter + Checklist */}
              <div className="flex flex-col gap-xs">
                <label htmlFor="reg-password" className="font-label text-label-md text-dark-text dark:text-white">
                  Password
                </label>
                <div className="relative flex items-center">
                  <input
                    id="reg-password"
                    type={showPw ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a password"
                    className="w-full px-base pr-xl py-md rounded-md bg-white dark:bg-dark-surface border border-border dark:border-dark-outline text-body-md text-dark-text dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((s) => !s)}
                    aria-label="Toggle password visibility"
                    className="absolute right-md text-neutral-40 hover:text-forest-green"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {showPw ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>

                {/* Strength Indicator */}
                <div className="grid grid-cols-3 gap-xs pt-xs" aria-label="Password strength indicator">
                  {[1, 2, 3].map((step) => (
                    <div
                      key={step}
                      className={`h-1.5 rounded-full transition-colors ${
                        strengthScore >= step
                          ? strengthScore === 3
                            ? 'bg-success'
                            : strengthScore === 2
                            ? 'bg-muted-gold'
                            : 'bg-error'
                          : 'bg-border'
                      }`}
                    />
                  ))}
                </div>

                {/* Guidance Panel */}
                <div className="p-sm rounded-md bg-warm-cream/60 dark:bg-dark-surface border border-border dark:border-dark-outline flex flex-col gap-xs mt-xs">
                  <span className="font-label text-label-sm text-dark-text dark:text-white">
                    Password requirements:
                  </span>
                  <div className="flex flex-wrap gap-md text-body-sm">
                    {[
                      { met: hasMin8, label: 'Minimum 8 characters' },
                      { met: hasNumber, label: 'At least one number' },
                      { met: hasUpper, label: 'At least one uppercase letter' },
                    ].map((req) => (
                      <span
                        key={req.label}
                        className={`inline-flex items-center gap-xs ${
                          req.met ? 'text-forest-green dark:text-primary-90' : 'text-neutral-40'
                        }`}
                      >
                        <span
                          className={`material-symbols-outlined text-[16px] ${req.met ? 'text-success' : ''}`}
                          aria-hidden="true"
                        >
                          {req.met ? 'check_circle' : 'radio_button_unchecked'}
                        </span>
                        <span>{req.label}</span>
                      </span>
                    ))}
                  </div>
                </div>
                {errors.password && <span className="text-body-sm text-error">{errors.password}</span>}
              </div>

              {/* Confirm Password */}
              <div className="flex flex-col gap-xs">
                <label htmlFor="reg-confirm" className="font-label text-label-md text-dark-text dark:text-white">
                  Confirm Password
                </label>
                <div className="relative flex items-center">
                  <input
                    id="reg-confirm"
                    type={showConfirm ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={confirmPw}
                    onChange={(e) => setConfirmPw(e.target.value)}
                    placeholder="Re-enter your password"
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
                {errors.confirmPw && <span className="text-body-sm text-error">{errors.confirmPw}</span>}
              </div>

              {/* Preferred Language */}
              <div className="flex flex-col gap-xs">
                <label htmlFor="reg-lang" className="font-label text-label-md text-dark-text dark:text-white">
                  Preferred Language
                </label>
                <select
                  id="reg-lang"
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value)}
                  className="w-full px-base py-md rounded-md bg-white dark:bg-dark-surface border border-border dark:border-dark-outline text-body-md text-dark-text dark:text-white"
                >
                  {LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.code}
                    </option>
                  ))}
                </select>
              </div>

              {/* Terms */}
              <div className="flex flex-col gap-xs pt-xs">
                <label className="inline-flex items-start gap-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-1 rounded border-border text-forest-green focus:ring-forest-green"
                  />
                  <span className="font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant">
                    I agree to the{' '}
                    <Link to="/about" className="font-label text-forest-green dark:text-primary-90 underline">
                      Terms and Conditions
                    </Link>{' '}
                    and{' '}
                    <Link to="/about" className="font-label text-forest-green dark:text-primary-90 underline">
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
                {errors.terms && <span className="text-body-sm text-error">{errors.terms}</span>}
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
                    <span>Creating Account...</span>
                  </>
                ) : (
                  <span>Create Account</span>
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
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
              </svg>
              <span>Continue with Google</span>
            </button>

            <p className="pt-base border-t border-border dark:border-dark-outline text-center font-body text-body-md text-neutral-40">
              Already have an account?{' '}
              <Link to="/signin" className="font-label text-forest-green dark:text-primary-90 hover:text-emerald-green">
                Sign In
              </Link>
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
