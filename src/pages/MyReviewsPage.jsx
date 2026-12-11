import React from 'react';
import { Link } from 'react-router-dom';
import AccountLayout from '../components/AccountLayout';
import { useApp } from '../context/AppContext';

export default function MyReviewsPage() {
  const { user, reviews, destinations, deleteReview } = useApp();
  const myReviews = reviews.filter((r) => r.user_id === user?.id);

  return (
    <AccountLayout>
      <section className="bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-lg lg:p-xl flex flex-col gap-xs shadow-sm">
        <h1 className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white">
          My Reviews.
        </h1>
        <p className="font-body text-body-lg text-neutral-40 dark:text-dark-on-surface-variant">
          Manage the destination experiences and tips you have shared with fellow Dalaguete travelers.
        </p>
      </section>

      {myReviews.length === 0 ? (
        <section className="bg-white dark:bg-dark-surface-container rounded-xl border border-dashed border-border p-2xl flex flex-col items-center text-center gap-base">
          <span className="w-14 h-14 rounded-full bg-soft-mint text-forest-green inline-flex items-center justify-center">
            <span className="material-symbols-outlined text-[28px]">rate_review</span>
          </span>
          <h2 className="font-display text-headline-md text-dark-text dark:text-white">No Reviews Yet.</h2>
          <p className="font-body text-body-md text-neutral-40 max-w-md">
            Share your experiences after visiting a destination in Dalaguete to help other travelers plan their trip.
          </p>
          <Link
            to="/destinations"
            className="px-lg py-sm rounded-btn bg-forest-green text-white font-label text-label-md hover:bg-emerald-green"
          >
            Discover Places
          </Link>
        </section>
      ) : (
        <section className="flex flex-col gap-base">
          {myReviews.map((rev) => {
            const dest = destinations.find((d) => d.id === rev.destination_id);
            return (
              <article
                key={rev.id}
                className="bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-lg flex flex-col gap-base shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-base">
                  <div>
                    {dest ? (
                      <Link
                        to={`/destinations/${dest.slug}`}
                        className="font-title text-title-lg text-forest-green dark:text-primary-90 hover:text-emerald-green"
                      >
                        {dest.name}
                      </Link>
                    ) : (
                      <span className="font-title text-title-lg text-dark-text">Dalaguete Destination</span>
                    )}
                    <p className="font-body text-body-sm text-neutral-40">
                      Posted on{' '}
                      {new Date(rev.created_at).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                  <div className="flex items-center gap-sm">
                    <div className="flex items-center gap-0.5 text-muted-gold">
                      {Array.from({ length: 5 }, (_, i) => (
                        <span
                          key={i}
                          className={`material-symbols-outlined text-[18px] ${
                            i < rev.rating ? 'material-symbols-filled text-muted-gold' : 'text-border'
                          }`}
                        >
                          star
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteReview(rev.id)}
                      className="px-sm py-xs rounded-btn border border-border text-error font-label text-label-sm hover:bg-warm-cream"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <p className="font-body text-body-md text-dark-text dark:text-soft-mint">{rev.comment}</p>
                {rev.photo_url && (
                  <img
                    src={rev.photo_url}
                    alt="Review attachment"
                    className="w-44 h-28 rounded-md object-cover border border-border"
                  />
                )}
              </article>
            );
          })}
        </section>
      )}
    </AccountLayout>
  );
}
