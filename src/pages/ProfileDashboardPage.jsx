import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AccountLayout from '../components/AccountLayout';
import { useApp } from '../context/AppContext';
import { LANGUAGES } from '../data/translations';

export default function ProfileDashboardPage() {
  const {
    user,
    favorites,
    itineraries,
    reviews,
    checkins,
    activities,
    updateProfile,
    uploadAvatar,
    isSupabaseConfigured,
  } = useApp();

  const [fullName, setFullName] = useState(user?.full_name || '');
  const [preferredLanguage, setPreferredLanguage] = useState(user?.preferred_language || 'English');
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [saving, setSaving] = useState(false);

  const userReviews = reviews.filter((r) => r.user_id === user?.id);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!fullName.trim()) return;
    setSaving(true);
    await updateProfile({ full_name: fullName.trim(), preferred_language: preferredLanguage });
    setSaving(false);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSavePhoto = async () => {
    if (!selectedFile) return;
    await uploadAvatar(selectedFile);
    setSelectedFile(null);
    setPreviewUrl(null);
    setUploadModalOpen(false);
  };

  const handleRemovePhoto = async () => {
    await updateProfile({ avatar_url: null });
  };

  const memberDate = user?.created_at
    ? new Date(user.created_at).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })
    : 'January 2026';

  return (
    <AccountLayout>
      {/* 2. PROFILE HEADER */}
      <section
        aria-label="Profile Header"
        className="bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-lg lg:p-xl flex flex-wrap items-center justify-between gap-lg shadow-sm"
      >
        <div className="flex items-center gap-lg">
          {user?.avatar_url ? (
            <img
              src={user.avatar_url}
              alt={`${user.full_name} profile photo`}
              className="w-20 h-20 rounded-full object-cover border-2 border-soft-mint"
            />
          ) : (
            <span className="w-20 h-20 rounded-full bg-forest-green text-white font-display text-headline-md inline-flex items-center justify-center">
              {(user?.full_name || 'U').charAt(0).toUpperCase()}
            </span>
          )}
          <div className="flex flex-col gap-xs">
            <div className="flex flex-wrap items-center gap-sm">
              <h1 className="font-display text-headline-md text-dark-text dark:text-white">
                {user?.full_name}
              </h1>
              <span className="px-sm py-xs rounded-full bg-warm-cream dark:bg-dark-surface border border-border dark:border-dark-outline font-label text-label-sm text-neutral-40">
                {isSupabaseConfigured ? 'Supabase Account' : 'Demo Traveler'}
              </span>
            </div>
            <span className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant">
              {user?.email}
            </span>
            <span className="font-body text-body-sm text-emerald-green">
              Member since {memberDate}
            </span>
          </div>
        </div>
        <a
          href="#personal-info-heading"
          className="inline-flex items-center gap-xs px-lg py-sm rounded-btn bg-forest-green text-white font-label text-label-md hover:bg-emerald-green"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            edit
          </span>
          <span>Edit Profile</span>
        </a>
      </section>

      {/* 4. ACCOUNT OVERVIEW SUMMARY CARDS */}
      <section aria-label="Account Overview" className="grid grid-cols-2 md:grid-cols-4 gap-base">
        <Link
          to="/account/favorites"
          className="bg-white dark:bg-dark-surface-container rounded-lg border border-border dark:border-dark-outline p-lg flex flex-col gap-xs hover:border-emerald-green transition-colors"
        >
          <span className="font-label text-label-sm text-neutral-40">Favorite Destinations</span>
          <span className="font-display text-headline-lg text-forest-green dark:text-primary-90 tabular-nums">
            {favorites.length}
          </span>
          <span className="font-body text-body-sm text-emerald-green">View saved →</span>
        </Link>
        <Link
          to="/account/itineraries"
          className="bg-white dark:bg-dark-surface-container rounded-lg border border-border dark:border-dark-outline p-lg flex flex-col gap-xs hover:border-emerald-green transition-colors"
        >
          <span className="font-label text-label-sm text-neutral-40">Saved Itineraries</span>
          <span className="font-display text-headline-lg text-forest-green dark:text-primary-90 tabular-nums">
            {itineraries.length}
          </span>
          <span className="font-body text-body-sm text-emerald-green">Manage trips →</span>
        </Link>
        <Link
          to="/account/reviews"
          className="bg-white dark:bg-dark-surface-container rounded-lg border border-border dark:border-dark-outline p-lg flex flex-col gap-xs hover:border-emerald-green transition-colors"
        >
          <span className="font-label text-label-sm text-neutral-40">Submitted Reviews</span>
          <span className="font-display text-headline-lg text-forest-green dark:text-primary-90 tabular-nums">
            {userReviews.length}
          </span>
          <span className="font-body text-body-sm text-emerald-green">See reviews →</span>
        </Link>
        <Link
          to="/account/challenges"
          className="bg-white dark:bg-dark-surface-container rounded-lg border border-border dark:border-dark-outline p-lg flex flex-col gap-xs hover:border-emerald-green transition-colors"
        >
          <span className="font-label text-label-sm text-neutral-40">Completed Challenges</span>
          <span className="font-display text-headline-lg text-forest-green dark:text-primary-90 tabular-nums">
            {checkins.length}
          </span>
          <span className="font-body text-body-sm text-emerald-green">Explore &amp; Play →</span>
        </Link>
      </section>

      {/* 3. PERSONAL INFORMATION & 7. PROFILE PHOTO */}
      <section
        aria-labelledby="personal-info-heading"
        className="bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-lg lg:p-xl flex flex-col gap-lg"
      >
        <div className="flex items-center justify-between border-b border-border dark:border-dark-outline pb-base">
          <div>
            <h2 id="personal-info-heading" className="font-display text-headline-md text-dark-text dark:text-white">
              Personal Information
            </h2>
            <p className="font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant">
              Manage your name, language preference, and profile photo.
            </p>
          </div>
        </div>

        {/* Profile Photo Controls */}
        <div className="p-base rounded-lg bg-warm-cream/60 dark:bg-dark-surface border border-border dark:border-dark-outline flex flex-wrap items-center justify-between gap-base">
          <div className="flex items-center gap-md">
            {user?.avatar_url ? (
              <img
                src={user.avatar_url}
                alt="Avatar preview"
                className="w-16 h-16 rounded-full object-cover border border-border"
              />
            ) : (
              <span className="w-16 h-16 rounded-full bg-forest-green text-white font-display text-headline-sm inline-flex items-center justify-center">
                {(user?.full_name || 'U').charAt(0).toUpperCase()}
              </span>
            )}
            <div className="flex flex-col">
              <span className="font-title text-title-md text-dark-text dark:text-white">Profile Photo</span>
              <span className="font-body text-body-sm text-neutral-40">
                JPG or PNG image stored via Supabase Storage
              </span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-xs">
            <button
              type="button"
              onClick={() => setUploadModalOpen(true)}
              className="px-md py-xs rounded-btn bg-forest-green text-white font-label text-label-sm hover:bg-emerald-green"
            >
              {user?.avatar_url ? 'Change Photo' : 'Upload Photo'}
            </button>
            {user?.avatar_url && (
              <button
                type="button"
                onClick={handleRemovePhoto}
                className="px-md py-xs rounded-btn border border-border bg-white text-error font-label text-label-sm hover:bg-warm-cream"
              >
                Remove Photo
              </button>
            )}
          </div>
        </div>

        <form onSubmit={handleSaveProfile} className="grid grid-cols-1 md:grid-cols-2 gap-base">
          <div className="flex flex-col gap-xs">
            <label htmlFor="prof-name" className="font-label text-label-md text-dark-text dark:text-white">
              Full Name
            </label>
            <input
              id="prof-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="px-base py-sm rounded-md bg-white dark:bg-dark-surface border border-border dark:border-dark-outline text-body-md text-dark-text dark:text-white"
            />
          </div>

          <div className="flex flex-col gap-xs">
            <label htmlFor="prof-lang" className="font-label text-label-md text-dark-text dark:text-white">
              Preferred Language
            </label>
            <select
              id="prof-lang"
              value={preferredLanguage}
              onChange={(e) => setPreferredLanguage(e.target.value)}
              className="px-base py-sm rounded-md bg-white dark:bg-dark-surface border border-border dark:border-dark-outline text-body-md text-dark-text dark:text-white"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.code}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2 flex flex-col gap-xs">
            <label htmlFor="prof-email" className="font-label text-label-md text-dark-text dark:text-white">
              Email Address (Verified)
            </label>
            <input
              id="prof-email"
              type="email"
              value={user?.email || ''}
              disabled
              className="px-base py-sm rounded-md bg-warm-cream dark:bg-dark-surface border border-border dark:border-dark-outline text-body-md text-neutral-40 cursor-not-allowed"
            />
            <span className="font-body text-body-sm text-neutral-40">
              Verified email addresses cannot be edited directly without completing an email verification flow.
            </span>
          </div>

          <div className="md:col-span-2 flex items-center justify-end gap-sm pt-sm border-t border-border dark:border-dark-outline">
            <button
              type="button"
              onClick={() => {
                setFullName(user?.full_name || '');
                setPreferredLanguage(user?.preferred_language || 'English');
              }}
              className="px-lg py-sm rounded-btn border border-border bg-white text-dark-text font-label text-label-md hover:bg-warm-cream"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-lg py-sm rounded-btn bg-forest-green text-white font-label text-label-md hover:bg-emerald-green"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </section>

      {/* 5. RECENT ACTIVITY */}
      <section
        aria-labelledby="activity-heading"
        className="bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-lg lg:p-xl flex flex-col gap-base"
      >
        <div className="flex items-center justify-between">
          <h2 id="activity-heading" className="font-display text-headline-md text-dark-text dark:text-white">
            Recent Activity
          </h2>
          <span className="font-label text-label-sm text-neutral-40">{activities.length} updates</span>
        </div>

        {activities.length === 0 ? (
          <div className="p-lg rounded-lg border border-dashed border-border text-center flex flex-col items-center gap-xs">
            <span className="font-title text-title-md text-dark-text dark:text-white">No recent activity</span>
            <p className="font-body text-body-sm text-neutral-40">
              Your saved places and trip updates will appear here.
            </p>
            <Link to="/explore" className="font-label text-label-sm text-forest-green mt-xs">
              Start Exploring →
            </Link>
          </div>
        ) : (
          <ul className="flex flex-col gap-sm">
            {activities.slice(0, 6).map((act) => (
              <li
                key={act.id}
                className="p-md rounded-lg bg-warm-cream/60 dark:bg-dark-surface border border-border dark:border-dark-outline flex items-center justify-between gap-base"
              >
                <div className="flex items-center gap-md">
                  <span className="material-symbols-outlined text-[20px] text-forest-green dark:text-primary-90" aria-hidden="true">
                    {act.icon}
                  </span>
                  <span className="font-body text-body-md text-dark-text dark:text-white">{act.text}</span>
                </div>
                <span className="font-body text-body-sm text-neutral-40 shrink-0">{act.time}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* IMAGE UPLOAD MODAL */}
      {uploadModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Upload Profile Photo"
          className="fixed inset-0 z-50 bg-forest-green/70 flex items-center justify-center p-base"
        >
          <div className="max-w-md w-full bg-white rounded-xl border border-emerald-green p-xl shadow-xl flex flex-col gap-base">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-lg text-dark-text">Upload Profile Photo</h2>
              <button
                type="button"
                onClick={() => setUploadModalOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-soft-mint inline-flex items-center justify-center text-dark-text"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <label className="border-2 border-dashed border-border rounded-lg bg-warm-cream/60 p-xl flex flex-col items-center text-center gap-sm cursor-pointer hover:border-emerald-green transition-colors">
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Selected avatar preview"
                  className="w-24 h-24 rounded-full object-cover border-2 border-emerald-green"
                />
              ) : (
                <span className="w-12 h-12 rounded-full bg-soft-mint text-forest-green inline-flex items-center justify-center">
                  <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                    cloud_upload
                  </span>
                </span>
              )}
              <p className="font-body text-body-md text-dark-text">
                {selectedFile ? selectedFile.name : 'Choose an image file from your device'}
              </p>
              <p className="font-body text-body-sm text-neutral-40">
                Supports JPG or PNG stored via Supabase Storage
              </p>
              <input type="file" accept="image/*" onChange={handleFileChange} className="sr-only" />
            </label>

            <div className="flex justify-end gap-sm pt-xs">
              <button
                type="button"
                onClick={() => setUploadModalOpen(false)}
                className="px-md py-sm rounded-btn border border-border bg-white text-dark-text font-label text-label-md"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!selectedFile}
                onClick={handleSavePhoto}
                className="px-md py-sm rounded-btn bg-forest-green text-white font-label text-label-md hover:bg-emerald-green disabled:opacity-50"
              >
                Save Photo
              </button>
            </div>
          </div>
        </div>
      )}
    </AccountLayout>
  );
}
