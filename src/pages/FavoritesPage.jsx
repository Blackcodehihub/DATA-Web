import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import AccountLayout from '../components/AccountLayout';
import { useApp } from '../context/AppContext';
import { CATEGORIES, MEDIA } from '../data/destinations';

export default function FavoritesPage() {
  const { destinations, favorites, toggleFavorite } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [confirmTarget, setConfirmTarget] = useState(null);

  const savedDestinations = useMemo(() => {
    const ordered = favorites
      .map((id) => destinations.find((d) => d.id === id))
      .filter(Boolean);

    let list = ordered;
    if (category !== 'All') {
      list = list.filter((d) => d.category === category);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.area.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q)
      );
    }
    if (sortBy === 'az') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [destinations, favorites, category, search, sortBy]);

  const clearFilters = () => {
    setSearch('');
    setCategory('All');
    setSortBy('newest');
  };

  return (
    <AccountLayout>
      {/* 1. PAGE HEADER & SEARCH/FILTER */}
      <section
        aria-label="Favorites Header"
        className="bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-lg lg:p-xl flex flex-col gap-sm shadow-sm"
      >
        <div className="flex items-center gap-sm">
          <span className="w-10 h-10 rounded-full bg-soft-mint text-forest-green inline-flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[22px] material-symbols-filled" aria-hidden="true">
              favorite
            </span>
          </span>
          <h1 className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white">
            My Favorite Destinations.
          </h1>
        </div>
        <p className="font-body text-body-lg text-neutral-40 dark:text-dark-on-surface-variant">
          Keep the places you love in one place and plan your next adventure.
        </p>

        <div className="pt-base mt-xs border-t border-border dark:border-dark-outline grid grid-cols-1 sm:grid-cols-12 gap-sm items-center">
          <div className="sm:col-span-5 relative flex items-center">
            <span
              className="material-symbols-outlined text-[18px] text-neutral-40 absolute left-md pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              aria-label="Search favorites"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search favorites..."
              className="w-full pl-xl pr-base py-sm rounded-md bg-warm-cream/60 dark:bg-dark-surface border border-border dark:border-dark-outline text-body-md text-dark-text dark:text-white"
            />
          </div>
          <div className="sm:col-span-3">
            <select
              aria-label="Category filter"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-md py-sm rounded-md bg-white dark:bg-dark-surface border border-border dark:border-dark-outline text-body-md text-dark-text dark:text-white"
            >
              <option value="All">Category: All</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <select
              aria-label="Sort favorites"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-md py-sm rounded-md bg-white dark:bg-dark-surface border border-border dark:border-dark-outline text-body-md text-dark-text dark:text-white"
            >
              <option value="newest">Newest</option>
              <option value="az">Name A–Z</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <button
              type="button"
              onClick={clearFilters}
              className="w-full py-sm rounded-btn border border-border bg-white text-forest-green font-label text-label-md hover:bg-soft-mint"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </section>

      {/* 3. FAVORITE DESTINATION GRID OR EMPTY STATE */}
      {favorites.length === 0 ? (
        <section className="bg-white dark:bg-dark-surface-container rounded-xl border border-dashed border-border p-2xl flex flex-col items-center text-center gap-base">
          <img
            src={MEDIA.heroPanorama}
            alt="Dalaguete landscape"
            className="w-36 h-24 rounded-lg object-cover border border-border"
          />
          <h2 className="font-display text-headline-md text-dark-text dark:text-white">
            No Favorites Yet.
          </h2>
          <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant max-w-md">
            You haven't saved any destinations yet. Start exploring Dalaguete and save the places you would love to visit.
          </p>
          <Link
            to="/destinations"
            className="px-lg py-sm rounded-btn bg-forest-green text-white font-label text-label-md hover:bg-emerald-green"
          >
            Explore Destinations
          </Link>
        </section>
      ) : savedDestinations.length === 0 ? (
        <section className="bg-white dark:bg-dark-surface-container rounded-xl border border-dashed border-border p-xl flex flex-col items-center text-center gap-sm">
          <span className="material-symbols-outlined text-[28px] text-forest-green">search_off</span>
          <h2 className="font-title text-title-lg text-dark-text dark:text-white">
            No matching favorites found.
          </h2>
          <button
            type="button"
            onClick={clearFilters}
            className="px-lg py-sm rounded-btn bg-forest-green text-white font-label text-label-md"
          >
            Clear Filters
          </button>
        </section>
      ) : (
        <section
          aria-label="Saved Favorite Destinations"
          className="grid grid-cols-1 md:grid-cols-2 gap-xl items-stretch"
        >
          {savedDestinations.map((dest) => (
            <article
              key={dest.id}
              className="bg-white dark:bg-dark-surface-container rounded-lg border border-border dark:border-dark-outline overflow-hidden flex flex-col shadow-sm"
            >
              <div className="relative">
                <Link to={`/destinations/${dest.slug}`}>
                  <img src={dest.image_url} alt={dest.name} className="w-full h-48 object-cover" />
                </Link>
                <span
                  aria-label="Saved to favorites"
                  className="absolute top-md right-md w-9 h-9 rounded-full bg-white text-error inline-flex items-center justify-center shadow-sm"
                >
                  <span className="material-symbols-outlined text-[20px] material-symbols-filled" aria-hidden="true">
                    favorite
                  </span>
                </span>
              </div>
              <div className="p-lg flex-1 flex flex-col justify-between gap-base">
                <div className="flex flex-col gap-xs">
                  <span className="px-md py-xs rounded-full bg-soft-mint text-forest-green font-label text-label-sm self-start">
                    {dest.category}
                  </span>
                  <Link to={`/destinations/${dest.slug}`}>
                    <h2 className="font-title text-title-lg text-dark-text dark:text-white hover:text-emerald-green">
                      {dest.name}
                    </h2>
                  </Link>
                  <span className="font-body text-body-sm text-neutral-40">{dest.area}, Dalaguete</span>
                  <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant line-clamp-2">
                    {dest.short_description}
                  </p>
                </div>
                <div className="pt-md border-t border-border dark:border-dark-outline flex flex-wrap items-center justify-between gap-sm">
                  <Link
                    to={`/destinations/${dest.slug}`}
                    className="px-md py-sm rounded-btn bg-forest-green text-white font-label text-label-md hover:bg-emerald-green"
                  >
                    View Details
                  </Link>
                  <button
                    type="button"
                    onClick={() => setConfirmTarget(dest)}
                    className="px-md py-sm rounded-btn border border-border bg-white text-error font-label text-label-sm hover:bg-warm-cream"
                  >
                    Remove from Favorites
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* REMOVE CONFIRMATION DIALOG */}
      {confirmTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Remove Favorite"
          className="fixed inset-0 z-50 bg-forest-green/70 flex items-center justify-center p-base"
        >
          <div className="max-w-md w-full bg-white rounded-xl border border-border p-xl shadow-xl flex flex-col gap-base">
            <div className="flex items-center gap-sm">
              <span className="w-10 h-10 rounded-full bg-warm-cream text-error inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  delete_outline
                </span>
              </span>
              <h2 className="font-title text-title-lg text-dark-text">Remove Favorite?</h2>
            </div>
            <p className="font-body text-body-md text-neutral-40">
              Are you sure you want to remove <strong>{confirmTarget.name}</strong> from your favorites?
            </p>
            <div className="flex items-center justify-end gap-sm pt-xs">
              <button
                type="button"
                onClick={() => setConfirmTarget(null)}
                className="px-md py-sm rounded-btn border border-border bg-white text-dark-text font-label text-label-md"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  await toggleFavorite(confirmTarget.id);
                  setConfirmTarget(null);
                }}
                className="px-md py-sm rounded-btn bg-error text-white font-label text-label-md"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </AccountLayout>
  );
}
