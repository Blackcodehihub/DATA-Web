import React from 'react';
import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import { useApp } from '../context/AppContext';

export default function Footer() {
  const { showToast } = useApp();

  const handleSocialClick = (network) => {
    showToast(`${network} channel for Dalaguete Tourism will link here when published.`, 'info');
  };

  return (
    <footer className="bg-forest-green text-white mt-auto">
      <div className="max-w-[1280px] mx-auto px-base md:px-xl py-2xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-xl">
        {/* Column 1: Brand Information */}
        <div className="md:col-span-2 lg:col-span-4 flex flex-col gap-base">
          <Link
            to="/"
            className="inline-flex items-center gap-md self-start rounded-btn focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-muted-gold"
          >
            <BrandLogo variant="dark" className="w-11 h-11" />
            <div className="flex flex-col">
              <span className="font-body text-title-lg font-extrabold tracking-tight text-white">
                D.A.T.A.
              </span>
              <span className="font-body text-label-sm text-soft-mint">
                Dalaguete Adventure and Tourism Assistant
              </span>
            </div>
          </Link>
          <p className="font-body text-body-md text-soft-mint max-w-xs">
            D.A.T.A. helps you discover destinations, explore hidden attractions, and experience the beauty of Dalaguete, Cebu.
          </p>
          <span className="font-label text-label-md uppercase tracking-widest text-muted-gold">
            Discover. Explore. Experience.
          </span>
        </div>

        {/* Column 2: Explore */}
        <div className="lg:col-span-2 flex flex-col gap-md pt-base md:pt-0 border-t md:border-t-0 border-emerald-green/40">
          <h3 className="font-label text-label-md uppercase tracking-wider text-muted-gold">Explore</h3>
          <ul className="flex flex-col gap-sm">
            <li>
              <Link to="/" className="font-body text-body-md text-soft-mint hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link to="/explore" className="font-body text-body-md text-soft-mint hover:text-white transition-colors">
                Explore
              </Link>
            </li>
            <li>
              <Link to="/destinations" className="font-body text-body-md text-soft-mint hover:text-white transition-colors">
                Destinations
              </Link>
            </li>
            <li>
              <Link to="/map" className="font-body text-body-md text-soft-mint hover:text-white transition-colors">
                Interactive Map
              </Link>
            </li>
            <li>
              <Link to="/splash" className="font-body text-body-md text-soft-mint hover:text-white transition-colors">
                Brand Splash Screen
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Information */}
        <div className="lg:col-span-3 flex flex-col gap-md pt-base md:pt-0 border-t md:border-t-0 border-emerald-green/40">
          <h3 className="font-label text-label-md uppercase tracking-wider text-muted-gold">Information</h3>
          <ul className="flex flex-col gap-sm">
            <li>
              <Link to="/about" className="font-body text-body-md text-soft-mint hover:text-white transition-colors">
                About D.A.T.A.
              </Link>
            </li>
            <li>
              <Link to="/about#purpose" className="font-body text-body-md text-soft-mint hover:text-white transition-colors">
                How It Works
              </Link>
            </li>
            <li>
              <Link to="/explore" className="font-body text-body-md text-soft-mint hover:text-white transition-colors">
                Travel Guide
              </Link>
            </li>
            <li>
              <Link to="/account/challenges" className="font-body text-body-md text-soft-mint hover:text-white transition-colors">
                Explore &amp; Play Challenges
              </Link>
            </li>
            <li>
              <Link to="/about#mission" className="font-body text-body-md text-soft-mint hover:text-white transition-colors">
                Mission &amp; Vision
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Location & Social */}
        <div className="lg:col-span-3 flex flex-col gap-md pt-base md:pt-0 border-t md:border-t-0 border-emerald-green/40">
          <h3 className="font-label text-label-md uppercase tracking-wider text-muted-gold">Location &amp; Social</h3>
          <div className="flex items-start gap-sm text-soft-mint">
            <span className="material-symbols-outlined text-[20px] text-muted-gold shrink-0" aria-hidden="true">
              location_on
            </span>
            <span className="font-body text-body-md">Dalaguete, Cebu, Philippines</span>
          </div>
          <div className="flex items-center gap-sm pt-xs">
            <button
              type="button"
              onClick={() => handleSocialClick('Facebook')}
              aria-label="Facebook"
              className="w-10 h-10 rounded-btn bg-emerald-green/50 border border-emerald-green text-white hover:bg-emerald-green hover:border-muted-gold inline-flex items-center justify-center transition-colors duration-state-change"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => handleSocialClick('Instagram')}
              aria-label="Instagram"
              className="w-10 h-10 rounded-btn bg-emerald-green/50 border border-emerald-green text-white hover:bg-emerald-green hover:border-muted-gold inline-flex items-center justify-center transition-colors duration-state-change"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 3.837a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 9.838a3.838 3.838 0 1 1 0-7.676 3.838 3.838 0 0 1 0 7.676zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => handleSocialClick('YouTube')}
              aria-label="YouTube"
              className="w-10 h-10 rounded-btn bg-emerald-green/50 border border-emerald-green text-white hover:bg-emerald-green hover:border-muted-gold inline-flex items-center justify-center transition-colors duration-state-change"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                <path d="M21.582 7.186a2.507 2.507 0 0 0-1.768-1.768C18.254 5 12 5 12 5s-6.254 0-7.814.418A2.507 2.507 0 0 0 2.418 7.186C2 8.746 2 12 2 12s0 3.254.418 4.814a2.507 2.507 0 0 0 1.768 1.768C5.746 19 12 19 12 19s6.254 0 7.814-.418a2.507 2.507 0 0 0 1.768-1.768C22 15.254 22 12 22 12s0-3.254-.418-4.814zM10 15V9l5.196 3L10 15z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <div className="border-t border-emerald-green/50">
        <div className="max-w-[1280px] mx-auto px-base md:px-xl py-lg flex flex-wrap items-center justify-between gap-base">
          <div className="flex flex-wrap items-center gap-base">
            <span className="font-body text-body-sm text-soft-mint">
              © 2026 D.A.T.A. All rights reserved.
            </span>
            <span className="font-body text-body-sm text-muted-gold">
              Made for exploring Dalaguete, Cebu.
            </span>
          </div>
          <div className="flex items-center gap-lg">
            <Link to="/about" className="font-body text-body-sm text-soft-mint hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/about" className="font-body text-body-sm text-soft-mint hover:text-white">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
