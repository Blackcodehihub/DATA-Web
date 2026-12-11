import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DestinationCard from '../components/DestinationCard';
import ScrollReveal3D from '../components/ScrollReveal3D';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/destinations';

const EXPERIENCES = [
  {
    icon: 'hiking',
    title: 'Nature and Hiking',
    desc: 'Mountain ridges and scenic trails.',
    category: 'Mountains',
  },
  {
    icon: 'beach_access',
    title: 'Beach and Coastal Adventures',
    desc: 'Shoreline parks and clear waters.',
    category: 'Beaches',
  },
  {
    icon: 'water',
    title: 'Relaxation and Springs',
    desc: 'Cool freshwater pools and shade.',
    category: 'Springs',
  },
  {
    icon: 'account_balance',
    title: 'Culture and Heritage',
    desc: 'Historic churches and stories.',
    category: 'Heritage',
  },
  {
    icon: 'explore',
    title: 'Outdoor Activities',
    desc: 'QR quests and active routes.',
    category: 'Adventure',
  },
];

export default function ExplorePage() {
  const { destinations } = useApp();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('recommended');
  const [visibleCount, setVisibleCount] = useState(6);

  const recommended = destinations.slice(0, 3);
  const popular = destinations.filter((d) => d.destination_type === 'Popular Attraction').slice(0, 3);
  const hiddenGems = destinations.filter((d) => d.is_hidden_gem).slice(0, 2);

  const filtered = useMemo(() => {
    let list = [...destinations];
    if (selectedCategory !== 'All') {
      list = list.filter((d) => d.category === selectedCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.area.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q) ||
          d.short_description.toLowerCase().includes(q)
      );
    }
    if (sortBy === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'category') {
      list.sort((a, b) => a.category.localeCompare(b.category));
    }
    return list;
  }, [destinations, selectedCategory, search, sortBy]);

  const clearFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setSortBy('recommended');
    setVisibleCount(6);
  };

  return (
    <div className="min-h-screen flex flex-col bg-warm-cream dark:bg-dark-surface">
      <Navbar />

      <main className="flex-1">
        {/* 1. PAGE HEADER & 2. CATEGORY FILTERS */}
        <section
          aria-label="Explore Header"
          className="bg-white dark:bg-dark-surface-container border-b border-border dark:border-dark-outline py-xl lg:py-2xl"
        >
          <div className="max-w-[1280px] mx-auto px-base md:px-xl flex flex-col gap-lg">
            <div className="max-w-2xl flex flex-col gap-sm">
              <span className="font-label text-label-md uppercase tracking-widest text-emerald-green">
                EXPLORE DALAGUETE
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-text dark:text-white">
                Find Your Next Adventure.
              </h1>
              <p className="font-body text-body-lg text-neutral-40 dark:text-dark-on-surface-variant">
                Discover beautiful places, explore local attractions, and find experiences that match your interests.
              </p>
            </div>

            {/* Search + Category Chips */}
            <div className="flex flex-col gap-base">
              <div className="w-full max-w-2xl relative flex items-center">
                <span
                  className="material-symbols-outlined text-[20px] text-neutral-40 absolute left-base pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <label htmlFor="explore-search" className="sr-only">
                  What would you like to explore?
                </label>
                <input
                  id="explore-search"
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="What would you like to explore?"
                  className="w-full pl-2xl pr-base py-md rounded-md bg-warm-cream/60 dark:bg-dark-surface border border-border dark:border-dark-outline text-body-md text-dark-text dark:text-white placeholder:text-neutral-40 focus:border-forest-green focus:ring-1 focus:ring-forest-green"
                />
              </div>

              <div role="tablist" aria-label="Destination categories" className="flex flex-wrap items-center gap-sm">
                {['All', ...CATEGORIES.map((c) => c.id)].map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-base py-sm rounded-full font-label text-label-md transition-colors duration-state-change ${
                        active
                          ? 'bg-forest-green text-white'
                          : 'bg-soft-mint text-forest-green hover:bg-emerald-green hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 3. RECOMMENDED FOR YOU */}
        <section
          aria-labelledby="rec-heading"
          className="max-w-[1280px] mx-auto px-base md:px-xl py-2xl flex flex-col gap-lg"
        >
          <div className="flex flex-wrap items-end justify-between gap-sm">
            <h2
              id="rec-heading"
              className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white"
            >
              Recommended for You
            </h2>
            <span className="font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant">
              Curated Dalaguete highlights
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-xl items-stretch">
            {recommended.map((dest, idx) => (
              <ScrollReveal3D key={dest.id} variant="flip-up" delay={idx * 90} className="h-full">
                <DestinationCard destination={dest} />
              </ScrollReveal3D>
            ))}
          </div>
        </section>

        {/* 4. POPULAR DESTINATIONS & 5. DISCOVER HIDDEN GEMS */}
        <section
          aria-labelledby="hidden-gems-heading"
          className="bg-white dark:bg-dark-surface-container-low border-y border-border dark:border-dark-outline py-2xl"
        >
          <div className="max-w-[1280px] mx-auto px-base md:px-xl flex flex-col gap-2xl">
            {/* Popular Destinations */}
            <div className="flex flex-col gap-lg">
              <div className="flex flex-wrap items-end justify-between gap-sm">
                <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white">
                  Popular Destinations
                </h2>
                <Link
                  to="/destinations"
                  className="font-label text-label-md text-forest-green dark:text-primary-90 hover:text-emerald-green"
                >
                  Browse directory →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
                {popular.map((dest) => (
                  <Link
                    key={dest.id}
                    to={`/destinations/${dest.slug}`}
                    className="rounded-lg border border-border dark:border-dark-outline bg-warm-cream/40 dark:bg-dark-surface-container overflow-hidden flex flex-col hover:border-emerald-green transition-colors"
                  >
                    <img
                      src={dest.image_url}
                      alt={dest.name}
                      loading="lazy"
                      className="w-full h-44 object-cover"
                    />
                    <div className="p-base flex flex-col gap-xs">
                      <span className="font-label text-label-sm text-emerald-green">{dest.category}</span>
                      <h3 className="font-title text-title-md text-dark-text dark:text-white">{dest.name}</h3>
                      <p className="font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant line-clamp-2">
                        {dest.short_description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Hidden Gems (Editorial Layout) */}
            <div className="flex flex-col gap-lg pt-lg border-t border-border dark:border-dark-outline">
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-md uppercase tracking-wider text-emerald-green">
                  Editorial Picks
                </span>
                <h2
                  id="hidden-gems-heading"
                  className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white"
                >
                  Discover Hidden Gems
                </h2>
                <p className="font-body text-body-lg text-neutral-40 dark:text-dark-on-surface-variant">
                  Explore lesser-known places and experiences waiting to be discovered.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-stretch">
                {hiddenGems.map((gem, idx) => (
                  <ScrollReveal3D
                    key={gem.id}
                    variant={idx === 0 ? 'tilt-left' : 'tilt-right'}
                    delay={idx * 100}
                    className={idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'}
                  >
                    <Link
                      to={`/destinations/${gem.slug}`}
                      className="relative rounded-xl overflow-hidden min-h-[320px] h-full flex items-end bg-forest-green group"
                    >
                      <img
                        src={gem.image_url}
                        alt={gem.name}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-surface-enter"
                      />
                      <div className="absolute inset-0 bg-forest-green/75" />
                      <div className="relative z-10 p-xl flex flex-col gap-xs text-white max-w-lg">
                        <span className="font-label text-label-sm px-sm py-xs rounded-full bg-forest-green border border-muted-gold/50 text-muted-gold self-start">
                          Hidden {gem.category}
                        </span>
                        <h3 className="font-display text-headline-md text-white">{gem.name}</h3>
                        <p className="font-body text-body-md text-soft-mint">{gem.short_description}</p>
                      </div>
                    </Link>
                  </ScrollReveal3D>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. EXPLORE BY EXPERIENCE */}
        <section
          aria-labelledby="exp-heading"
          className="max-w-[1280px] mx-auto px-base md:px-xl py-2xl flex flex-col gap-lg"
        >
          <h2
            id="exp-heading"
            className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white"
          >
            Explore by Experience
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
            {EXPERIENCES.map((exp) => (
              <button
                key={exp.title}
                type="button"
                onClick={() => {
                  setSelectedCategory(exp.category);
                  document.getElementById('results-heading')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-left bg-white dark:bg-dark-surface-container rounded-lg border border-border dark:border-dark-outline p-lg flex flex-col gap-sm hover:border-emerald-green transition-colors"
              >
                <span className="material-symbols-outlined text-[24px] text-forest-green dark:text-primary-90" aria-hidden="true">
                  {exp.icon}
                </span>
                <h3 className="font-title text-title-md text-dark-text dark:text-white">{exp.title}</h3>
                <p className="font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant">
                  {exp.desc}
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* 7. DESTINATION RESULTS & DYNAMIC EMPTY STATE */}
        <section
          aria-labelledby="results-heading"
          className="max-w-[1280px] mx-auto px-base md:px-xl pb-3xl flex flex-col gap-lg"
        >
          <div className="bg-white dark:bg-dark-surface-container rounded-lg border border-border dark:border-dark-outline p-lg flex flex-wrap items-center justify-between gap-base">
            <div>
              <h2 id="results-heading" className="font-display text-headline-md text-dark-text dark:text-white">
                Destination Results
              </h2>
              <span className="font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant">
                Showing {Math.min(visibleCount, filtered.length)} of {filtered.length} matching destinations
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-sm">
              <select
                aria-label="Sort destinations"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-md py-sm rounded-btn border border-border dark:border-dark-outline bg-white dark:bg-dark-surface font-body text-body-md text-dark-text dark:text-white"
              >
                <option value="recommended">Sort: Recommended</option>
                <option value="name">Name: A to Z</option>
                <option value="category">Category</option>
              </select>
              <button
                type="button"
                onClick={clearFilters}
                className="px-md py-sm rounded-btn border border-border dark:border-dark-outline text-forest-green dark:text-primary-90 font-label text-label-md hover:bg-soft-mint dark:hover:bg-dark-primary-container"
              >
                Clear Filters
              </button>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white dark:bg-dark-surface-container rounded-lg border border-dashed border-border dark:border-dark-outline p-2xl flex flex-col items-center text-center gap-base">
              <span className="w-14 h-14 rounded-full bg-soft-mint text-forest-green inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
                  search_off
                </span>
              </span>
              <div className="flex flex-col gap-xs max-w-md">
                <h3 className="font-title text-title-lg text-dark-text dark:text-white">
                  No destinations found.
                </h3>
                <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant">
                  Try another search or adjust your selected filters.
                </p>
              </div>
              <button
                type="button"
                onClick={clearFilters}
                className="px-lg py-md rounded-btn bg-forest-green text-white font-label text-label-lg hover:bg-emerald-green"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-xl items-stretch">
                {filtered.slice(0, visibleCount).map((dest) => (
                  <DestinationCard key={dest.id} destination={dest} />
                ))}
              </div>
              {visibleCount < filtered.length && (
                <div className="flex justify-center pt-sm">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + 6)}
                    className="px-xl py-md rounded-btn border border-border dark:border-dark-outline bg-white dark:bg-dark-surface-container text-forest-green dark:text-primary-90 font-label text-label-lg hover:bg-soft-mint"
                  >
                    Load More Destinations
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
