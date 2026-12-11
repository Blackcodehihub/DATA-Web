import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CircleMarker, MapContainer, Marker, TileLayer, Tooltip, useMap } from 'react-leaflet';
import L from 'leaflet';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DestinationCard from '../components/DestinationCard';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/destinations';

const DALAGUETE_CENTER = [9.784, 123.502];
const DEFAULT_ZOOM = 12;

function haversineKm(lat1, lon1, lat2, lon2) {
  const toRad = (v) => (v * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function getCategoryMapIcon(category) {
  const match = CATEGORIES.find((c) => c.id === category);
  return match?.mapIcon || 'location_on';
}

function createDestinationIcon(destination, isSelected) {
  const iconName = getCategoryMapIcon(destination.category);
  if (isSelected) {
    return L.divIcon({
      className: 'data-map-marker',
      html: `
        <div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-50%);">
          <div style="width:44px;height:44px;border-radius:9999px;background:#123B32;color:#FFFFFF;border:2.5px solid #FFFFFF;box-shadow:0 0 0 5px rgba(36,116,92,0.35),0 6px 14px rgba(18,59,50,0.35);display:flex;align-items:center;justify-content:center;">
            <span class="material-symbols-outlined" style="font-size:22px;">${iconName}</span>
          </div>
          <span style="margin-top:4px;padding:2px 8px;border-radius:6px;background:#123B32;color:#FFFFFF;font-family:Inter,sans-serif;font-size:11px;font-weight:600;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,0.2);">
            ${destination.name}
          </span>
        </div>
      `,
      iconSize: [44, 64],
      iconAnchor: [0, 0],
    });
  }

  return L.divIcon({
    className: 'data-map-marker',
    html: `
      <div style="width:36px;height:36px;border-radius:9999px;background:#24745C;color:#FFFFFF;border:2px solid #FFFFFF;box-shadow:0 4px 10px rgba(18,59,50,0.3);display:flex;align-items:center;justify-content:center;transform:translate(-50%,-50%);">
        <span class="material-symbols-outlined" style="font-size:18px;">${iconName}</span>
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [0, 0],
  });
}

function MapController({ selected, resetCounter, userLocation, onMapReady }) {
  const map = useMap();

  useEffect(() => {
    onMapReady(map);
  }, [map, onMapReady]);

  useEffect(() => {
    if (selected) {
      map.flyTo([selected.latitude, selected.longitude], 13, { duration: 0.7 });
    }
  }, [selected, map]);

  useEffect(() => {
    if (resetCounter > 0) {
      map.flyTo(DALAGUETE_CENTER, DEFAULT_ZOOM, { duration: 0.7 });
    }
  }, [resetCounter, map]);

  useEffect(() => {
    if (userLocation) {
      map.flyTo([userLocation.lat, userLocation.lng], 13, { duration: 0.7 });
    }
  }, [userLocation, map]);

  return null;
}

export default function InteractiveMapPage() {
  const { destinations, showToast } = useApp();
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [activeCategories, setActiveCategories] = useState([]);
  const [viewMode, setViewMode] = useState('map');
  const [selectedId, setSelectedId] = useState(() => {
    const slug = searchParams.get('place');
    const found = destinations.find((d) => d.slug === slug);
    return found ? found.id : destinations[0]?.id || null;
  });
  const [popupVisible, setPopupVisible] = useState(true);
  const [mapInstance, setMapInstance] = useState(null);
  const [resetCounter, setResetCounter] = useState(0);
  const [userLocation, setUserLocation] = useState(null);
  const [locating, setLocating] = useState(false);

  const toggleCategory = (catId) => {
    setActiveCategories((prev) =>
      prev.includes(catId) ? prev.filter((c) => c !== catId) : [...prev, catId]
    );
  };

  const clearFilters = () => {
    setSearch('');
    setActiveCategories([]);
  };

  const filtered = useMemo(() => {
    let list = [...destinations];
    if (activeCategories.length > 0) {
      list = list.filter((d) => activeCategories.includes(d.category));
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
    if (userLocation) {
      list.sort(
        (a, b) =>
          haversineKm(userLocation.lat, userLocation.lng, a.latitude, a.longitude) -
          haversineKm(userLocation.lat, userLocation.lng, b.latitude, b.longitude)
      );
    }
    return list;
  }, [destinations, activeCategories, search, userLocation]);

  const selectedDestination = useMemo(
    () => filtered.find((d) => d.id === selectedId) || filtered[0] || null,
    [filtered, selectedId]
  );

  const searchSuggestions = useMemo(() => {
    if (!search.trim()) return destinations.slice(0, 4);
    const q = search.toLowerCase();
    return destinations
      .filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.area.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [destinations, search]);

  const handleSelectPlace = (dest) => {
    setSelectedId(dest.id);
    setPopupVisible(true);
    setSearchFocused(false);
  };

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      showToast('Geolocation is not supported by your browser.', 'error');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocating(false);
        showToast('Location detected! Distances updated in the sidebar.');
      },
      () => {
        setLocating(false);
        showToast('Location permission was denied. Showing Dalaguete overview.', 'info');
      },
      { timeout: 8000 }
    );
  };

  const directionsUrl = (dest) =>
    `https://www.openstreetmap.org/directions?to=${dest.latitude},${dest.longitude}`;

  return (
    <div className="min-h-screen flex flex-col bg-warm-cream dark:bg-dark-surface">
      <Navbar />

      <main className="flex-1">
        {/* 1. PAGE HEADER + SEARCH & CATEGORY FILTERS */}
        <section
          aria-label="Map Header and Filters"
          className="bg-white dark:bg-dark-surface-container border-b border-border dark:border-dark-outline py-lg"
        >
          <div className="max-w-[1280px] mx-auto px-base md:px-xl flex flex-col gap-base">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-lg">
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-md uppercase tracking-widest text-emerald-green">
                  INTERACTIVE MAP
                </span>
                <h1 className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white">
                  Explore Dalaguete on the Map
                </h1>
                <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant">
                  Find destinations, discover nearby attractions, and explore places across Dalaguete.
                </p>
              </div>

              {/* 4. MAP SEARCH WITH SUGGESTIONS DROPDOWN */}
              <div className="relative w-full md:w-96">
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined text-[20px] text-neutral-40 absolute left-md pointer-events-none"
                    aria-hidden="true"
                  >
                    search
                  </span>
                  <label htmlFor="map-search" className="sr-only">
                    Search places in Dalaguete
                  </label>
                  <input
                    id="map-search"
                    type="search"
                    value={search}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search places in Dalaguete..."
                    className="w-full pl-xl pr-base py-sm rounded-md bg-warm-cream/60 dark:bg-dark-surface border border-border dark:border-dark-outline text-body-md text-dark-text dark:text-white placeholder:text-neutral-40 focus:border-forest-green focus:ring-1 focus:ring-forest-green"
                  />
                </div>

                {searchFocused && searchSuggestions.length > 0 && (
                  <div className="absolute left-0 right-0 top-full mt-xs bg-white dark:bg-dark-surface-container rounded-lg border border-border dark:border-dark-outline shadow-md z-30 p-xs flex flex-col">
                    {searchSuggestions.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onMouseDown={() => {
                          setSearch(item.name);
                          handleSelectPlace(item);
                        }}
                        className="px-md py-sm rounded-md hover:bg-soft-mint dark:hover:bg-dark-primary-container flex items-center justify-between text-body-sm text-left"
                      >
                        <span className="font-label text-dark-text dark:text-white">{item.name}</span>
                        <span className="text-neutral-40 dark:text-dark-on-surface-variant">
                          {item.category}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* 5. MULTI-SELECT CATEGORY FILTERS + MAP/LIST TOGGLE */}
            <div className="flex flex-wrap items-center justify-between gap-base pt-sm border-t border-border dark:border-dark-outline">
              <div className="flex flex-wrap items-center gap-xs" role="group" aria-label="Filter destinations by category">
                <button
                  type="button"
                  onClick={() => setActiveCategories([])}
                  aria-pressed={activeCategories.length === 0}
                  className={`px-md py-xs rounded-full font-label text-label-md transition-colors ${
                    activeCategories.length === 0
                      ? 'bg-forest-green text-white'
                      : 'bg-white border border-border text-dark-text hover:bg-soft-mint'
                  }`}
                >
                  All
                </button>
                {CATEGORIES.map((cat) => {
                  const active = activeCategories.includes(cat.id);
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => toggleCategory(cat.id)}
                      aria-pressed={active}
                      className={`px-md py-xs rounded-full font-label text-label-md inline-flex items-center gap-xs transition-colors ${
                        active
                          ? 'bg-forest-green text-white'
                          : 'bg-white border border-border text-dark-text hover:bg-soft-mint'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        {cat.mapIcon}
                      </span>
                      <span>{cat.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Map / List Toggle */}
              <div className="inline-flex items-center rounded-btn border border-border bg-warm-cream/60 p-xs gap-xs">
                <button
                  type="button"
                  aria-pressed={viewMode === 'map'}
                  onClick={() => setViewMode('map')}
                  className={`px-md py-xs rounded font-label text-label-sm inline-flex items-center gap-xs transition-colors ${
                    viewMode === 'map'
                      ? 'bg-forest-green text-white'
                      : 'text-neutral-40 hover:text-forest-green'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    map
                  </span>
                  <span>Map</span>
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === 'list'}
                  onClick={() => setViewMode('list')}
                  className={`px-md py-xs rounded font-label text-label-sm inline-flex items-center gap-xs transition-colors ${
                    viewMode === 'list'
                      ? 'bg-forest-green text-white'
                      : 'text-neutral-40 hover:text-forest-green'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    view_list
                  </span>
                  <span>List</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* EMPTY FILTER STATE */}
        {filtered.length === 0 ? (
          <section className="max-w-[1280px] mx-auto px-base md:px-xl py-2xl">
            <div className="bg-white dark:bg-dark-surface-container rounded-lg border border-dashed border-border p-xl flex flex-wrap items-center justify-between gap-base">
              <div className="flex items-center gap-md">
                <span className="w-12 h-12 rounded-full bg-soft-mint text-forest-green inline-flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                    location_off
                  </span>
                </span>
                <div>
                  <h2 className="font-title text-title-lg text-dark-text dark:text-white">
                    No destinations found in this category.
                  </h2>
                  <p className="font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant">
                    Try clearing your active filters or searching another area in Dalaguete.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={clearFilters}
                className="px-lg py-sm rounded-btn bg-forest-green text-white font-label text-label-md hover:bg-emerald-green"
              >
                Clear Filters
              </button>
            </div>
          </section>
        ) : viewMode === 'list' ? (
          /* LIST MODE */
          <section className="max-w-[1280px] mx-auto px-base md:px-xl py-xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-xl items-stretch">
              {filtered.map((dest) => (
                <DestinationCard key={dest.id} destination={dest} buttonStyle="solid" />
              ))}
            </div>
          </section>
        ) : (
          /* 2. MAIN MAP LAYOUT (~67% Map / ~33% Sidebar) */
          <section
            aria-label="Dalaguete Interactive Map and Nearby Places"
            className="max-w-[1280px] mx-auto px-base md:px-xl py-xl grid grid-cols-1 lg:grid-cols-12 gap-lg items-stretch"
          >
            {/* LEAFLET MAP CANVAS */}
            <div className="lg:col-span-8 relative min-h-[480px] lg:min-h-[640px] rounded-xl border border-border dark:border-dark-outline overflow-hidden bg-soft-mint shadow-sm">
              <MapContainer
                center={DALAGUETE_CENTER}
                zoom={DEFAULT_ZOOM}
                zoomControl={false}
                className="w-full h-full min-h-[480px] lg:min-h-[640px]"
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <MapController
                  selected={selectedDestination}
                  resetCounter={resetCounter}
                  userLocation={userLocation}
                  onMapReady={setMapInstance}
                />

                {filtered.map((dest) => {
                  const isSelected = selectedDestination?.id === dest.id;
                  return (
                    <Marker
                      key={dest.id}
                      position={[dest.latitude, dest.longitude]}
                      icon={createDestinationIcon(dest, isSelected)}
                      eventHandlers={{
                        click: () => handleSelectPlace(dest),
                      }}
                    >
                      {!isSelected && (
                        <Tooltip direction="top" offset={[0, -18]}>
                          <span className="font-label text-label-sm">{dest.name}</span>
                        </Tooltip>
                      )}
                    </Marker>
                  );
                })}

                {userLocation && (
                  <CircleMarker
                    center={[userLocation.lat, userLocation.lng]}
                    radius={9}
                    pathOptions={{
                      color: '#FFFFFF',
                      weight: 3,
                      fillColor: '#24745C',
                      fillOpacity: 1,
                    }}
                  >
                    <Tooltip permanent direction="top" offset={[0, -10]}>
                      Your Location
                    </Tooltip>
                  </CircleMarker>
                )}
              </MapContainer>

              {/* SELECTED MARKER FLOATING POPUP CARD */}
              {selectedDestination && popupVisible && (
                <article
                  aria-label="Selected Destination Popup"
                  className="absolute top-base left-base w-72 max-w-[calc(100%-5rem)] bg-white rounded-lg border border-border shadow-md overflow-hidden z-[400]"
                >
                  <div className="relative">
                    <img
                      src={selectedDestination.image_url}
                      alt={selectedDestination.name}
                      className="w-full h-32 object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setPopupVisible(false)}
                      aria-label="Close popup"
                      className="absolute top-xs right-xs w-7 h-7 rounded-full bg-white text-dark-text inline-flex items-center justify-center shadow-sm hover:bg-soft-mint"
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        close
                      </span>
                    </button>
                  </div>
                  <div className="p-md flex flex-col gap-xs">
                    <div className="flex items-center justify-between gap-xs">
                      <span className="px-sm py-xs rounded-full bg-soft-mint text-forest-green font-label text-label-sm">
                        {selectedDestination.category}
                      </span>
                      <span className="font-body text-body-sm text-neutral-40">
                        {selectedDestination.area}
                      </span>
                    </div>
                    <h2 className="font-title text-title-md text-dark-text">
                      {selectedDestination.name}
                    </h2>
                    <p className="font-body text-body-sm text-neutral-40 line-clamp-2">
                      {selectedDestination.short_description}
                    </p>
                    <div className="pt-xs flex items-center gap-xs">
                      <Link
                        to={`/destinations/${selectedDestination.slug}`}
                        className="flex-1 py-xs rounded-btn bg-forest-green text-white font-label text-label-sm text-center hover:bg-emerald-green"
                      >
                        View Details
                      </Link>
                      <a
                        href={directionsUrl(selectedDestination)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-sm py-xs rounded-btn border border-border text-forest-green font-label text-label-sm hover:bg-soft-mint"
                      >
                        Directions
                      </a>
                    </div>
                  </div>
                </article>
              )}

              {/* 6. MAP CONTROLS (Top-Right) */}
              <div className="absolute top-base right-base flex flex-col gap-xs z-[400]">
                <div className="bg-white rounded-lg border border-border shadow-sm flex flex-col overflow-hidden">
                  <button
                    type="button"
                    aria-label="Zoom in"
                    onClick={() => mapInstance?.zoomIn()}
                    className="w-10 h-10 inline-flex items-center justify-center text-dark-text hover:bg-soft-mint border-b border-border"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      add
                    </span>
                  </button>
                  <button
                    type="button"
                    aria-label="Zoom out"
                    onClick={() => mapInstance?.zoomOut()}
                    className="w-10 h-10 inline-flex items-center justify-center text-dark-text hover:bg-soft-mint"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      remove
                    </span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleLocateMe}
                  disabled={locating}
                  aria-label="My Location (requires permission)"
                  title="Requires location permission"
                  className="w-10 h-10 rounded-lg bg-white border border-border shadow-sm inline-flex items-center justify-center text-forest-green hover:bg-soft-mint disabled:opacity-60"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    {locating ? 'progress_activity' : 'my_location'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setResetCounter((c) => c + 1)}
                  aria-label="Reset map view"
                  title="Reset map view"
                  className="w-10 h-10 rounded-lg bg-white border border-border shadow-sm inline-flex items-center justify-center text-dark-text hover:bg-soft-mint"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    restart_alt
                  </span>
                </button>
              </div>

              {/* Location Permission Note */}
              <div className="absolute bottom-sm left-sm z-[400] pointer-events-none hidden sm:block">
                <span className="px-sm py-xs rounded bg-white/95 border border-border font-body text-body-sm text-neutral-40">
                  {userLocation
                    ? 'Location active · Showing approximate distances'
                    : 'Location access requires your browser permission'}
                </span>
              </div>
            </div>

            {/* 7. DESTINATION SIDEBAR */}
            <aside
              aria-label="Explore Nearby Places"
              className="lg:col-span-4 bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline flex flex-col overflow-hidden shadow-sm max-h-[640px]"
            >
              <div className="p-lg border-b border-border dark:border-dark-outline flex items-center justify-between gap-sm">
                <div>
                  <h2 className="font-display text-headline-md text-dark-text dark:text-white">
                    Explore Nearby Places
                  </h2>
                  <p className="font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant">
                    {filtered.length} destinations on map
                  </p>
                </div>
                <span className="px-sm py-xs rounded-full bg-soft-mint text-forest-green font-label text-label-sm">
                  {userLocation ? 'By Distance' : 'Leaflet OSM'}
                </span>
              </div>

              <div className="p-base flex flex-col gap-sm flex-1 overflow-y-auto">
                {filtered.map((dest) => {
                  const isSelected = selectedDestination?.id === dest.id;
                  const dist = userLocation
                    ? haversineKm(userLocation.lat, userLocation.lng, dest.latitude, dest.longitude)
                    : null;

                  return (
                    <article
                      key={dest.id}
                      onClick={() => handleSelectPlace(dest)}
                      className={`p-md rounded-lg flex gap-md items-start cursor-pointer transition-colors ${
                        isSelected
                          ? 'border-2 border-forest-green bg-soft-mint/40 dark:bg-dark-primary-container'
                          : 'border border-border dark:border-dark-outline bg-white dark:bg-dark-surface hover:border-emerald-green'
                      }`}
                    >
                      <img
                        src={dest.image_url}
                        alt={dest.name}
                        className="w-20 h-20 rounded-md object-cover shrink-0"
                      />
                      <div className="flex-1 flex flex-col gap-xs min-w-0">
                        <div className="flex items-center justify-between gap-xs">
                          <span className="font-label text-label-sm text-emerald-green">
                            {dest.category}
                          </span>
                          {isSelected ? (
                            <span className="font-label text-label-sm text-forest-green dark:text-primary-90">
                              Selected
                            </span>
                          ) : dist !== null ? (
                            <span className="font-body text-body-sm text-neutral-40">
                              {dist.toFixed(1)} km
                            </span>
                          ) : null}
                        </div>
                        <h3 className="font-title text-title-md text-dark-text dark:text-white truncate">
                          {dest.name}
                        </h3>
                        <p className="font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant">
                          {dest.area}, Dalaguete
                        </p>
                        <div className="pt-xs flex items-center gap-xs">
                          <Link
                            to={`/destinations/${dest.slug}`}
                            onClick={(e) => e.stopPropagation()}
                            className="px-sm py-xs rounded-btn bg-forest-green text-white font-label text-label-sm hover:bg-emerald-green"
                          >
                            View Details
                          </Link>
                          <a
                            href={directionsUrl(dest)}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="px-sm py-xs rounded-btn border border-border bg-white text-forest-green font-label text-label-sm hover:bg-soft-mint"
                          >
                            Directions
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="px-base py-md border-t border-border dark:border-dark-outline bg-warm-cream/60 dark:bg-dark-surface font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant">
                Distances are shown only when location permission is granted and coordinates are verified.
              </div>
            </aside>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
