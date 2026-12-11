import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Tilt3D } from './ScrollReveal3D';

export default function DestinationCard({ destination, buttonStyle = 'link', imageHeight = 'h-52' }) {
  const { favorites, toggleFavorite, t } = useApp();
  const isFav = favorites.includes(destination.id);

  return (
    <Tilt3D className="h-full rounded-lg">
      <article className="h-full bg-white dark:bg-dark-surface-container rounded-lg border border-border dark:border-dark-outline overflow-hidden flex flex-col justify-between shadow-sm hover:border-emerald-green transition-colors duration-state-change">
      <div>
        <div className="relative overflow-hidden">
          <Link to={`/destinations/${destination.slug}`}>
            <img
              src={destination.image_url}
              alt={destination.name}
              loading="lazy"
              className={`w-full ${imageHeight} object-cover hover:scale-[1.03] transition-transform duration-surface-enter`}
            />
          </Link>
          <button
            type="button"
            onClick={() => toggleFavorite(destination.id)}
            aria-label={
              isFav ? `Remove ${destination.name} from favorites` : `Save ${destination.name} to favorites`
            }
            className={`w-10 h-10 rounded-full bg-white inline-flex items-center justify-center absolute top-3 right-3 shadow-sm hover:bg-soft-mint transition-colors ${
              isFav ? 'text-error' : 'text-forest-green'
            }`}
          >
            <span
              className={`material-symbols-outlined text-[20px] ${isFav ? 'material-symbols-filled' : ''}`}
              aria-hidden="true"
            >
              {isFav ? 'favorite' : 'favorite_border'}
            </span>
          </button>
        </div>

        <div className="p-lg flex flex-col gap-xs">
          <span className="font-label text-label-sm px-sm py-xs rounded-full bg-soft-mint text-forest-green self-start">
            {destination.category}
          </span>
          <Link to={`/destinations/${destination.slug}`}>
            <h3 className="font-title text-title-lg text-dark-text dark:text-white hover:text-emerald-green transition-colors">
              {destination.name}
            </h3>
          </Link>
          <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant line-clamp-2">
            {destination.short_description}
          </p>
        </div>
      </div>

      <div className="px-lg pb-lg pt-base border-t border-border dark:border-dark-outline flex items-center justify-between gap-sm">
        <span className="inline-flex items-center gap-xs font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant truncate">
          <span className="material-symbols-outlined text-[16px] text-emerald-green shrink-0" aria-hidden="true">
            location_on
          </span>
          <span className="truncate">{destination.area}, Dalaguete</span>
        </span>
        {buttonStyle === 'solid' ? (
          <Link
            to={`/destinations/${destination.slug}`}
            className="px-md py-xs rounded-btn bg-forest-green text-white font-label text-label-md hover:bg-emerald-green transition-colors shrink-0"
          >
            {t('viewDetails')}
          </Link>
        ) : (
          <Link
            to={`/destinations/${destination.slug}`}
            className="font-label text-label-md text-forest-green dark:text-primary-90 hover:text-emerald-green transition-colors shrink-0"
          >
            {t('viewDetails')} →
          </Link>
        )}
      </div>
    </article>
    </Tilt3D>
  );
}
