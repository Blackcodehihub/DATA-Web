import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MiniLeafletMap from '../components/MiniLeafletMap';
import { useApp } from '../context/AppContext';

export default function DestinationDetailsPage() {
  const { slug } = useParams();
  const {
    destinations,
    favorites,
    toggleFavorite,
    itineraries,
    addDestinationToItinerary,
    createItinerary,
    reviews,
    addReview,
    showToast,
  } = useApp();

  const destination = useMemo(
    () => destinations.find((d) => d.slug === slug) || destinations[0],
    [destinations, slug]
  );

  const [galleryOpen, setGalleryOpen] = useState(false);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [crowdLevel, setCrowdLevel] = useState(destination?.crowd_level || 'Low');
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [itineraryModalOpen, setItineraryModalOpen] = useState(false);

  // Review form state
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [photoFile, setPhotoFile] = useState(null);
  const [reviewError, setReviewError] = useState('');

  // Quick new itinerary inside modal
  const [newItinName, setNewItinName] = useState('');

  const isFav = favorites.includes(destination.id);
  const destReviews = reviews.filter((r) => r.destination_id === destination.id);
  const avgRating =
    destReviews.length > 0
      ? (destReviews.reduce((acc, r) => acc + r.rating, 0) / destReviews.length).toFixed(1)
      : null;

  const related = destinations.filter((d) => d.id !== destination.id).slice(0, 4);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${destination.name} — D.A.T.A.`, url: shareUrl });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Destination link copied to clipboard.');
    } catch {
      showToast('Share link ready: ' + shareUrl, 'info');
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      setReviewError('Please share a short note about your visit.');
      return;
    }
    setReviewError('');
    await addReview({
      destinationId: destination.id,
      rating,
      comment,
      photoFile,
    });
    setComment('');
    setPhotoFile(null);
    setRating(5);
    setReviewModalOpen(false);
  };

  const handleQuickCreateAndAdd = async (e) => {
    e.preventDefault();
    if (!newItinName.trim()) return;
    const created = await createItinerary({ name: newItinName });
    await addDestinationToItinerary(created.id, destination.id);
    setNewItinName('');
    setItineraryModalOpen(false);
  };

  const photos =
    destination.gallery && destination.gallery.length > 0
      ? destination.gallery
      : [destination.image_url];

  return (
    <div className="min-h-screen flex flex-col bg-warm-cream dark:bg-dark-surface">
      <Navbar />

      <main className="flex-1">
        {/* 1. BREADCRUMBS & 2. DESTINATION HEADER */}
        <section
          aria-label="Destination Header"
          className="bg-white dark:bg-dark-surface-container border-b border-border dark:border-dark-outline py-xl"
        >
          <div className="max-w-[1280px] mx-auto px-base md:px-xl flex flex-col gap-base">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-xs font-label text-label-md text-neutral-40">
              <Link to="/" className="hover:text-forest-green dark:hover:text-primary-90">
                Home
              </Link>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                chevron_right
              </span>
              <Link to="/destinations" className="hover:text-forest-green dark:hover:text-primary-90">
                Destinations
              </Link>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                chevron_right
              </span>
              <span className="text-forest-green dark:text-primary-90">{destination.name}</span>
            </nav>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-lg">
              <div className="flex flex-col gap-sm">
                <div className="flex flex-wrap items-center gap-sm">
                  <span className="px-md py-xs rounded-full bg-soft-mint text-forest-green font-label text-label-md">
                    {destination.category}
                  </span>
                  <span className="px-md py-xs rounded-full bg-warm-cream dark:bg-dark-surface border border-border dark:border-dark-outline text-neutral-40 dark:text-dark-on-surface-variant font-label text-label-sm">
                    {destination.destination_type}
                  </span>
                </div>
                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-text dark:text-white">
                  {destination.name}
                </h1>
                <div className="flex items-center gap-xs text-neutral-40 dark:text-dark-on-surface-variant font-body text-body-md">
                  <span className="material-symbols-outlined text-[18px] text-emerald-green" aria-hidden="true">
                    location_on
                  </span>
                  <span>{destination.address}</span>
                </div>
              </div>

              <div className="flex items-center gap-md shrink-0">
                <button
                  type="button"
                  onClick={() => toggleFavorite(destination.id)}
                  className={`inline-flex items-center gap-xs px-base py-md rounded-btn border font-label text-label-lg transition-colors ${
                    isFav
                      ? 'border-error bg-warm-cream text-error'
                      : 'border-border bg-white text-forest-green hover:bg-soft-mint'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-[20px] ${isFav ? 'material-symbols-filled' : ''}`}
                    aria-hidden="true"
                  >
                    {isFav ? 'favorite' : 'favorite_border'}
                  </span>
                  <span>{isFav ? 'Favorited' : 'Favorite'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-xs px-base py-md rounded-btn border border-border bg-white text-forest-green font-label text-label-lg hover:bg-soft-mint transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    share
                  </span>
                  <span>Share</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 3. IMAGE GALLERY */}
        <section aria-label="Destination Photo Gallery" className="max-w-[1280px] mx-auto px-base md:px-xl pt-xl">
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-md rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => {
                setActivePhotoIdx(0);
                setGalleryOpen(true);
              }}
              className="lg:col-span-7 relative min-h-[280px] lg:min-h-[420px] text-left overflow-hidden"
            >
              <img
                src={photos[0]}
                alt={destination.name}
                className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-surface-enter"
              />
            </button>

            <div className="hidden lg:grid lg:col-span-5 grid-cols-2 gap-md">
              {photos.slice(1, 5).map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setActivePhotoIdx(i + 1);
                    setGalleryOpen(true);
                  }}
                  className="relative min-h-[204px] overflow-hidden"
                >
                  <img
                    src={img}
                    alt={`${destination.name} view ${i + 2}`}
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-surface-enter"
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setActivePhotoIdx(0);
                setGalleryOpen(true);
              }}
              className="absolute bottom-base right-base inline-flex items-center gap-xs px-base py-sm rounded-btn bg-white border border-border text-forest-green font-label text-label-md shadow-sm hover:bg-soft-mint"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                photo_library
              </span>
              <span>View All Photos ({photos.length})</span>
            </button>
          </div>
        </section>

        {/* 4. MAIN CONTENT LAYOUT (Two-Column on Desktop) */}
        <section className="max-w-[1280px] mx-auto px-base md:px-xl py-2xl grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-8 flex flex-col gap-xl lg:gap-2xl">
            {/* About This Place */}
            <section
              aria-labelledby="about-heading"
              className="bg-white dark:bg-dark-surface-container rounded-lg border border-border dark:border-dark-outline p-lg lg:p-xl flex flex-col gap-base"
            >
              <h2 id="about-heading" className="font-display text-headline-md text-dark-text dark:text-white">
                About This Place
              </h2>
              <p className="font-body text-body-lg text-neutral-40 dark:text-dark-on-surface-variant text-pretty">
                {destination.description}
              </p>
              {destination.secondary_description && (
                <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant text-pretty">
                  {destination.secondary_description}
                </p>
              )}
            </section>

            {/* Highlights */}
            <section
              aria-labelledby="highlights-heading"
              className="bg-white dark:bg-dark-surface-container rounded-lg border border-border dark:border-dark-outline p-lg lg:p-xl flex flex-col gap-lg"
            >
              <h2 id="highlights-heading" className="font-display text-headline-md text-dark-text dark:text-white">
                Highlights
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-base">
                {destination.highlights.map((h) => (
                  <div
                    key={h.title}
                    className="flex items-start gap-md p-base rounded-md bg-warm-cream/60 dark:bg-dark-surface border border-border dark:border-dark-outline"
                  >
                    <span className="w-10 h-10 rounded-btn bg-soft-mint text-forest-green inline-flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                        {h.icon}
                      </span>
                    </span>
                    <div className="flex flex-col gap-xs">
                      <span className="font-title text-title-md text-dark-text dark:text-white">
                        {h.title}
                      </span>
                      <span className="font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant">
                        {h.description}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Things to Do */}
            <section
              aria-labelledby="todo-heading"
              className="bg-white dark:bg-dark-surface-container rounded-lg border border-border dark:border-dark-outline p-lg lg:p-xl flex flex-col gap-base"
            >
              <h2 id="todo-heading" className="font-display text-headline-md text-dark-text dark:text-white">
                Things to Do
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-md font-body text-body-md text-dark-text dark:text-white">
                {destination.things_to_do.map((item) => (
                  <li key={item} className="flex items-start gap-sm">
                    <span className="material-symbols-outlined text-[18px] text-emerald-green shrink-0 mt-0.5" aria-hidden="true">
                      check_circle
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Travel Information */}
            <section
              aria-labelledby="travel-info-heading"
              className="bg-white dark:bg-dark-surface-container rounded-lg border border-border dark:border-dark-outline p-lg lg:p-xl flex flex-col gap-lg"
            >
              <div className="flex flex-wrap items-center justify-between gap-base">
                <h2 id="travel-info-heading" className="font-display text-headline-md text-dark-text dark:text-white">
                  Travel Information
                </h2>
                <span className="font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant">
                  Unverified details are clearly marked
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-base">
                {[
                  {
                    icon: 'schedule',
                    label: 'Opening Hours',
                    value: destination.opening_hours || 'Information not yet available.',
                    muted: !destination.opening_hours,
                  },
                  {
                    icon: 'payments',
                    label: 'Entrance Fees',
                    value: destination.entrance_fee || 'Information not yet available.',
                    muted: !destination.entrance_fee,
                  },
                  {
                    icon: 'wb_sunny',
                    label: 'Best Time to Visit',
                    value: destination.best_time_to_visit,
                    muted: false,
                  },
                  {
                    icon: 'directions_car',
                    label: 'Transportation Information',
                    value: destination.transportation_info,
                    muted: false,
                  },
                  {
                    icon: 'local_parking',
                    label: 'Facilities',
                    value: destination.facilities || 'Information not yet available.',
                    muted: !destination.facilities,
                  },
                  {
                    icon: 'tips_and_updates',
                    label: 'Travel Tips',
                    value: destination.travel_tips,
                    muted: false,
                  },
                ].map((info) => (
                  <div
                    key={info.label}
                    className="p-base rounded-md border border-border dark:border-dark-outline flex flex-col gap-xs"
                  >
                    <div className="flex items-center gap-xs font-label text-label-md text-forest-green dark:text-primary-90">
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        {info.icon}
                      </span>
                      <span>{info.label}</span>
                    </div>
                    <p
                      className={`font-body text-body-md ${
                        info.muted
                          ? 'text-neutral-40 dark:text-dark-on-surface-variant'
                          : 'text-dark-text dark:text-white'
                      }`}
                    >
                      {info.value}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Location & Live Leaflet Map Preview */}
            <section
              aria-labelledby="location-heading"
              className="bg-white dark:bg-dark-surface-container rounded-lg border border-border dark:border-dark-outline p-lg lg:p-xl flex flex-col gap-base"
            >
              <div className="flex flex-wrap items-center justify-between gap-base">
                <div>
                  <h2 id="location-heading" className="font-display text-headline-md text-dark-text dark:text-white">
                    Location
                  </h2>
                  <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant">
                    {destination.address}, Philippines
                  </p>
                </div>
                <Link
                  to={`/map?place=${destination.slug}`}
                  className="inline-flex items-center gap-xs px-base py-sm rounded-btn bg-forest-green text-white font-label text-label-md hover:bg-emerald-green shrink-0"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    map
                  </span>
                  <span>View on Interactive Map</span>
                </Link>
              </div>
              <MiniLeafletMap points={[destination]} heightClass="h-64" />
            </section>

            {/* Reviews & Ratings */}
            <section
              aria-labelledby="reviews-heading"
              className="bg-white dark:bg-dark-surface-container rounded-lg border border-border dark:border-dark-outline p-lg lg:p-xl flex flex-col gap-lg"
            >
              <div className="flex flex-wrap items-center justify-between gap-base">
                <div className="flex flex-col gap-xs">
                  <div className="flex items-center gap-sm">
                    <h2 id="reviews-heading" className="font-display text-headline-md text-dark-text dark:text-white">
                      Reviews &amp; Ratings
                    </h2>
                    {avgRating && (
                      <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-soft-mint text-forest-green font-label text-label-md">
                        <span className="material-symbols-outlined text-[16px] text-muted-gold material-symbols-filled">
                          star
                        </span>
                        <span>{avgRating} ({destReviews.length})</span>
                      </span>
                    )}
                  </div>
                  <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant">
                    {destReviews.length > 0
                      ? `Showing ${destReviews.length} traveler ${destReviews.length === 1 ? 'review' : 'reviews'} for ${destination.name}.`
                      : 'No verified traveler reviews yet — be the first to share your experience.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setReviewModalOpen(true)}
                  className="inline-flex items-center gap-xs px-base py-sm rounded-btn bg-forest-green text-white font-label text-label-md hover:bg-emerald-green shrink-0"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    rate_review
                  </span>
                  <span>Write a Review</span>
                </button>
              </div>

              {destReviews.length === 0 ? (
                <div className="rounded-lg border border-dashed border-border dark:border-dark-outline bg-warm-cream/60 dark:bg-dark-surface p-lg text-center flex flex-col items-center gap-sm">
                  <span className="material-symbols-outlined text-[28px] text-emerald-green">reviews</span>
                  <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant max-w-md">
                    Traveler experiences, helpful tips, and optional destination photos submitted by visitors will appear here.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-base">
                  {destReviews.map((rev) => (
                    <article
                      key={rev.id}
                      className="rounded-lg border border-border dark:border-dark-outline bg-warm-cream/50 dark:bg-dark-surface p-lg flex flex-col gap-base"
                    >
                      <div className="flex items-center justify-between gap-base">
                        <div className="flex items-center gap-md">
                          <img
                            src={rev.author_avatar}
                            alt={rev.author_name}
                            className="w-11 h-11 rounded-full object-cover border border-border"
                          />
                          <div className="flex flex-col">
                            <span className="font-title text-title-md text-dark-text dark:text-white">
                              {rev.author_name}
                            </span>
                            <span className="font-body text-body-sm text-neutral-40">
                              {new Date(rev.created_at).toLocaleDateString(undefined, {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                              })}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5 text-muted-gold" aria-label={`${rev.rating} out of 5 stars`}>
                          {Array.from({ length: 5 }, (_, idx) => (
                            <span
                              key={idx}
                              className={`material-symbols-outlined text-[18px] ${
                                idx < rev.rating ? 'material-symbols-filled text-muted-gold' : 'text-border'
                              }`}
                            >
                              star
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="font-body text-body-md text-dark-text dark:text-soft-mint">
                        {rev.comment}
                      </p>
                      {rev.photo_url && (
                        <img
                          src={rev.photo_url}
                          alt="Traveler attachment"
                          className="w-40 h-28 rounded-md object-cover border border-border"
                        />
                      )}
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* RIGHT COLUMN: STICKY QUICK INFORMATION PANEL */}
          <aside
            aria-label="Quick Information Panel"
            className="lg:col-span-4 lg:sticky lg:top-24 bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-lg lg:p-xl flex flex-col gap-lg shadow-sm"
          >
            <div className="flex flex-col gap-xs pb-base border-b border-border dark:border-dark-outline">
              <span className="font-label text-label-md uppercase tracking-widest text-emerald-green">
                Quick Information
              </span>
              <h2 className="font-display text-headline-md text-dark-text dark:text-white">
                Plan Your Visit
              </h2>
            </div>

            <dl className="flex flex-col gap-base">
              <div className="flex items-start justify-between gap-base">
                <dt className="font-label text-label-md text-neutral-40">Location</dt>
                <dd className="font-body text-body-md text-dark-text dark:text-white text-right">
                  {destination.area}, Dalaguete
                </dd>
              </div>
              <div className="flex items-start justify-between gap-base">
                <dt className="font-label text-label-md text-neutral-40">Category</dt>
                <dd>
                  <span className="px-md py-xs rounded-full bg-soft-mint text-forest-green font-label text-label-sm">
                    {destination.category}
                  </span>
                </dd>
              </div>
              <div className="flex items-start justify-between gap-base">
                <dt className="font-label text-label-md text-neutral-40">Opening Hours</dt>
                <dd className="font-body text-body-sm text-neutral-40 text-right">
                  {destination.opening_hours || 'Information not yet available.'}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-base">
                <dt className="font-label text-label-md text-neutral-40">Entrance Fee</dt>
                <dd className="font-body text-body-sm text-neutral-40 text-right">
                  {destination.entrance_fee || 'Information not yet available.'}
                </dd>
              </div>
            </dl>

            {/* 5. CROWD LEVEL INDICATOR (Interactive 3 States + Disclaimer) */}
            <div className="p-base rounded-lg bg-warm-cream/60 dark:bg-dark-surface border border-border dark:border-dark-outline flex flex-col gap-sm">
              <div className="flex items-center justify-between gap-xs">
                <span className="inline-flex items-center gap-xs font-label text-label-md text-forest-green dark:text-primary-90">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    groups
                  </span>
                  <span>Reported Crowd Level</span>
                </span>
                <span className="font-label text-label-sm text-neutral-40">Tap to report</span>
              </div>
              <div className="grid grid-cols-3 gap-xs">
                {['Low', 'Moderate', 'High'].map((level) => {
                  const active = crowdLevel === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => {
                        setCrowdLevel(level);
                        showToast(`Updated reported crowd level to ${level}.`, 'info');
                      }}
                      className={`px-sm py-xs rounded-md font-label text-label-md text-center transition-colors ${
                        active
                          ? level === 'High'
                            ? 'bg-error/10 border border-error text-error'
                            : level === 'Moderate'
                            ? 'bg-muted-gold/20 border border-muted-gold text-dark-text dark:text-white'
                            : 'bg-soft-mint border border-emerald-green text-forest-green'
                          : 'bg-white dark:bg-dark-surface-container border border-border dark:border-dark-outline text-neutral-40 hover:bg-soft-mint/40'
                      }`}
                    >
                      {level}
                    </button>
                  );
                })}
              </div>
              <p className="font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant">
                Crowd information is based on available reports and may not reflect current conditions.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-col gap-sm pt-xs">
              <button
                type="button"
                onClick={() => setItineraryModalOpen(true)}
                className="w-full inline-flex items-center justify-center gap-xs px-lg py-md rounded-btn bg-forest-green text-white font-label text-label-lg hover:bg-emerald-green transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  bookmark_add
                </span>
                <span>Add to Itinerary</span>
              </button>
              <button
                type="button"
                onClick={() => toggleFavorite(destination.id)}
                className="w-full inline-flex items-center justify-center gap-xs px-lg py-md rounded-btn border border-forest-green bg-white text-forest-green font-label text-label-lg hover:bg-soft-mint transition-colors"
              >
                <span
                  className={`material-symbols-outlined text-[20px] ${isFav ? 'material-symbols-filled text-error' : ''}`}
                  aria-hidden="true"
                >
                  {isFav ? 'favorite' : 'favorite_border'}
                </span>
                <span>{isFav ? 'Saved in Favorites' : 'Add to Favorites'}</span>
              </button>
              <Link
                to={`/map?place=${destination.slug}`}
                className="w-full inline-flex items-center justify-center gap-xs px-lg py-md rounded-btn border border-border bg-warm-cream/60 text-dark-text font-label text-label-lg hover:bg-soft-mint transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  map
                </span>
                <span>View on Map</span>
              </Link>
            </div>
          </aside>
        </section>

        {/* 6. RELATED DESTINATIONS */}
        <section
          aria-labelledby="related-heading"
          className="max-w-[1280px] mx-auto px-base md:px-xl pb-3xl flex flex-col gap-xl"
        >
          <div className="flex flex-wrap items-end justify-between gap-base">
            <div>
              <span className="font-label text-label-md uppercase tracking-widest text-emerald-green">
                Keep Exploring
              </span>
              <h2
                id="related-heading"
                className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white"
              >
                You May Also Like
              </h2>
            </div>
            <Link
              to="/destinations"
              className="font-label text-label-lg text-forest-green dark:text-primary-90 hover:text-emerald-green inline-flex items-center gap-xs"
            >
              <span>View All Destinations</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg items-stretch">
            {related.map((item) => (
              <article
                key={item.id}
                className="bg-white dark:bg-dark-surface-container rounded-lg border border-border dark:border-dark-outline overflow-hidden flex flex-col hover:border-emerald-green transition-colors"
              >
                <Link to={`/destinations/${item.slug}`}>
                  <img src={item.image_url} alt={item.name} className="w-full h-44 object-cover" />
                </Link>
                <div className="p-lg flex-1 flex flex-col justify-between gap-sm">
                  <div className="flex flex-col gap-xs">
                    <span className="px-sm py-xs rounded-full bg-soft-mint text-forest-green font-label text-label-sm self-start">
                      {item.category}
                    </span>
                    <Link to={`/destinations/${item.slug}`}>
                      <h3 className="font-title text-title-lg text-dark-text dark:text-white hover:text-emerald-green">
                        {item.name}
                      </h3>
                    </Link>
                    <p className="font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant line-clamp-2">
                      {item.short_description}
                    </p>
                  </div>
                  <div className="pt-sm border-t border-border dark:border-dark-outline flex items-center justify-between">
                    <span className="font-body text-body-sm text-neutral-40">{item.area}, Dalaguete</span>
                    <Link
                      to={`/destinations/${item.slug}`}
                      className="font-label text-label-md text-forest-green dark:text-primary-90 hover:text-emerald-green"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />

      {/* PHOTO LIGHTBOX MODAL */}
      {galleryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Destination photo gallery"
          className="fixed inset-0 z-50 bg-forest-green/90 flex items-center justify-center p-base"
        >
          <div className="max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-xl flex flex-col">
            <div className="px-lg py-md border-b border-border flex items-center justify-between">
              <span className="font-title text-title-md text-dark-text">
                {destination.name} ({activePhotoIdx + 1} / {photos.length})
              </span>
              <button
                type="button"
                onClick={() => setGalleryOpen(false)}
                className="w-9 h-9 rounded-full hover:bg-soft-mint inline-flex items-center justify-center text-dark-text"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="relative bg-dark-text flex items-center justify-center h-[60vh]">
              <img
                src={photos[activePhotoIdx]}
                alt={`${destination.name} photo ${activePhotoIdx + 1}`}
                className="max-h-full max-w-full object-contain"
              />
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() => setActivePhotoIdx((i) => (i - 1 + photos.length) % photos.length)}
                    className="absolute left-base w-10 h-10 rounded-full bg-white/90 text-forest-green inline-flex items-center justify-center shadow"
                  >
                    <span className="material-symbols-outlined">chevron_left</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => setActivePhotoIdx((i) => (i + 1) % photos.length)}
                    className="absolute right-base w-10 h-10 rounded-full bg-white/90 text-forest-green inline-flex items-center justify-center shadow"
                  >
                    <span className="material-symbols-outlined">chevron_right</span>
                  </button>
                </>
              )}
            </div>
            <div className="p-md flex items-center gap-sm overflow-x-auto bg-warm-cream">
              {photos.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActivePhotoIdx(idx)}
                  className={`w-20 h-14 rounded-md overflow-hidden border-2 shrink-0 ${
                    idx === activePhotoIdx ? 'border-forest-green' : 'border-transparent opacity-70'
                  }`}
                >
                  <img src={p} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* WRITE A REVIEW MODAL */}
      {reviewModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Write a review"
          className="fixed inset-0 z-50 bg-forest-green/70 flex items-center justify-center p-base"
        >
          <div className="max-w-lg w-full bg-white rounded-xl border border-border p-xl shadow-xl flex flex-col gap-base">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-headline-md text-dark-text">
                Review {destination.name}
              </h2>
              <button
                type="button"
                onClick={() => setReviewModalOpen(false)}
                className="w-9 h-9 rounded-full hover:bg-soft-mint inline-flex items-center justify-center text-dark-text"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleReviewSubmit} className="flex flex-col gap-base">
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-dark-text">Your Rating</span>
                <div className="flex items-center gap-xs">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="p-xs"
                    >
                      <span
                        className={`material-symbols-outlined text-[28px] ${
                          star <= rating ? 'material-symbols-filled text-muted-gold' : 'text-border'
                        }`}
                      >
                        star
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-xs">
                <label htmlFor="review-comment" className="font-label text-label-md text-dark-text">
                  Share Your Experience
                </label>
                <textarea
                  id="review-comment"
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="What stood out about this destination? Any tips for fellow travelers?"
                  className="w-full px-base py-md rounded-md border border-border text-body-md text-dark-text focus:border-forest-green focus:ring-1 focus:ring-forest-green"
                />
                {reviewError && <span className="text-body-sm text-error">{reviewError}</span>}
              </div>

              <div className="flex flex-col gap-xs">
                <label htmlFor="review-photo" className="font-label text-label-md text-dark-text">
                  Optional Photo (stored via Supabase Storage)
                </label>
                <input
                  id="review-photo"
                  type="file"
                  accept="image/*"
                  onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
                  className="text-body-sm text-neutral-40"
                />
              </div>

              <div className="flex justify-end gap-sm pt-sm border-t border-border">
                <button
                  type="button"
                  onClick={() => setReviewModalOpen(false)}
                  className="px-lg py-sm rounded-btn border border-border text-dark-text font-label text-label-md hover:bg-warm-cream"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-lg py-sm rounded-btn bg-forest-green text-white font-label text-label-md hover:bg-emerald-green"
                >
                  Publish Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD TO ITINERARY MODAL */}
      {itineraryModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Add to itinerary"
          className="fixed inset-0 z-50 bg-forest-green/70 flex items-center justify-center p-base"
        >
          <div className="max-w-md w-full bg-white rounded-xl border border-border p-xl shadow-xl flex flex-col gap-base">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-headline-sm text-dark-text">Add to Itinerary</h2>
              <button
                type="button"
                onClick={() => setItineraryModalOpen(false)}
                className="w-9 h-9 rounded-full hover:bg-soft-mint inline-flex items-center justify-center text-dark-text"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {itineraries.length > 0 && (
              <div className="flex flex-col gap-sm">
                <span className="font-label text-label-md text-neutral-40">Select an existing trip:</span>
                {itineraries.map((it) => {
                  const included = it.destination_ids.includes(destination.id);
                  return (
                    <button
                      key={it.id}
                      type="button"
                      disabled={included}
                      onClick={async () => {
                        await addDestinationToItinerary(it.id, destination.id);
                        setItineraryModalOpen(false);
                      }}
                      className={`p-md rounded-lg border text-left flex items-center justify-between gap-sm transition-colors ${
                        included
                          ? 'bg-soft-mint border-emerald-green text-forest-green cursor-default'
                          : 'border-border hover:border-emerald-green text-dark-text'
                      }`}
                    >
                      <div>
                        <p className="font-title text-title-md">{it.name}</p>
                        <p className="font-body text-body-sm text-neutral-40">
                          {it.destination_ids.length} stops
                        </p>
                      </div>
                      <span className="font-label text-label-sm">
                        {included ? 'Already Added' : '+ Add'}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            <form onSubmit={handleQuickCreateAndAdd} className="pt-base border-t border-border flex flex-col gap-sm">
              <label htmlFor="quick-itin" className="font-label text-label-md text-dark-text">
                Or create a new itinerary:
              </label>
              <div className="flex gap-xs">
                <input
                  id="quick-itin"
                  type="text"
                  value={newItinName}
                  onChange={(e) => setNewItinName(e.target.value)}
                  placeholder="e.g., Dalaguete Day Trip"
                  className="flex-1 px-md py-sm rounded-md border border-border text-body-md"
                />
                <button
                  type="submit"
                  className="px-md py-sm rounded-btn bg-forest-green text-white font-label text-label-md hover:bg-emerald-green"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
