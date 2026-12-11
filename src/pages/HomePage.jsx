import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DestinationCard from '../components/DestinationCard';
import ScrollReveal3D, { Tilt3D } from '../components/ScrollReveal3D';
import { useApp } from '../context/AppContext';
import { CATEGORIES, HOMEPAGE_GALLERY, MEDIA } from '../data/destinations';

export default function HomePage() {
  const { destinations, t } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [heroScroll, setHeroScroll] = useState(0);
  const navigate = useNavigate();

  const featuredDestinations = destinations.filter((d) => d.is_featured).slice(0, 6);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let rafId = null;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        setHeroScroll(Math.min(window.scrollY, 560));
        rafId = null;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    navigate(q ? `/destinations?q=${encodeURIComponent(q)}` : '/destinations');
  };

  const videoTransform = `translate3d(0, ${(heroScroll * 0.18).toFixed(1)}px, 0) scale(${(
    1 +
    heroScroll * 0.00025
  ).toFixed(4)})`;
  const heroContentTransform = `perspective(1200px) translate3d(0, ${(heroScroll * 0.08).toFixed(
    1
  )}px, 0) rotateX(${(heroScroll * -0.014).toFixed(2)}deg)`;

  return (
    <div className="min-h-screen flex flex-col bg-warm-cream dark:bg-dark-surface overflow-x-clip">
      <Navbar />

      <main className="flex-1">
        {/* 2. HERO SECTION WITH 3D SCROLL PARALLAX */}
        <section aria-label="Hero" className="relative bg-forest-green overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster={MEDIA.heroPanorama}
            aria-label="Scenic Dalaguete, Cebu video backdrop"
            style={{ transform: videoTransform }}
            className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
          >
            <source src={`${import.meta.env.BASE_URL}videos/home-hero.mp4`} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-forest-green/85 via-forest-green/60 to-forest-green/25" />

          <div
            style={{ transform: heroContentTransform }}
            className="relative z-10 max-w-[1280px] mx-auto px-base md:px-xl py-2xl lg:py-3xl grid grid-cols-1 lg:grid-cols-12 gap-xl items-center will-change-transform"
          >
            <div className="lg:col-span-8 flex flex-col gap-lg">
              <span className="font-label text-label-md uppercase tracking-widest text-muted-gold bg-forest-green px-md py-xs rounded-full self-start border border-muted-gold/40">
                {t('heroBadge')}
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-white text-balance">
                {t('heroTitle')}
              </h1>
              <p className="font-body text-body-lg text-soft-mint max-w-prose text-pretty">
                {t('heroSubtitle')}
              </p>

              {/* Prominent Destination Search Field */}
              <form
                onSubmit={handleHeroSearch}
                className="w-full max-w-2xl bg-white rounded-lg p-sm flex flex-col sm:flex-row items-stretch sm:items-center gap-sm shadow-sm border border-border"
              >
                <div className="relative flex-1 flex items-center">
                  <span
                    className="material-symbols-outlined text-[20px] text-neutral-40 absolute left-md pointer-events-none"
                    aria-hidden="true"
                  >
                    search
                  </span>
                  <label htmlFor="hero-search" className="sr-only">
                    Search destinations, attractions, or activities
                  </label>
                  <input
                    id="hero-search"
                    type="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={t('heroSearchPlaceholder')}
                    className="w-full pl-xl pr-base py-md rounded-md border-0 text-body-md text-dark-text placeholder:text-neutral-40 focus:ring-0"
                  />
                </div>
                <button
                  type="submit"
                  className="px-lg py-md rounded-btn bg-forest-green text-white font-label text-label-lg hover:bg-emerald-green transition-colors duration-state-change shrink-0"
                >
                  {t('search')}
                </button>
              </form>

              {/* Primary & Secondary Actions */}
              <div className="flex flex-wrap items-center gap-base pt-xs">
                <Link
                  to="/destinations"
                  className="px-xl py-md rounded-btn bg-emerald-green text-white font-label text-label-lg hover:bg-forest-green border border-emerald-green transition-colors duration-state-change"
                >
                  {t('exploreDestinations')}
                </Link>
                <Link
                  to="/map"
                  className="px-xl py-md rounded-btn bg-white text-forest-green font-label text-label-lg hover:bg-soft-mint transition-colors duration-state-change"
                >
                  {t('viewInteractiveMap')}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 3. INTRODUCTION SECTION */}
        <section
          aria-labelledby="intro-heading"
          className="reveal-3d-stage max-w-[1280px] mx-auto px-base md:px-xl py-2xl lg:py-3xl flex flex-col gap-xl"
        >
          <ScrollReveal3D variant="rise" className="max-w-2xl flex flex-col gap-sm">
            <h2
              id="intro-heading"
              className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white"
            >
              Your Next Adventure Starts Here
            </h2>
            <p className="font-body text-body-lg text-neutral-40 dark:text-dark-on-surface-variant text-pretty">
              Discover the places, experiences, and stories that make Dalaguete special. D.A.T.A. brings useful tourism information together in one convenient platform.
            </p>
          </ScrollReveal3D>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
            {[
              {
                icon: 'explore',
                title: 'Discover Places',
                desc: 'Find popular destinations and hidden attractions.',
                variant: 'tilt-left',
              },
              {
                icon: 'map',
                title: 'Explore with Ease',
                desc: 'Locate destinations and view travel information.',
                variant: 'flip-up',
              },
              {
                icon: 'temple_buddhist',
                title: 'Experience More',
                desc: 'Learn about local culture and activities.',
                variant: 'tilt-right',
              },
            ].map((item, idx) => (
              <ScrollReveal3D key={item.title} variant={item.variant} delay={idx * 90} className="h-full">
                <Tilt3D className="h-full rounded-lg" maxTilt={5}>
                  <div className="h-full bg-white dark:bg-dark-surface-container rounded-lg border border-border dark:border-dark-outline p-lg flex items-start gap-base">
                    <span className="w-11 h-11 rounded-md bg-soft-mint text-forest-green inline-flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                        {item.icon}
                      </span>
                    </span>
                    <div className="flex flex-col gap-xs">
                      <h3 className="font-title text-title-md text-dark-text dark:text-white">{item.title}</h3>
                      <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </Tilt3D>
              </ScrollReveal3D>
            ))}
          </div>
        </section>

        {/* 4. FEATURED DESTINATIONS */}
        <section
          aria-labelledby="featured-heading"
          className="reveal-3d-stage bg-white dark:bg-dark-surface-container-low border-y border-border dark:border-dark-outline py-2xl lg:py-3xl"
        >
          <div className="max-w-[1280px] mx-auto px-base md:px-xl flex flex-col gap-xl">
            <ScrollReveal3D
              variant="rise"
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-base"
            >
              <div className="flex flex-col gap-xs">
                <h2
                  id="featured-heading"
                  className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white"
                >
                  {t('featuredDestinations')}
                </h2>
                <p className="font-body text-body-lg text-neutral-40 dark:text-dark-on-surface-variant">
                  Explore some of the destinations that make Dalaguete worth visiting.
                </p>
              </div>
              <Link
                to="/destinations"
                className="px-lg py-md rounded-btn border border-border dark:border-dark-outline bg-warm-cream dark:bg-dark-surface text-forest-green dark:text-primary-90 font-label text-label-lg hover:bg-soft-mint transition-colors duration-state-change shrink-0 self-start sm:self-auto"
              >
                {t('viewAllDestinations')}
              </Link>
            </ScrollReveal3D>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-xl items-stretch">
              {featuredDestinations.map((dest, idx) => (
                <ScrollReveal3D
                  key={dest.id}
                  variant={idx % 3 === 0 ? 'tilt-left' : idx % 3 === 2 ? 'tilt-right' : 'flip-up'}
                  delay={(idx % 3) * 90}
                  className="h-full"
                >
                  <DestinationCard destination={dest} imageHeight="h-56" />
                </ScrollReveal3D>
              ))}
            </div>
          </div>
        </section>

        {/* 5. EXPLORE BY CATEGORY */}
        <section
          aria-labelledby="cat-heading"
          className="reveal-3d-stage max-w-[1280px] mx-auto px-base md:px-xl py-2xl lg:py-3xl flex flex-col gap-xl"
        >
          <ScrollReveal3D variant="rise" className="flex flex-col gap-xs">
            <h2
              id="cat-heading"
              className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white"
            >
              {t('findYourAdventure')}
            </h2>
          </ScrollReveal3D>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
            {CATEGORIES.map((cat, idx) => (
              <ScrollReveal3D
                key={cat.id}
                variant="flip-up"
                delay={(idx % 3) * 80}
                className="h-full"
              >
                <Tilt3D className="h-full rounded-lg" maxTilt={5}>
                  <Link
                    to={`/destinations?category=${encodeURIComponent(cat.id)}`}
                    className="h-full bg-white dark:bg-dark-surface-container rounded-lg border border-border dark:border-dark-outline p-lg flex items-start gap-base hover:border-emerald-green transition-colors duration-state-change"
                  >
                    <span className="w-12 h-12 rounded-md bg-soft-mint text-forest-green inline-flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                        {cat.icon}
                      </span>
                    </span>
                    <div className="flex flex-col gap-xs">
                      <h3 className="font-title text-title-md text-dark-text dark:text-white">{cat.label}</h3>
                      <p className="font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant">
                        {cat.description}
                      </p>
                    </div>
                  </Link>
                </Tilt3D>
              </ScrollReveal3D>
            ))}
          </div>
        </section>

        {/* 6. INTERACTIVE MAP PROMOTION */}
        <section
          aria-labelledby="map-promo-heading"
          className="reveal-3d-stage max-w-[1280px] mx-auto px-base md:px-xl pb-2xl lg:pb-3xl"
        >
          <ScrollReveal3D variant="zoom-depth">
            <div className="bg-soft-mint dark:bg-dark-primary-container rounded-xl border border-border dark:border-dark-outline p-xl lg:p-2xl grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
              <div className="lg:col-span-5 flex flex-col gap-base">
                <span className="font-label text-label-md uppercase tracking-wider text-emerald-green dark:text-primary-90">
                  Interactive Map Preview
                </span>
                <h2
                  id="map-promo-heading"
                  className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white"
                >
                  {t('exploreOnMap')}
                </h2>
                <p className="font-body text-body-lg text-dark-text dark:text-soft-mint text-pretty">
                  Find destinations, discover nearby attractions, and understand where your next adventure takes you.
                </p>
                <div className="pt-xs">
                  <Link
                    to="/map"
                    className="inline-flex items-center gap-sm px-xl py-md rounded-btn bg-forest-green text-white font-label text-label-lg hover:bg-emerald-green transition-colors duration-state-change"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      map
                    </span>
                    <span>{t('openInteractiveMap')}</span>
                  </Link>
                </div>
              </div>

              {/* 3D Interactive Map Preview */}
              <div className="lg:col-span-7">
                <Tilt3D className="rounded-lg" maxTilt={4}>
                  <div className="bg-white dark:bg-dark-surface rounded-lg border border-border dark:border-dark-outline p-base sm:p-lg shadow-sm">
                    <div className="relative h-64 rounded-md bg-warm-cream border border-border overflow-hidden flex items-center justify-center">
                      <svg viewBox="0 0 600 260" className="w-full h-full" aria-hidden="true">
                        <path d="M0 190 Q150 150 300 185 T600 170" fill="none" stroke="#E4E8E2" strokeWidth="2" />
                        <path d="M0 130 Q180 95 340 135 T600 110" fill="none" stroke="#E4E8E2" strokeWidth="2" />
                        <path d="M0 70 Q160 40 310 75 T600 55" fill="none" stroke="#E4E8E2" strokeWidth="2" />
                        <path
                          d="M90 260 Q210 150 380 120 T560 30"
                          fill="none"
                          stroke="#24745C"
                          strokeOpacity="0.3"
                          strokeWidth="3"
                          strokeDasharray="6 6"
                        />
                      </svg>
                      <Link
                        to="/map?place=osmena-peak"
                        className="absolute top-10 left-6 sm:left-16 bg-white rounded-md border border-border px-md py-xs shadow-sm flex items-center gap-xs hover:border-emerald-green hover:-translate-y-0.5 transition-all"
                      >
                        <span className="material-symbols-outlined text-[18px] text-forest-green" aria-hidden="true">
                          location_on
                        </span>
                        <span className="font-label text-label-md text-dark-text">Osmeña Peak</span>
                      </Link>
                      <Link
                        to="/map?place=dalaguete-beach-park"
                        className="absolute bottom-10 right-6 sm:right-20 bg-white rounded-md border border-border px-md py-xs shadow-sm flex items-center gap-xs hover:border-emerald-green hover:-translate-y-0.5 transition-all"
                      >
                        <span className="material-symbols-outlined text-[18px] text-emerald-green" aria-hidden="true">
                          location_on
                        </span>
                        <span className="font-label text-label-md text-dark-text">Dalaguete Beach Park</span>
                      </Link>
                      <Link
                        to="/map?place=obong-spring"
                        className="absolute top-24 right-12 sm:right-44 bg-forest-green text-white rounded-md px-md py-xs shadow-sm flex items-center gap-xs hover:bg-emerald-green hover:-translate-y-0.5 transition-all"
                      >
                        <span className="material-symbols-outlined text-[18px] text-muted-gold" aria-hidden="true">
                          location_on
                        </span>
                        <span className="font-label text-label-md">Obong Spring</span>
                      </Link>
                    </div>
                  </div>
                </Tilt3D>
              </div>
            </div>
          </ScrollReveal3D>
        </section>

        {/* 7. EXPLORE AND PLAY PROMOTION */}
        <section aria-labelledby="play-heading" className="reveal-3d-stage bg-forest-green text-white py-2xl lg:py-3xl">
          <div className="max-w-[1280px] mx-auto px-base md:px-xl grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
            <ScrollReveal3D variant="tilt-left" className="lg:col-span-7 flex flex-col gap-base">
              <span className="font-label text-label-md uppercase tracking-widest text-muted-gold">
                Explore &amp; Play
              </span>
              <h2 id="play-heading" className="font-display text-headline-lg-mobile md:text-headline-lg text-white">
                Explore More. Discover More.
              </h2>
              <p className="font-body text-body-lg text-soft-mint max-w-prose text-pretty">
                Turn your trip into an adventure with local challenges, interesting facts, and destination discoveries.
              </p>
              <div className="pt-xs">
                <Link
                  to="/account/challenges"
                  className="inline-flex items-center gap-sm px-xl py-md rounded-btn bg-muted-gold text-dark-text font-label text-label-lg hover:bg-warm-cream transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    qr_code_scanner
                  </span>
                  <span>Discover Explore and Play</span>
                </Link>
              </div>
            </ScrollReveal3D>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-base">
              <ScrollReveal3D variant="flip-up" delay={100}>
                <Tilt3D className="rounded-lg" maxTilt={6}>
                  <div className="bg-emerald-green/40 border border-emerald-green rounded-lg p-lg flex flex-col gap-xs">
                    <span className="material-symbols-outlined text-[28px] text-muted-gold" aria-hidden="true">
                      qr_code_2
                    </span>
                    <span className="font-title text-title-md text-white">QR Check-Ins</span>
                    <span className="font-body text-body-sm text-soft-mint">
                      Scan markers at local landmarks
                    </span>
                  </div>
                </Tilt3D>
              </ScrollReveal3D>
              <ScrollReveal3D variant="flip-up" delay={200}>
                <Tilt3D className="rounded-lg" maxTilt={6}>
                  <div className="bg-emerald-green/40 border border-emerald-green rounded-lg p-lg flex flex-col gap-xs">
                    <span className="material-symbols-outlined text-[28px] text-muted-gold" aria-hidden="true">
                      military_tech
                    </span>
                    <span className="font-title text-title-md text-white">Badges &amp; Points</span>
                    <span className="font-body text-body-sm text-soft-mint">
                      Track your Dalaguete progress
                    </span>
                  </div>
                </Tilt3D>
              </ScrollReveal3D>
            </div>
          </div>
        </section>

        {/* 8. WHY USE D.A.T.A. */}
        <section
          aria-labelledby="why-heading"
          className="reveal-3d-stage max-w-[1280px] mx-auto px-base md:px-xl py-2xl lg:py-3xl flex flex-col gap-xl"
        >
          <ScrollReveal3D variant="rise" className="flex flex-col gap-xs">
            <h2
              id="why-heading"
              className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white"
            >
              Why Use D.A.T.A.
            </h2>
          </ScrollReveal3D>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-lg items-stretch">
            {[
              {
                icon: 'menu_book',
                title: 'Useful Travel Information',
                desc: 'Clear destination guides, tips, and verified details in one place.',
              },
              {
                icon: 'travel_explore',
                title: 'Easy Destination Discovery',
                desc: 'Filter by mountains, beaches, springs, and local heritage sites.',
              },
              {
                icon: 'share_location',
                title: 'Interactive Location Exploration',
                desc: 'Preview attractions on the map and plan stops efficiently.',
              },
              {
                icon: 'diversity_3',
                title: 'Local Culture and Experiences',
                desc: "Discover Dalaguete's history, traditions, and community stories.",
              },
            ].map((item, idx) => (
              <ScrollReveal3D
                key={item.title}
                variant={idx % 2 === 0 ? 'tilt-left' : 'tilt-right'}
                delay={(idx % 2) * 100}
                className="h-full"
              >
                <Tilt3D className="h-full rounded-lg" maxTilt={4}>
                  <div className="h-full bg-white dark:bg-dark-surface-container rounded-lg border border-border dark:border-dark-outline p-lg flex flex-col gap-sm">
                    <span className="w-11 h-11 rounded-md bg-soft-mint text-forest-green inline-flex items-center justify-center">
                      <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                        {item.icon}
                      </span>
                    </span>
                    <h3 className="font-title text-title-md text-dark-text dark:text-white">{item.title}</h3>
                    <p className="font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant">
                      {item.desc}
                    </p>
                  </div>
                </Tilt3D>
              </ScrollReveal3D>
            ))}
          </div>
        </section>

        {/* 8b. MOMENTS IN DALAGUETE PHOTO GALLERY */}
        <section
          aria-labelledby="gallery-heading"
          className="reveal-3d-stage max-w-[1280px] mx-auto px-base md:px-xl pb-2xl lg:pb-3xl flex flex-col gap-xl"
        >
          <ScrollReveal3D
            variant="rise"
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-base"
          >
            <div className="flex flex-col gap-xs">
              <span className="font-label text-label-md uppercase tracking-widest text-emerald-green">
                Captured in Dalaguete
              </span>
              <h2
                id="gallery-heading"
                className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white"
              >
                Moments Across Peaks, Springs &amp; Shores
              </h2>
            </div>
            <Link
              to="/destinations"
              className="font-label text-label-lg text-forest-green dark:text-primary-90 hover:text-emerald-green inline-flex items-center gap-xs shrink-0"
            >
              <span>Explore All Galleries</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </ScrollReveal3D>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[200px] gap-base">
            {HOMEPAGE_GALLERY.map((item, idx) => (
              <ScrollReveal3D
                key={item.src}
                variant="zoom-depth"
                delay={(idx % 4) * 70}
                className={item.span}
              >
                <Tilt3D className="h-full rounded-lg" maxTilt={5}>
                  <Link
                    to={`/destinations/${item.slug}`}
                    className="group relative block w-full h-full rounded-lg overflow-hidden border border-border dark:border-dark-outline bg-forest-green"
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-green/85 via-forest-green/15 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-md flex flex-col">
                      <span className="font-label text-label-sm text-muted-gold uppercase tracking-wider">
                        {item.area}
                      </span>
                      <span className="font-title text-title-md text-white leading-snug">
                        {item.title}
                      </span>
                    </div>
                  </Link>
                </Tilt3D>
              </ScrollReveal3D>
            ))}
          </div>
        </section>

        {/* 9. FINAL CALL TO ACTION */}
        <section
          aria-labelledby="cta-heading"
          className="reveal-3d-stage max-w-[1280px] mx-auto px-base md:px-xl pb-2xl lg:pb-3xl"
        >
          <ScrollReveal3D variant="zoom-depth">
            <div className="relative rounded-xl overflow-hidden bg-forest-green text-white border border-border dark:border-dark-outline shadow-sm">
              <img
                src={MEDIA.mountainRoad}
                alt="Scenic winding highland road through Dalaguete mountains"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-forest-green/95 via-forest-green/75 to-forest-green/35" />
              <div className="relative z-10 p-xl lg:p-2xl flex flex-col md:flex-row md:items-center justify-between gap-lg min-h-[240px]">
                <div className="flex flex-col gap-xs max-w-xl">
                  <span className="font-label text-label-md uppercase tracking-widest text-muted-gold">
                    Scenic Highland &amp; Coastal Routes
                  </span>
                  <h2
                    id="cta-heading"
                    className="font-display text-headline-lg-mobile md:text-headline-lg text-white"
                  >
                    Your Dalaguete Adventure Awaits.
                  </h2>
                  <p className="font-body text-body-lg text-soft-mint">
                    Start exploring the destinations and experiences waiting for you in Dalaguete.
                  </p>
                </div>
                <Link
                  to="/explore"
                  className="px-2xl py-base rounded-btn bg-muted-gold text-dark-text font-label text-label-lg hover:bg-warm-cream transition-colors duration-state-change shrink-0 self-start md:self-auto"
                >
                  {t('startExploring')}
                </Link>
              </div>
            </div>
          </ScrollReveal3D>
        </section>
      </main>

      <Footer />
    </div>
  );
}
