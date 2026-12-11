import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollReveal3D from '../components/ScrollReveal3D';
import { MEDIA } from '../data/destinations';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-warm-cream dark:bg-dark-surface">
      <Navbar />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section
          aria-label="About Hero"
          className="relative min-h-[420px] flex items-center bg-forest-green text-white overflow-hidden"
        >
          <img
            src={MEDIA.heroPanorama}
            alt="Dalaguete mountains and coastal landscape"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-forest-green/80" />
          <div className="relative max-w-[1280px] mx-auto px-base md:px-xl py-2xl lg:py-3xl w-full">
            <div className="max-w-2xl flex flex-col gap-base">
              <span className="px-md py-xs rounded-full bg-forest-green border border-emerald-green text-muted-gold font-label text-label-md uppercase tracking-widest self-start">
                ABOUT D.A.T.A.
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-white text-balance">
                Discover the Story Behind D.A.T.A.
              </h1>
              <p className="font-body text-body-lg text-soft-mint text-pretty">
                A tourism platform created to help people discover destinations, explore local attractions, and experience the beauty of Dalaguete, Cebu.
              </p>
            </div>
          </div>
        </section>

        {/* 2. ABOUT THE PLATFORM */}
        <section
          aria-labelledby="what-is-heading"
          className="reveal-3d-stage max-w-[1280px] mx-auto px-base md:px-xl py-2xl lg:py-3xl grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-center"
        >
          <ScrollReveal3D variant="tilt-left" className="lg:col-span-6 flex flex-col gap-base">
            <span className="font-label text-label-md uppercase tracking-widest text-emerald-green">
              The Platform
            </span>
            <h2
              id="what-is-heading"
              className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white"
            >
              What Is D.A.T.A.?
            </h2>
            <p className="font-body text-body-lg text-dark-text dark:text-soft-mint text-pretty">
              D.A.T.A. is a web-based tourism information and exploration platform designed to make discovering Dalaguete easier and more convenient.
            </p>
            <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant text-pretty">
              The platform brings destination information, interactive maps, travel guidance, and local experiences together in one place.
            </p>
          </ScrollReveal3D>
          <ScrollReveal3D variant="tilt-right" delay={100} className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-border dark:border-dark-outline shadow-sm">
              <img
                src={MEDIA.sanGuillermo}
                alt="San Guillermo de Aquitania Church in Poblacion, Dalaguete"
                className="w-full h-80 object-cover"
              />
            </div>
          </ScrollReveal3D>
        </section>

        {/* 3. OUR PURPOSE */}
        <section
          id="purpose"
          aria-labelledby="purpose-heading"
          className="bg-white dark:bg-dark-surface-container-low border-y border-border dark:border-dark-outline py-2xl lg:py-3xl"
        >
          <div className="max-w-[1280px] mx-auto px-base md:px-xl grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-sm">
              <span className="font-label text-label-md uppercase tracking-widest text-emerald-green">
                Our Purpose
              </span>
              <h2
                id="purpose-heading"
                className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white"
              >
                Why We Created D.A.T.A.
              </h2>
              <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant text-pretty">
                Built as a practical digital guide for both local and international visitors exploring Dalaguete, Cebu.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 gap-md">
              {[
                { icon: 'info', text: 'Make tourism information easier to access.' },
                { icon: 'travel_explore', text: 'Help visitors discover destinations.' },
                { icon: 'landscape', text: 'Promote awareness of local attractions.' },
                { icon: 'event_note', text: 'Support convenient travel planning.' },
                { icon: 'diversity_3', text: 'Encourage exploration of local culture and experiences.' },
              ].map((item) => (
                <div
                  key={item.text}
                  className="p-base rounded-lg bg-warm-cream/60 dark:bg-dark-surface-container border border-border dark:border-dark-outline flex items-center gap-md"
                >
                  <span className="w-10 h-10 rounded-btn bg-soft-mint text-forest-green inline-flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {item.icon}
                    </span>
                  </span>
                  <span className="font-body text-body-lg text-dark-text dark:text-white">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. MISSION & 5. VISION */}
        <section
          id="mission"
          aria-label="Mission and Vision"
          className="reveal-3d-stage max-w-[1280px] mx-auto px-base md:px-xl py-2xl lg:py-3xl grid grid-cols-1 md:grid-cols-2 gap-xl items-stretch"
        >
          <ScrollReveal3D variant="tilt-left" className="h-full">
            <article className="h-full bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-xl lg:p-2xl flex flex-col gap-base shadow-sm">
              <span className="w-12 h-12 rounded-lg bg-soft-mint text-forest-green inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  flag
                </span>
              </span>
              <h2 className="font-display text-headline-md text-dark-text dark:text-white">Our Mission</h2>
              <p className="font-body text-body-lg text-neutral-40 dark:text-dark-on-surface-variant text-pretty">
                To provide an accessible and convenient digital platform that helps visitors discover Dalaguete's destinations, access useful tourism information, and explore local experiences.
              </p>
            </article>
          </ScrollReveal3D>

          <ScrollReveal3D variant="tilt-right" delay={100} className="h-full">
            <article className="h-full bg-forest-green text-white rounded-xl p-xl lg:p-2xl flex flex-col gap-base shadow-sm">
              <span className="w-12 h-12 rounded-lg bg-emerald-green text-white inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  visibility
                </span>
              </span>
              <h2 className="font-display text-headline-md text-white">Our Vision</h2>
              <p className="font-body text-body-lg text-soft-mint text-pretty">
                To become a helpful digital tourism companion that encourages responsible exploration and promotes the natural and cultural attractions of Dalaguete.
              </p>
            </article>
          </ScrollReveal3D>
        </section>

        {/* 6. WHAT YOU CAN DO WITH D.A.T.A. */}
        <section
          aria-labelledby="features-heading"
          className="bg-white dark:bg-dark-surface-container-low border-y border-border dark:border-dark-outline py-2xl lg:py-3xl"
        >
          <div className="max-w-[1280px] mx-auto px-base md:px-xl flex flex-col gap-2xl">
            <div className="max-w-2xl flex flex-col gap-xs">
              <span className="font-label text-label-md uppercase tracking-widest text-emerald-green">
                Platform Capabilities
              </span>
              <h2
                id="features-heading"
                className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white"
              >
                What You Can Do With D.A.T.A.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-xl items-stretch">
              {[
                {
                  icon: 'explore',
                  title: 'Discover Destinations',
                  desc: 'Find popular places and hidden attractions.',
                },
                {
                  icon: 'map',
                  title: 'Explore the Map',
                  desc: 'Locate destinations and view nearby places.',
                },
                {
                  icon: 'menu_book',
                  title: 'Learn Before Visiting',
                  desc: 'Access useful information, descriptions, and travel tips.',
                },
                {
                  icon: 'event_note',
                  title: 'Plan Your Adventure',
                  desc: 'Organize destinations into a personal itinerary.',
                },
                {
                  icon: 'emoji_events',
                  title: 'Explore and Play',
                  desc: 'Discover local facts and participate in tourism challenges.',
                },
                {
                  icon: 'forum',
                  title: 'Connect Through Experiences',
                  desc: 'Share reviews and experiences with other visitors.',
                },
              ].map((cap) => (
                <article
                  key={cap.title}
                  className="bg-warm-cream/60 dark:bg-dark-surface-container rounded-lg border border-border dark:border-dark-outline p-xl flex flex-col gap-sm"
                >
                  <span className="w-11 h-11 rounded-btn bg-soft-mint text-forest-green inline-flex items-center justify-center">
                    <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                      {cap.icon}
                    </span>
                  </span>
                  <h3 className="font-title text-title-lg text-dark-text dark:text-white">{cap.title}</h3>
                  <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant">
                    {cap.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. LOCAL DESTINATION PROMOTION */}
        <section aria-labelledby="promo-heading" className="max-w-[1280px] mx-auto px-base md:px-xl py-2xl lg:py-3xl">
          <div className="relative rounded-xl overflow-hidden min-h-[340px] flex items-end bg-forest-green text-white">
            <img
              src={MEDIA.beachPark}
              alt="Dalaguete coastal waters and shoreline"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-green via-forest-green/80 to-forest-green/20" />
            <div className="relative p-xl lg:p-2xl max-w-2xl flex flex-col gap-base">
              <h2 id="promo-heading" className="font-display text-headline-lg-mobile md:text-headline-lg text-white">
                Experience the Beauty of Dalaguete
              </h2>
              <p className="font-body text-body-lg text-white">
                From cool highland ridges in Mantalongon to calm coastal shores and historic town plazas, Dalaguete welcomes every kind of traveler.
              </p>
              <Link
                to="/destinations"
                className="px-lg py-md rounded-btn bg-muted-gold text-dark-text font-label text-label-lg hover:bg-warm-cream self-start"
              >
                Explore Destinations
              </Link>
            </div>
          </div>
        </section>

        {/* 8. FINAL CALL TO ACTION */}
        <section
          aria-labelledby="cta-heading"
          className="bg-soft-mint dark:bg-dark-primary-container border-t border-border dark:border-dark-outline py-2xl lg:py-3xl"
        >
          <div className="max-w-[1280px] mx-auto px-base md:px-xl text-center flex flex-col items-center gap-base">
            <h2
              id="cta-heading"
              className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white"
            >
              Ready to Discover Dalaguete?
            </h2>
            <p className="font-body text-body-lg text-neutral-40 dark:text-soft-mint max-w-xl">
              Start exploring and find the places that make every journey memorable.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-md pt-sm">
              <Link
                to="/explore"
                className="px-xl py-md rounded-btn bg-forest-green text-white font-label text-label-lg hover:bg-emerald-green"
              >
                Start Exploring
              </Link>
              <Link
                to="/map"
                className="px-xl py-md rounded-btn border border-forest-green bg-white text-forest-green font-label text-label-lg hover:bg-warm-cream"
              >
                View the Map
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
