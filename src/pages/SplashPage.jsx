import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import BrandLogo from '../components/BrandLogo';

export default function SplashPage({ autoRedirect = true }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!autoRedirect) return undefined;
    const timer = setTimeout(() => {
      sessionStorage.setItem('data_splash_seen', '1');
      navigate('/', { replace: true });
    }, 2400);
    return () => clearTimeout(timer);
  }, [autoRedirect, navigate]);

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-forest-green text-white flex flex-col items-center justify-between px-lg sm:px-xl py-2xl sm:py-3xl">
      {/* Subtle Atmospheric Horizon Backdrop (Rising Sun, Mountain Silhouettes, Ocean Waves) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" className="w-full h-full">
          <circle cx="720" cy="790" r="240" fill="#D99B54" fillOpacity="0.06" />
          <circle cx="720" cy="790" r="150" fill="#D99B54" fillOpacity="0.08" />
          <path
            d="M0 780 L180 650 L360 725 L560 580 L740 700 L930 595 L1140 715 L1320 635 L1440 700 L1440 900 L0 900 Z"
            fill="#0D372E"
            fillOpacity="0.7"
          />
          <path
            d="M0 820 L240 735 L460 795 L680 695 L910 785 L1180 710 L1440 780 L1440 900 L0 900 Z"
            fill="#24745C"
            fillOpacity="0.22"
          />
          <path
            d="M0 845 C240 820, 480 870, 720 845 C960 820, 1200 870, 1440 845"
            fill="none"
            stroke="#E7F0E9"
            strokeOpacity="0.16"
            strokeWidth="2"
          />
          <path
            d="M0 870 C240 848, 480 892, 720 870 C960 848, 1200 892, 1440 870"
            fill="none"
            stroke="#E7F0E9"
            strokeOpacity="0.10"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Top Spacer */}
      <div className="relative z-10 w-full max-w-[1280px] flex justify-end">
        <Link
          to="/"
          onClick={() => sessionStorage.setItem('data_splash_seen', '1')}
          className="px-md py-xs rounded-btn border border-emerald-green/60 text-soft-mint font-label text-label-md hover:bg-emerald-green/40 hover:text-white transition-colors"
        >
          Skip to Home →
        </Link>
      </div>

      {/* Centered Brand Identity Block */}
      <section
        aria-label="D.A.T.A. Brand Splash"
        className="relative z-10 flex flex-col items-center text-center max-w-xl gap-lg"
      >
        <div className="flex items-center justify-center">
          <BrandLogo variant="dark" className="w-28 h-28 sm:w-36 sm:h-36" />
        </div>

        <div className="flex flex-col items-center gap-sm">
          <h1 className="font-body text-display-lg-mobile sm:text-display-lg font-extrabold tracking-tight text-white">
            D.A.T.A.
          </h1>
          <p className="font-title text-title-md sm:text-title-lg text-soft-mint tracking-wide">
            Dalaguete Adventure and Tourism Assistant
          </p>
          <p className="font-label text-label-md sm:text-label-lg uppercase tracking-widest text-muted-gold mt-xs">
            Discover. Explore. Experience.
          </p>
        </div>
      </section>

      {/* Bottom Loading Indicator & Message */}
      <footer className="relative z-10 flex flex-col items-center gap-md w-full max-w-xs">
        <div
          className="w-48 h-1 rounded-full bg-emerald-green/40 overflow-hidden"
          role="progressbar"
          aria-label="Loading D.A.T.A."
          aria-valuetext="Preparing your adventure"
        >
          <div className="h-full rounded-full bg-muted-gold animate-splash-progress" />
        </div>
        <p className="font-body text-body-md text-soft-mint">Preparing your adventure...</p>
      </footer>
    </main>
  );
}
