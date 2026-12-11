import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import AccountLayout from '../components/AccountLayout';
import MiniLeafletMap from '../components/MiniLeafletMap';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/destinations';

function haversineKm(a, b) {
  const toRad = (v) => (v * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const x =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(a.latitude)) *
      Math.cos(toRad(b.latitude)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

export default function ItinerariesPage() {
  const {
    destinations,
    itineraries,
    createItinerary,
    updateItinerary,
    deleteItinerary,
    addDestinationToItinerary,
    removeDestinationFromItinerary,
    reorderItineraryDestination,
  } = useApp();

  const [selectedId, setSelectedId] = useState(itineraries[0]?.id || null);
  const [addSearch, setAddSearch] = useState('');
  const [addCategory, setAddCategory] = useState('All');

  // Create / Edit Modal
  const [modalMode, setModalMode] = useState(null); // 'create' | 'edit' | null
  const [editingId, setEditingId] = useState(null);
  const [formName, setFormName] = useState('');
  const [formDate, setFormDate] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formNotes, setFormNotes] = useState('');

  // Delete confirmation modal
  const [deleteTarget, setDeleteTarget] = useState(null);

  const activeItinerary = useMemo(
    () => itineraries.find((it) => it.id === selectedId) || itineraries[0] || null,
    [itineraries, selectedId]
  );

  const activeStops = useMemo(() => {
    if (!activeItinerary) return [];
    return activeItinerary.destination_ids
      .map((id) => destinations.find((d) => d.id === id))
      .filter(Boolean);
  }, [activeItinerary, destinations]);

  const totalDistanceKm = useMemo(() => {
    if (activeStops.length < 2) return null;
    let sum = 0;
    for (let i = 0; i < activeStops.length - 1; i++) {
      sum += haversineKm(activeStops[i], activeStops[i + 1]);
    }
    return sum;
  }, [activeStops]);

  const addableDestinations = useMemo(() => {
    let list = destinations;
    if (addCategory !== 'All') list = list.filter((d) => d.category === addCategory);
    if (addSearch.trim()) {
      const q = addSearch.toLowerCase();
      list = list.filter(
        (d) => d.name.toLowerCase().includes(q) || d.area.toLowerCase().includes(q)
      );
    }
    return list;
  }, [destinations, addCategory, addSearch]);

  const openCreateModal = () => {
    setModalMode('create');
    setEditingId(null);
    setFormName('');
    setFormDate('');
    setFormDesc('');
    setFormNotes('');
  };

  const openEditModal = (itin) => {
    setModalMode('edit');
    setEditingId(itin.id);
    setFormName(itin.name);
    setFormDate(itin.travel_date || '');
    setFormDesc(itin.description || '');
    setFormNotes(itin.notes || '');
  };

  const handleModalSubmit = async (e) => {
    e.preventDefault();
    if (!formName.trim()) return;
    if (modalMode === 'create') {
      const created = await createItinerary({
        name: formName,
        travelDate: formDate,
        description: formDesc,
        notes: formNotes,
      });
      setSelectedId(created.id);
    } else if (modalMode === 'edit' && editingId) {
      await updateItinerary(editingId, {
        name: formName.trim(),
        travel_date: formDate,
        description: formDesc.trim(),
        notes: formNotes.trim(),
      });
    }
    setModalMode(null);
  };

  return (
    <AccountLayout>
      {/* 1. PAGE HEADER */}
      <section
        aria-label="Itineraries Header"
        className="bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-lg lg:p-xl flex flex-wrap items-center justify-between gap-lg shadow-sm"
      >
        <div className="max-w-xl flex flex-col gap-xs">
          <h1 className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white">
            My Travel Itineraries.
          </h1>
          <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant">
            Organize your favorite destinations and create a travel plan for your next Dalaguete adventure.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-xs px-lg py-md rounded-btn bg-forest-green text-white font-label text-label-lg hover:bg-emerald-green shrink-0"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            add
          </span>
          <span>Create New Itinerary</span>
        </button>
      </section>

      {itineraries.length === 0 ? (
        /* EMPTY STATE */
        <section className="bg-white dark:bg-dark-surface-container rounded-xl border border-dashed border-border p-xl flex flex-col sm:flex-row items-center justify-between gap-lg">
          <div className="flex items-center gap-md">
            <span className="w-12 h-12 rounded-full bg-soft-mint text-forest-green inline-flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                explore
              </span>
            </span>
            <div className="flex flex-col gap-xs">
              <h2 className="font-title text-title-lg text-dark-text dark:text-white">
                Your Next Adventure Starts Here.
              </h2>
              <p className="font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant">
                You haven't created an itinerary yet. Start planning by adding destinations you want to visit.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={openCreateModal}
            className="px-lg py-sm rounded-btn bg-forest-green text-white font-label text-label-md hover:bg-emerald-green shrink-0"
          >
            Create Your First Itinerary
          </button>
        </section>
      ) : (
        <>
          {/* 3. SAVED ITINERARIES LIST */}
          <section aria-label="Saved Itineraries" className="grid grid-cols-1 md:grid-cols-2 gap-xl items-stretch">
            {itineraries.map((itin) => {
              const isSelected = activeItinerary?.id === itin.id;
              return (
                <article
                  key={itin.id}
                  className={`bg-white dark:bg-dark-surface-container rounded-xl overflow-hidden flex flex-col shadow-sm transition-colors ${
                    isSelected
                      ? 'border-2 border-forest-green'
                      : 'border border-border dark:border-dark-outline hover:border-emerald-green'
                  }`}
                >
                  <img src={itin.cover_image} alt={itin.name} className="w-full h-44 object-cover" />
                  <div className="p-lg flex-1 flex flex-col justify-between gap-base">
                    <div className="flex flex-col gap-xs">
                      <div className="flex items-center justify-between gap-xs">
                        <span className="px-sm py-xs rounded-full bg-soft-mint text-forest-green font-label text-label-sm">
                          {itin.destination_ids.length}{' '}
                          {itin.destination_ids.length === 1 ? 'Destination' : 'Destinations'}
                        </span>
                        <span className="font-body text-body-sm text-neutral-40">
                          {itin.travel_date ? itin.travel_date : 'Flexible Date'}
                        </span>
                      </div>
                      <h2 className="font-title text-title-lg text-dark-text dark:text-white">
                        {itin.name}
                      </h2>
                      <p className="font-body text-body-sm text-neutral-40">
                        Last updated {itin.updated_at || 'recently'}
                      </p>
                    </div>
                    <div className="pt-sm border-t border-border dark:border-dark-outline flex items-center justify-between gap-xs">
                      <button
                        type="button"
                        onClick={() => setSelectedId(itin.id)}
                        className={`px-md py-xs rounded-btn font-label text-label-sm ${
                          isSelected
                            ? 'bg-emerald-green text-white'
                            : 'bg-forest-green text-white hover:bg-emerald-green'
                        }`}
                      >
                        {isSelected ? 'Viewing Itinerary' : 'View Itinerary'}
                      </button>
                      <div className="flex items-center gap-xs">
                        <button
                          type="button"
                          onClick={() => openEditModal(itin)}
                          className="px-sm py-xs rounded-btn border border-border text-dark-text dark:text-white font-label text-label-sm hover:bg-soft-mint hover:text-forest-green"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(itin)}
                          className="px-sm py-xs rounded-btn border border-border text-error font-label text-label-sm hover:bg-warm-cream"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>

          {/* 5. ACTIVE ITINERARY DETAILS & 7. TRAVEL PLAN OVERVIEW */}
          {activeItinerary && (
            <section
              aria-labelledby="details-heading"
              className="bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-lg lg:p-xl flex flex-col gap-lg shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-base pb-base border-b border-border dark:border-dark-outline">
                <div className="flex flex-col gap-xs">
                  <span className="font-label text-label-sm uppercase tracking-widest text-emerald-green">
                    Active Itinerary Details
                  </span>
                  <h2 id="details-heading" className="font-display text-headline-md text-dark-text dark:text-white">
                    {activeItinerary.name}
                  </h2>
                  <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant">
                    {activeItinerary.description}
                  </p>
                </div>
                <a
                  href="#add-dest-heading"
                  className="inline-flex items-center gap-xs px-md py-sm rounded-btn bg-forest-green text-white font-label text-label-md hover:bg-emerald-green"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    add_location_alt
                  </span>
                  <span>Add Destination</span>
                </a>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
                {/* Ordered Stops (7 cols) */}
                <div className="lg:col-span-7 flex flex-col gap-sm">
                  {activeStops.length === 0 ? (
                    <div className="p-xl rounded-lg border border-dashed border-border text-center text-body-md text-neutral-40">
                      No destinations added yet. Pick spots below to start building your Dalaguete route.
                    </div>
                  ) : (
                    activeStops.map((stop, idx) => (
                      <div
                        key={stop.id}
                        className="p-md rounded-lg border border-border dark:border-dark-outline bg-warm-cream/60 dark:bg-dark-surface flex items-center gap-md"
                      >
                        <span className="w-8 h-8 rounded-full bg-forest-green text-white font-label text-label-md inline-flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <img
                          src={stop.image_url}
                          alt={stop.name}
                          className="w-16 h-16 rounded-md object-cover shrink-0"
                        />
                        <div className="flex-1 flex flex-col min-w-0">
                          <Link
                            to={`/destinations/${stop.slug}`}
                            className="font-title text-title-md text-dark-text dark:text-white hover:text-emerald-green truncate"
                          >
                            {stop.name}
                          </Link>
                          <span className="font-body text-body-sm text-neutral-40">
                            {stop.category} · {stop.area}
                          </span>
                        </div>
                        <div className="flex items-center gap-xs shrink-0">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => reorderItineraryDestination(activeItinerary.id, idx, -1)}
                            aria-label="Move up"
                            className="w-8 h-8 rounded border border-border bg-white inline-flex items-center justify-center text-forest-green disabled:text-neutral-40 disabled:opacity-40"
                          >
                            <span className="material-symbols-outlined text-[16px]">arrow_upward</span>
                          </button>
                          <button
                            type="button"
                            disabled={idx === activeStops.length - 1}
                            onClick={() => reorderItineraryDestination(activeItinerary.id, idx, 1)}
                            aria-label="Move down"
                            className="w-8 h-8 rounded border border-border bg-white inline-flex items-center justify-center text-forest-green disabled:text-neutral-40 disabled:opacity-40"
                          >
                            <span className="material-symbols-outlined text-[16px]">arrow_downward</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => removeDestinationFromItinerary(activeItinerary.id, stop.id)}
                            aria-label="Remove destination"
                            className="w-8 h-8 rounded border border-border bg-white inline-flex items-center justify-center text-error hover:bg-warm-cream"
                          >
                            <span className="material-symbols-outlined text-[16px]">close</span>
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Live Leaflet Route Map & Travel Plan Overview (5 cols) */}
                <div className="lg:col-span-5 flex flex-col gap-base">
                  <MiniLeafletMap points={activeStops} heightClass="h-48" showRoute />

                  <div className="p-base rounded-lg bg-warm-cream/60 dark:bg-dark-surface border border-border dark:border-dark-outline flex flex-col gap-xs text-body-sm">
                    <span className="font-title text-title-md text-dark-text dark:text-white">
                      Travel Plan Overview
                    </span>
                    <div className="flex justify-between">
                      <span className="text-neutral-40">Total destinations</span>
                      <span className="font-label text-dark-text dark:text-white">
                        {activeStops.length} {activeStops.length === 1 ? 'stop' : 'stops'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-40">Estimated straight-line route</span>
                      <span className="font-label text-dark-text dark:text-white text-right">
                        {totalDistanceKm !== null
                          ? `~${totalDistanceKm.toFixed(1)} km`
                          : 'Add 2+ stops to calculate'}
                      </span>
                    </div>
                    {activeItinerary.notes && (
                      <div className="pt-xs border-t border-border dark:border-dark-outline text-neutral-40">
                        Notes: {activeItinerary.notes}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* 6. ADD DESTINATIONS TO ITINERARY */}
          {activeItinerary && (
            <section
              aria-labelledby="add-dest-heading"
              className="bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-lg lg:p-xl flex flex-col gap-base"
            >
              <div className="flex flex-wrap items-center justify-between gap-base">
                <h2 id="add-dest-heading" className="font-title text-title-lg text-dark-text dark:text-white">
                  Add Destinations to &ldquo;{activeItinerary.name}&rdquo;
                </h2>
                <div className="flex flex-wrap items-center gap-xs">
                  {['All', ...CATEGORIES.slice(0, 5).map((c) => c.id)].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setAddCategory(cat)}
                      className={`px-md py-xs rounded-full font-label text-label-sm transition-colors ${
                        addCategory === cat
                          ? 'bg-forest-green text-white'
                          : 'bg-white border border-border text-dark-text hover:bg-soft-mint'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <input
                type="search"
                value={addSearch}
                onChange={(e) => setAddSearch(e.target.value)}
                placeholder="Search destinations to add..."
                className="w-full px-base py-sm rounded-md bg-warm-cream/60 dark:bg-dark-surface border border-border dark:border-dark-outline text-body-md text-dark-text dark:text-white"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-base">
                {addableDestinations.map((dest) => {
                  const alreadyIn = activeItinerary.destination_ids.includes(dest.id);
                  return (
                    <div
                      key={dest.id}
                      className="p-md rounded-lg border border-border dark:border-dark-outline flex items-center justify-between gap-sm"
                    >
                      <div className="flex items-center gap-sm min-w-0">
                        <img
                          src={dest.image_url}
                          alt={dest.name}
                          className="w-12 h-12 rounded object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <span className="font-title text-title-md text-dark-text dark:text-white block truncate">
                            {dest.name}
                          </span>
                          <p className="font-body text-body-sm text-neutral-40">
                            {dest.category} · {dest.area}
                          </p>
                        </div>
                      </div>
                      {alreadyIn ? (
                        <span className="px-md py-xs rounded-btn bg-soft-mint text-forest-green font-label text-label-sm shrink-0">
                          Already Added
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => addDestinationToItinerary(activeItinerary.id, dest.id)}
                          className="px-md py-xs rounded-btn bg-forest-green text-white font-label text-label-sm hover:bg-emerald-green shrink-0"
                        >
                          Add
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </>
      )}

      {/* CREATE / EDIT ITINERARY MODAL */}
      {modalMode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modalMode === 'create' ? 'Create New Itinerary' : 'Edit Itinerary'}
          className="fixed inset-0 z-50 bg-forest-green/70 flex items-center justify-center p-base"
        >
          <div className="max-w-md w-full bg-white rounded-xl border border-emerald-green p-xl shadow-xl flex flex-col gap-base">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-headline-sm text-dark-text">
                {modalMode === 'create' ? 'New Itinerary' : 'Edit Itinerary'}
              </h2>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                className="w-8 h-8 rounded-full hover:bg-soft-mint inline-flex items-center justify-center text-dark-text"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleModalSubmit} className="flex flex-col gap-sm">
              <div className="flex flex-col gap-xs">
                <label htmlFor="itin-name" className="font-label text-label-md text-dark-text">
                  Itinerary Name
                </label>
                <input
                  id="itin-name"
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g., Weekend Highland & Spring Escape"
                  className="px-md py-sm rounded-md border border-border text-body-md"
                />
              </div>

              <div className="flex flex-col gap-xs">
                <label htmlFor="itin-date" className="font-label text-label-md text-dark-text">
                  Travel Date (optional)
                </label>
                <input
                  id="itin-date"
                  type="date"
                  value={formDate}
                  onChange={(e) => setFormDate(e.target.value)}
                  className="px-md py-sm rounded-md border border-border text-body-md"
                />
              </div>

              <div className="flex flex-col gap-xs">
                <label htmlFor="itin-desc" className="font-label text-label-md text-dark-text">
                  Short Description (optional)
                </label>
                <input
                  id="itin-desc"
                  type="text"
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  placeholder="A relaxed Dalaguete nature getaway..."
                  className="px-md py-sm rounded-md border border-border text-body-md"
                />
              </div>

              <div className="flex flex-col gap-xs">
                <label htmlFor="itin-notes" className="font-label text-label-md text-dark-text">
                  Packing / Travel Notes (optional)
                </label>
                <textarea
                  id="itin-notes"
                  rows={2}
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  placeholder="Bring water, trail shoes, and light jacket..."
                  className="px-md py-sm rounded-md border border-border text-body-md"
                />
              </div>

              <div className="flex justify-end gap-sm pt-sm border-t border-border">
                <button
                  type="button"
                  onClick={() => setModalMode(null)}
                  className="px-md py-sm rounded-btn border border-border text-dark-text font-label text-label-md"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-lg py-sm rounded-btn bg-forest-green text-white font-label text-label-md hover:bg-emerald-green"
                >
                  {modalMode === 'create' ? 'Create Itinerary' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Delete Itinerary"
          className="fixed inset-0 z-50 bg-forest-green/70 flex items-center justify-center p-base"
        >
          <div className="max-w-md w-full bg-white rounded-xl border border-border p-xl shadow-xl flex flex-col gap-base">
            <h2 className="font-title text-title-lg text-dark-text">Delete Itinerary?</h2>
            <p className="font-body text-body-md text-neutral-40">
              Are you sure you want to delete <strong>{deleteTarget.name}</strong>? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-sm pt-xs">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-md py-sm rounded-btn border border-border text-dark-text font-label text-label-md"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  await deleteItinerary(deleteTarget.id);
                  setDeleteTarget(null);
                }}
                className="px-md py-sm rounded-btn bg-error text-white font-label text-label-md"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </AccountLayout>
  );
}
