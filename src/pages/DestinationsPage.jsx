import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DestinationCard from '../components/DestinationCard';
import { useApp } from '../context/AppContext';
import { AREAS, CATEGORIES, DESTINATION_TYPES } from '../data/destinations';

const PAGE_SIZE = 6;

export default function DestinationsPage() {
  const { destinations } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [destType, setDestType] = useState('All');
  const [area, setArea] = useState('All');
  const [sortBy, setSortBy] = useState('recommended');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const qParam = searchParams.get('q');
    const cParam = searchParams.get('category');
    if (qParam !== null) setQuery(qParam);
    if (cParam !== null) setCategory(cParam);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = [...destinations];
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.area.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q) ||
          d.short_description.toLowerCase().includes(q)
      );
    }
    if (category !== 'All') list = list.filter((d) => d.category === category);
    if (destType !== 'All') list = list.filter((d) => d.destination_type === destType);
    if (area !== 'All') list = list.filter((d) => d.area === area);

    if (sortBy === 'az') list.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === 'za') list.sort((a, b) => b.name.localeCompare(a.name));
    else if (sortBy === 'recent') list.reverse();

    return list;
  }, [destinations, query, category, destType, area, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const featured = destinations[0];

  const clearFilters = () => {
    setQuery('');
    setCategory('All');
    setDestType('All');
    setArea('All');
    setSortBy('recommended');
    setPage(1);
    setSearchParams({});
  };

  return (
    <div className="min-h-screen flex flex-col bg-warm-cream dark:bg-dark-surface">
      <Navbar />

      <main className="flex-1">
        {/* 1. PAGE HEADER & 2. SEARCH AND FILTER AREA */}
        <section
          aria-label="Directory Header"
          className="bg-white dark:bg-dark-surface-container border-b border-border dark:border-dark-outline py-xl lg:py-2xl"
        >
          <div className="max-w-[1280px] mx-auto px-base md:px-xl flex flex-col gap-lg">
            <div className="max-w-2xl flex flex-col gap-sm">
              <span className="font-label text-label-md uppercase tracking-widest text-emerald-green">
                DESTINATION DIRECTORY
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-text dark:text-white">
                Explore All Destinations.
              </h1>
              <p className="font-body text-body-lg text-neutral-40 dark:text-dark-on-surface-variant">
                Browse destinations across Dalaguete and find the perfect places for your next adventure.
              </p>
            </div>

            <div className="bg-warm-cream/60 dark:bg-dark-surface rounded-lg border border-border dark:border-dark-outline p-base lg:p-lg flex flex-col gap-base">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-md items-center">
                {/* Search Field */}
                <div className="sm:col-span-2 lg:col-span-4 relative flex items-center">
                  <span
                    className="material-symbols-outlined text-[20px] text-neutral-40 absolute left-md pointer-events-none"
                    aria-hidden="true"
                  >
                    search
                  </span>
                  <label htmlFor="dir-search" className="sr-only">
                    Search by destination name
                  </label>
                  <input
                    id="dir-search"
                    type="search"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setPage(1);
                    }}
                    placeholder="Search by destination name..."
                    className="w-full pl-xl pr-base py-md rounded-md bg-white dark:bg-dark-surface-container border border-border dark:border-dark-outline text-body-md text-dark-text dark:text-white placeholder:text-neutral-40 focus:border-forest-green focus:ring-1 focus:ring-forest-green"
                  />
                </div>

                {/* Category */}
                <div className="lg:col-span-2">
                  <select
                    aria-label="Filter by category"
                    value={category}
                    onChange={(e) => {
                      setCategory(e.target.value);
                      setPage(1);
                    }}
                    className="w-full px-md py-md rounded-md bg-white dark:bg-dark-surface-container border border-border dark:border-dark-outline text-body-md text-dark-text dark:text-white"
                  >
                    <option value="All">Category: All</option>
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Destination Type */}
                <div className="lg:col-span-2">
                  <select
                    aria-label="Filter by destination type"
                    value={destType}
                    onChange={(e) => {
                      setDestType(e.target.value);
                      setPage(1);
                    }}
                    className="w-full px-md py-md rounded-md bg-white dark:bg-dark-surface-container border border-border dark:border-dark-outline text-body-md text-dark-text dark:text-white"
                  >
                    {DESTINATION_TYPES.map((dt) => (
                      <option key={dt} value={dt}>
                        {dt === 'All' ? 'Type: All' : dt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Location / Area */}
                <div className="lg:col-span-2">
                  <select
                    aria-label="Filter by location or area"
                    value={area}
                    onChange={(e) => {
                      setArea(e.target.value);
                      setPage(1);
                    }}
                    className="w-full px-md py-md rounded-md bg-white dark:bg-dark-surface-container border border-border dark:border-dark-outline text-body-md text-dark-text dark:text-white"
                  >
                    {AREAS.map((a) => (
                      <option key={a} value={a}>
                        {a === 'All' ? 'Area: All' : a}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Sort By */}
                <div className="lg:col-span-2">
                  <select
                    aria-label="Sort destinations"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-md py-md rounded-md bg-white dark:bg-dark-surface-container border border-border dark:border-dark-outline text-body-md text-dark-text dark:text-white"
                  >
                    <option value="recommended">Sort: Recommended</option>
                    <option value="az">Name A–Z</option>
                    <option value="za">Name Z–A</option>
                    <option value="recent">Recently Added</option>
                  </select>
                </div>
              </div>

              {/* Active Filter Indicators & Actions */}
              <div className="flex flex-wrap items-center justify-between gap-base pt-sm border-t border-border dark:border-dark-outline">
                <div className="flex flex-wrap items-center gap-sm">
                  <span className="font-label text-label-md text-neutral-40 dark:text-dark-on-surface-variant">
                    Active filters:
                  </span>
                  <button
                    type="button"
                    onClick={() => setCategory('All')}
                    className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-soft-mint text-forest-green font-label text-label-md"
                  >
                    <span>Category: {category}</span>
                    {category !== 'All' && (
                      <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                        close
                      </span>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setArea('All')}
                    className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-soft-mint text-forest-green font-label text-label-md"
                  >
                    <span>Area: {area === 'All' ? 'All Areas' : area}</span>
                    {area !== 'All' && (
                      <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                        close
                      </span>
                    )}
                  </button>
                  {destType !== 'All' && (
                    <button
                      type="button"
                      onClick={() => setDestType('All')}
                      className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-soft-mint text-forest-green font-label text-label-md"
                    >
                      <span>Type: {destType}</span>
                      <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                        close
                      </span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-sm">
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="px-md py-sm rounded-btn border border-border bg-white text-forest-green font-label text-label-md hover:bg-soft-mint"
                  >
                    Clear Filters
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. FEATURED DESTINATION BANNER */}
        {featured && (
          <section aria-label="Featured Directory Destination" className="max-w-[1280px] mx-auto px-base md:px-xl pt-2xl">
            <article className="bg-forest-green text-white rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-sm">
              <div className="lg:col-span-6 relative min-h-[240px] lg:min-h-[280px]">
                <img
                  src={featured.image_url}
                  alt={featured.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 p-xl lg:p-2xl flex flex-col justify-between gap-base">
                <div className="flex flex-col gap-sm">
                  <span className="font-label text-label-md uppercase tracking-widest text-muted-gold">
                    Featured Destination
                  </span>
                  <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-white">
                    {featured.name}
                  </h2>
                  <p className="font-body text-body-lg text-soft-mint">
                    Dalaguete's signature highland ridge in {featured.area}, offering cool mountain air and panoramic views across southern Cebu.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-base pt-base border-t border-emerald-green/40">
                  <span className="font-body text-body-sm text-soft-mint">
                    {featured.area}, Dalaguete · Details verified when available
                  </span>
                  <Link
                    to={`/destinations/${featured.slug}`}
                    className="px-lg py-md rounded-btn bg-muted-gold text-dark-text font-label text-label-lg hover:bg-warm-cream shrink-0"
                  >
                    Explore
                  </Link>
                </div>
              </div>
            </article>
          </section>
        )}

        {/* 3. DESTINATION DIRECTORY GRID */}
        <section
          aria-labelledby="dir-grid-heading"
          className="max-w-[1280px] mx-auto px-base md:px-xl py-2xl flex flex-col gap-xl"
        >
          <div className="flex flex-wrap items-end justify-between gap-base">
            <div>
              <h2
                id="dir-grid-heading"
                className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white"
              >
                All Destinations
              </h2>
              <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant">
                Showing {paginated.length} of {filtered.length} Dalaguete destinations
              </p>
            </div>
            <span className="font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant">
              Hours and fees displayed only when verified
            </span>
          </div>

          {paginated.length === 0 ? (
            <div className="bg-white dark:bg-dark-surface-container rounded-lg border border-dashed border-border dark:border-dark-outline p-2xl flex flex-col items-center justify-center text-center gap-sm">
              <span className="material-symbols-outlined text-[32px] text-forest-green dark:text-primary-90" aria-hidden="true">
                search_off
              </span>
              <h3 className="font-title text-title-lg text-dark-text dark:text-white">
                No destinations found.
              </h3>
              <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant">
                Try adjusting your search or selected filters.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-xs px-lg py-sm rounded-btn bg-forest-green text-white font-label text-label-md hover:bg-emerald-green"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-xl items-stretch">
                {paginated.map((dest) => (
                  <DestinationCard key={dest.id} destination={dest} buttonStyle="solid" imageHeight="h-48" />
                ))}
              </div>

              {/* 5. PAGINATION */}
              {totalPages > 1 && (
                <nav aria-label="Directory Pagination" className="flex items-center justify-center gap-sm pt-base">
                  <button
                    type="button"
                    disabled={safePage === 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="px-md py-sm rounded-btn border border-border bg-white font-label text-label-md text-forest-green disabled:text-neutral-40 disabled:cursor-not-allowed hover:bg-soft-mint"
                  >
                    Previous
                  </button>
                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((num) => (
                    <button
                      key={num}
                      type="button"
                      aria-current={safePage === num ? 'page' : undefined}
                      onClick={() => setPage(num)}
                      className={`w-10 h-10 rounded-btn font-label text-label-md transition-colors ${
                        safePage === num
                          ? 'bg-forest-green text-white'
                          : 'border border-border bg-white text-dark-text hover:bg-soft-mint'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                  <button
                    type="button"
                    disabled={safePage === totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="px-md py-sm rounded-btn border border-border bg-white font-label text-label-md text-forest-green disabled:text-neutral-40 disabled:cursor-not-allowed hover:bg-soft-mint"
                  >
                    Next
                  </button>
                </nav>
              )}
            </>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
