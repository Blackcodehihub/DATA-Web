import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import { useApp } from '../context/AppContext';
import { LANGUAGES } from '../data/translations';

export default function Navbar() {
  const { user, language, setLanguage, t, signOut, isSupabaseConfigured } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const langRef = useRef(null);
  const userRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { to: '/', label: t('navHome'), icon: 'home', end: true },
    { to: '/explore', label: t('navExplore'), icon: 'explore' },
    { to: '/destinations', label: t('navDestinations'), icon: 'landscape' },
    { to: '/map', label: t('navMap'), icon: 'map' },
    { to: '/about', label: t('navAbout'), icon: 'info' },
  ];

  useEffect(() => {
    setMobileOpen(false);
    setLangOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false);
      if (userRef.current && !userRef.current.contains(e.target)) setUserMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const activeLang = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white dark:bg-dark-surface-container border-b border-border dark:border-dark-outline">
      <nav
        aria-label="D.A.T.A. Primary Navigation"
        className="max-w-[1280px] mx-auto px-base md:px-lg lg:px-xl py-md flex items-center justify-between gap-base lg:gap-lg"
      >
        {/* Left: Official Logo + Brand Name */}
        <Link
          to="/"
          className="flex items-center gap-sm lg:gap-md shrink-0 rounded-btn focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-green"
        >
          <BrandLogo className="w-9 h-9 lg:w-10 lg:h-10" />
          <span className="font-body text-title-md lg:text-title-lg font-extrabold tracking-tight text-forest-green dark:text-white">
            D.A.T.A.
          </span>
        </Link>

        {/* Center: Desktop & Tablet Navigation Links */}
        <div className="hidden md:flex items-center gap-base lg:gap-xl">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-sm font-label text-label-md lg:text-label-lg transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-green rounded ${
                  isActive
                    ? 'text-forest-green dark:text-primary-90 after:content-[""] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-emerald-green after:rounded-full'
                    : 'text-neutral-40 dark:text-dark-on-surface-variant hover:text-forest-green dark:hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Right: Language Dropdown + Auth / User Account */}
        <div className="hidden md:flex items-center gap-sm lg:gap-md shrink-0">
          {/* Custom Language Selector */}
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangOpen((o) => !o)}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              className={`inline-flex items-center gap-xs px-sm lg:px-md py-sm rounded-btn border font-label text-label-md transition-colors duration-state-change ${
                langOpen
                  ? 'bg-soft-mint border-emerald-green text-forest-green'
                  : 'bg-white dark:bg-dark-surface border-border dark:border-dark-outline text-dark-text dark:text-white hover:bg-soft-mint dark:hover:bg-dark-primary-container'
              }`}
            >
              <span className="material-symbols-outlined text-[18px] text-emerald-green" aria-hidden="true">
                language
              </span>
              <span className="hidden lg:inline">{activeLang.code}</span>
              <span className="lg:hidden">{activeLang.short}</span>
              <span className="material-symbols-outlined text-[16px] text-neutral-40" aria-hidden="true">
                {langOpen ? 'expand_less' : 'expand_more'}
              </span>
            </button>

            {langOpen && (
              <div
                role="listbox"
                aria-label="Language options"
                className="absolute right-0 mt-xs w-60 bg-white dark:bg-dark-surface-container rounded-lg border border-border dark:border-dark-outline shadow-md p-xs flex flex-col gap-xs z-50"
              >
                {LANGUAGES.map((lang) => {
                  const selected = lang.code === language;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        setLanguage(lang.code);
                        setLangOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-md py-sm rounded-btn text-left transition-colors ${
                        selected
                          ? 'bg-soft-mint text-forest-green font-label text-label-md'
                          : 'text-dark-text dark:text-white hover:bg-warm-cream dark:hover:bg-dark-primary-container font-body text-body-md'
                      }`}
                    >
                      <span>{lang.code}</span>
                      <span className="flex items-center gap-xs">
                        {lang.native !== lang.code && (
                          <span className="text-body-sm text-neutral-40 dark:text-dark-on-surface-variant">
                            {lang.native}
                          </span>
                        )}
                        {selected && (
                          <span className="material-symbols-outlined text-[16px] text-emerald-green" aria-hidden="true">
                            check
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {user ? (
            <div className="relative" ref={userRef}>
              <button
                type="button"
                onClick={() => setUserMenuOpen((o) => !o)}
                className="inline-flex items-center gap-sm pl-xs pr-md py-xs rounded-full border border-border dark:border-dark-outline bg-warm-cream/60 dark:bg-dark-surface hover:bg-soft-mint dark:hover:bg-dark-primary-container transition-colors"
              >
                {user.avatar_url ? (
                  <img
                    src={user.avatar_url}
                    alt={user.full_name}
                    className="w-8 h-8 rounded-full object-cover border border-border"
                  />
                ) : (
                  <span className="w-8 h-8 rounded-full bg-forest-green text-white font-label text-label-sm inline-flex items-center justify-center">
                    {(user.full_name || 'U').charAt(0).toUpperCase()}
                  </span>
                )}
                <span className="hidden lg:inline font-label text-label-md text-dark-text dark:text-white max-w-[120px] truncate">
                  {user.full_name}
                </span>
                <span className="material-symbols-outlined text-[16px] text-neutral-40" aria-hidden="true">
                  expand_more
                </span>
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-xs w-60 bg-white dark:bg-dark-surface-container rounded-lg border border-border dark:border-dark-outline shadow-md p-xs flex flex-col gap-xs z-50">
                  <div className="px-md py-sm border-b border-border dark:border-dark-outline">
                    <p className="font-label text-label-md text-dark-text dark:text-white truncate">
                      {user.full_name}
                    </p>
                    <p className="font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant truncate">
                      {user.email}
                    </p>
                    {!isSupabaseConfigured && (
                      <span className="inline-block mt-xs px-sm py-0.5 rounded-full bg-soft-mint text-forest-green font-label text-label-sm">
                        Demo Mode
                      </span>
                    )}
                  </div>
                  <Link
                    to="/account"
                    className="px-md py-sm rounded-btn text-dark-text dark:text-white hover:bg-soft-mint dark:hover:bg-dark-primary-container font-label text-label-md flex items-center gap-sm"
                  >
                    <span className="material-symbols-outlined text-[18px] text-forest-green dark:text-primary-90">
                      dashboard
                    </span>
                    <span>Profile Dashboard</span>
                  </Link>
                  <Link
                    to="/account/favorites"
                    className="px-md py-sm rounded-btn text-dark-text dark:text-white hover:bg-soft-mint dark:hover:bg-dark-primary-container font-label text-label-md flex items-center gap-sm"
                  >
                    <span className="material-symbols-outlined text-[18px] text-forest-green dark:text-primary-90">
                      favorite
                    </span>
                    <span>My Favorites</span>
                  </Link>
                  <Link
                    to="/account/itineraries"
                    className="px-md py-sm rounded-btn text-dark-text dark:text-white hover:bg-soft-mint dark:hover:bg-dark-primary-container font-label text-label-md flex items-center gap-sm"
                  >
                    <span className="material-symbols-outlined text-[18px] text-forest-green dark:text-primary-90">
                      event_note
                    </span>
                    <span>My Itineraries</span>
                  </Link>
                  <Link
                    to="/account/settings"
                    className="px-md py-sm rounded-btn text-dark-text dark:text-white hover:bg-soft-mint dark:hover:bg-dark-primary-container font-label text-label-md flex items-center gap-sm"
                  >
                    <span className="material-symbols-outlined text-[18px] text-forest-green dark:text-primary-90">
                      settings
                    </span>
                    <span>Account Settings</span>
                  </Link>
                  <div className="pt-xs mt-xs border-t border-border dark:border-dark-outline">
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="w-full px-md py-sm rounded-btn text-error hover:bg-warm-cream dark:hover:bg-dark-surface font-label text-label-md flex items-center gap-sm"
                    >
                      <span className="material-symbols-outlined text-[18px]">logout</span>
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                to="/signin"
                className="px-sm lg:px-base py-sm rounded-btn font-label text-label-md lg:text-label-lg text-forest-green dark:text-primary-90 hover:bg-soft-mint dark:hover:bg-dark-primary-container transition-colors duration-state-change"
              >
                {t('signIn')}
              </Link>
              <Link
                to="/signup"
                className="px-md lg:px-lg py-sm rounded-btn bg-forest-green text-white font-label text-label-md lg:text-label-lg hover:bg-emerald-green transition-colors duration-state-change"
              >
                {t('getStarted')}
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className={`md:hidden w-11 h-11 inline-flex items-center justify-center rounded-btn border transition-colors ${
            mobileOpen
              ? 'bg-soft-mint border-emerald-green text-forest-green'
              : 'border-border dark:border-dark-outline text-forest-green dark:text-white hover:bg-soft-mint'
          }`}
        >
          <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
            {mobileOpen ? 'close' : 'menu'}
          </span>
        </button>
      </nav>
    </header>

      {/* Mobile Side Navigation Drawer */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-[1000] md:hidden transition-opacity duration-200 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop Overlay */}
        <div
          onClick={() => setMobileOpen(false)}
          className="absolute inset-0 bg-forest-green/60 backdrop-blur-[1px]"
        />

        {/* Slide-Over Side Drawer */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Side Navigation"
          className={`absolute top-0 right-0 h-full w-[300px] max-w-[85vw] bg-white dark:bg-dark-surface-container border-l border-border dark:border-dark-outline shadow-xl flex flex-col justify-between transition-transform duration-surface-enter ease-surface-enter ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div className="px-base py-md border-b border-border dark:border-dark-outline flex items-center justify-between">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-sm"
            >
              <BrandLogo className="w-9 h-9" />
              <div className="flex flex-col">
                <span className="font-body text-title-md font-extrabold tracking-tight text-forest-green dark:text-white">
                  D.A.T.A.
                </span>
                <span className="font-label text-label-sm text-emerald-green">Dalaguete, Cebu</span>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="w-10 h-10 inline-flex items-center justify-center rounded-btn bg-soft-mint text-forest-green hover:bg-emerald-green hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          {/* Scrollable Body: User Card + Primary Links + Account Links */}
          <div className="flex-1 overflow-y-auto px-base py-base flex flex-col gap-base">
            {user && (
              <Link
                to="/account"
                onClick={() => setMobileOpen(false)}
                className="p-md rounded-lg bg-warm-cream dark:bg-dark-surface border border-border dark:border-dark-outline flex items-center gap-sm"
              >
                {user.avatar_url ? (
                  <img
                    src={user.avatar_url}
                    alt={user.full_name}
                    className="w-10 h-10 rounded-full object-cover border border-border shrink-0"
                  />
                ) : (
                  <span className="w-10 h-10 rounded-full bg-forest-green text-white font-label text-label-md inline-flex items-center justify-center shrink-0">
                    {(user.full_name || 'U').charAt(0).toUpperCase()}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="font-label text-label-md text-dark-text dark:text-white truncate">
                    {user.full_name}
                  </p>
                  <p className="font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant truncate">
                    {user.email}
                  </p>
                </div>
              </Link>
            )}

            <nav aria-label="Mobile Navigation Links" className="flex flex-col gap-xs">
              <span className="px-md pb-xs font-label text-label-sm uppercase tracking-wider text-neutral-40">
                Explore
              </span>
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-md py-md rounded-btn font-label text-label-lg transition-colors ${
                      isActive
                        ? 'bg-soft-mint text-forest-green'
                        : 'text-dark-text dark:text-white hover:bg-warm-cream dark:hover:bg-dark-primary-container'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="flex items-center gap-sm">
                        <span
                          className={`material-symbols-outlined text-[20px] ${
                            isActive ? 'text-forest-green' : 'text-emerald-green'
                          }`}
                          aria-hidden="true"
                        >
                          {item.icon}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-emerald-green" aria-hidden="true" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {user && (
              <div className="pt-sm border-t border-border dark:border-dark-outline flex flex-col gap-xs">
                <span className="px-md pb-xs font-label text-label-sm uppercase tracking-wider text-neutral-40">
                  Traveler Account
                </span>
                {[
                  { to: '/account', label: 'Profile Dashboard', icon: 'dashboard' },
                  { to: '/account/favorites', label: 'My Favorites', icon: 'favorite' },
                  { to: '/account/itineraries', label: 'My Itineraries', icon: 'event_note' },
                  { to: '/account/challenges', label: 'Explore & Play', icon: 'emoji_events' },
                  { to: '/account/settings', label: 'Account Settings', icon: 'settings' },
                ].map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-sm px-md py-sm rounded-btn text-dark-text dark:text-white hover:bg-soft-mint dark:hover:bg-dark-primary-container font-label text-label-md transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px] text-forest-green dark:text-primary-90">
                      {link.icon}
                    </span>
                    <span>{link.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Drawer Footer: Language Selector & Auth Actions */}
          <div className="p-base border-t border-border dark:border-dark-outline bg-warm-cream/60 dark:bg-dark-surface flex flex-col gap-sm">
            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-sm uppercase tracking-wider text-neutral-40 dark:text-dark-on-surface-variant">
                Language
              </span>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-md py-sm rounded-md bg-white dark:bg-dark-surface-container border border-border dark:border-dark-outline font-body text-body-md text-dark-text dark:text-white"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.code} {l.native !== l.code ? `(${l.native})` : ''}
                  </option>
                ))}
              </select>
            </label>

            {user ? (
              <button
                type="button"
                onClick={async () => {
                  setMobileOpen(false);
                  await handleSignOut();
                }}
                className="w-full py-sm rounded-btn border border-border bg-white text-error font-label text-label-md inline-flex items-center justify-center gap-xs hover:bg-warm-cream"
              >
                <span className="material-symbols-outlined text-[18px]">logout</span>
                <span>Sign Out</span>
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-sm pt-xs">
                <Link
                  to="/signin"
                  onClick={() => setMobileOpen(false)}
                  className="py-sm rounded-btn border border-border bg-white text-center font-label text-label-md text-forest-green"
                >
                  {t('signIn')}
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="py-sm rounded-btn bg-forest-green text-white text-center font-label text-label-md"
                >
                  {t('getStarted')}
                </Link>
              </div>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
