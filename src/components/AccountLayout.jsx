import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { useApp } from '../context/AppContext';

const ACCOUNT_LINKS = [
  { to: '/account', label: 'Overview', icon: 'dashboard', end: true },
  { to: '/account/favorites', label: 'My Favorites', icon: 'favorite' },
  { to: '/account/itineraries', label: 'My Itineraries', icon: 'event_note' },
  { to: '/account/reviews', label: 'My Reviews', icon: 'rate_review' },
  { to: '/account/challenges', label: 'Explore and Play', icon: 'emoji_events' },
  { to: '/account/settings', label: 'Account Settings', icon: 'settings' },
];

export default function AccountLayout({ children }) {
  const { user, signOut } = useApp();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col bg-warm-cream dark:bg-dark-surface">
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-xl">
          <div className="max-w-md w-full bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-2xl text-center flex flex-col items-center gap-base shadow-sm">
            <span className="w-14 h-14 rounded-full bg-soft-mint text-forest-green inline-flex items-center justify-center">
              <span className="material-symbols-outlined text-[28px]">lock</span>
            </span>
            <h1 className="font-display text-headline-md text-dark-text dark:text-white">
              Sign in to access your traveler account
            </h1>
            <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant">
              Save favorite destinations, build personal Dalaguete itineraries, and manage your account settings.
            </p>
            <div className="flex items-center gap-sm pt-xs">
              <Link
                to="/signin"
                className="px-lg py-sm rounded-btn bg-forest-green text-white font-label text-label-lg hover:bg-emerald-green"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="px-lg py-sm rounded-btn border border-border bg-white text-forest-green font-label text-label-lg hover:bg-soft-mint"
              >
                Create Account
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-warm-cream dark:bg-dark-surface">
      <Navbar />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-base md:px-xl py-xl lg:py-2xl grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-start">
        {/* Sidebar Navigation (Horizontal scroll pills on mobile/tablet, sticky sidebar on desktop) */}
        <aside
          aria-label="Profile Navigation"
          className="lg:col-span-3 bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-sm lg:p-base flex lg:flex-col gap-xs overflow-x-auto lg:sticky lg:top-24 shadow-sm"
        >
          <span className="hidden lg:block px-md py-xs font-label text-label-sm uppercase tracking-widest text-emerald-green">
            Traveler Account
          </span>
          {ACCOUNT_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `px-md py-sm rounded-btn font-label text-label-md flex items-center gap-sm shrink-0 transition-colors ${
                  isActive
                    ? 'bg-forest-green text-white'
                    : 'text-dark-text dark:text-white hover:bg-soft-mint dark:hover:bg-dark-primary-container'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      isActive ? 'text-white' : 'text-forest-green dark:text-primary-90'
                    }`}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          ))}

          <div className="hidden lg:block mt-sm pt-sm border-t border-border dark:border-dark-outline">
            <button
              type="button"
              onClick={handleSignOut}
              className="w-full px-md py-sm rounded-btn text-error hover:bg-warm-cream dark:hover:bg-dark-surface font-label text-label-md flex items-center gap-sm transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                logout
              </span>
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Main Account Content */}
        <div className="lg:col-span-9 flex flex-col gap-xl min-w-0">{children}</div>
      </main>

      <Footer />
    </div>
  );
}
