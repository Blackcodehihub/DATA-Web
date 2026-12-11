import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AccountLayout from '../components/AccountLayout';
import { useApp } from '../context/AppContext';
import { LANGUAGES } from '../data/translations';

export default function AccountSettingsPage() {
  const {
    user,
    language,
    setLanguage,
    theme,
    setTheme,
    updateProfile,
    uploadAvatar,
    updatePassword,
    signOut,
    deleteAccount,
    showToast,
  } = useApp();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(user?.full_name || '');
  const [selectedLang, setSelectedLang] = useState(language);
  const [notifications, setNotifications] = useState(
    user?.notifications || {
      accountEmails: true,
      itineraryReminders: true,
      tourismUpdates: false,
      productAnnouncements: false,
    }
  );
  const [savingInfo, setSavingInfo] = useState(false);

  // Modals
  const [pwModalOpen, setPwModalOpen] = useState(false);
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [pwError, setPwError] = useState('');

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const handleSaveInfo = async () => {
    if (!fullName.trim()) {
      showToast('Invalid form information: Full name cannot be empty.', 'error');
      return;
    }
    setSavingInfo(true);
    await updateProfile({ full_name: fullName.trim() });
    setSavingInfo(false);
  };

  const handleSaveLanguage = async () => {
    await setLanguage(selectedLang);
    showToast(`Language updated to ${selectedLang}.`);
  };

  const handleToggleNotif = async (key) => {
    const next = { ...notifications, [key]: !notifications[key] };
    setNotifications(next);
    await updateProfile({ notifications: next });
  };

  const handlePhotoSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await uploadAvatar(file);
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (!currentPw || newPw.length < 8) {
      setPwError('Enter your current password and a new password with at least 8 characters.');
      return;
    }
    if (newPw !== confirmPw) {
      setPwError('New passwords do not match.');
      return;
    }
    setPwError('');
    const { error } = await updatePassword(newPw);
    if (error) {
      setPwError(error);
      return;
    }
    setCurrentPw('');
    setNewPw('');
    setConfirmPw('');
    setPwModalOpen(false);
    showToast('Password updated.');
  };

  const handleConfirmDelete = async () => {
    await deleteAccount();
    setDeleteModalOpen(false);
    navigate('/');
  };

  return (
    <AccountLayout>
      {/* 1. PAGE HEADER */}
      <section
        aria-label="Settings Header"
        className="bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-lg lg:p-xl flex flex-col gap-xs shadow-sm"
      >
        <h1 className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-text dark:text-white">
          Account Settings.
        </h1>
        <p className="font-body text-body-lg text-neutral-40 dark:text-dark-on-surface-variant">
          Manage your account information, preferences, and security.
        </p>
      </section>

      {/* 3. PERSONAL INFORMATION */}
      <section
        aria-labelledby="set-info-heading"
        className="bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-lg lg:p-xl flex flex-col gap-lg"
      >
        <div className="flex items-center justify-between border-b border-border dark:border-dark-outline pb-base">
          <h2 id="set-info-heading" className="font-display text-headline-md text-dark-text dark:text-white">
            Personal Information
          </h2>
        </div>

        <div className="flex items-center gap-md">
          {user?.avatar_url ? (
            <img
              src={user.avatar_url}
              alt={`${user.full_name} profile photo`}
              className="w-16 h-16 rounded-full object-cover border border-border"
            />
          ) : (
            <span className="w-16 h-16 rounded-full bg-forest-green text-white font-display text-headline-sm inline-flex items-center justify-center">
              {(user?.full_name || 'U').charAt(0).toUpperCase()}
            </span>
          )}
          <div className="flex flex-col gap-xs">
            <span className="font-title text-title-md text-dark-text dark:text-white">Profile Photo</span>
            <label className="font-label text-label-sm text-forest-green dark:text-primary-90 hover:text-emerald-green cursor-pointer">
              Change Profile Photo
              <input type="file" accept="image/*" onChange={handlePhotoSelect} className="sr-only" />
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-base">
          <div className="flex flex-col gap-xs">
            <label htmlFor="set-name" className="font-label text-label-md text-dark-text dark:text-white">
              Full Name
            </label>
            <input
              id="set-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="px-base py-sm rounded-md bg-white dark:bg-dark-surface border border-border dark:border-dark-outline text-body-md text-dark-text dark:text-white"
            />
          </div>
          <div className="flex flex-col gap-xs">
            <label htmlFor="set-email" className="font-label text-label-md text-dark-text dark:text-white">
              Email Address
            </label>
            <input
              id="set-email"
              type="email"
              value={user?.email || ''}
              disabled
              className="px-base py-sm rounded-md bg-warm-cream dark:bg-dark-surface border border-border dark:border-dark-outline text-body-md text-neutral-40 cursor-not-allowed"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-sm pt-sm border-t border-border dark:border-dark-outline">
          <button
            type="button"
            onClick={() => setFullName(user?.full_name || '')}
            className="px-lg py-sm rounded-btn border border-border bg-white text-dark-text font-label text-label-md"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={savingInfo}
            onClick={handleSaveInfo}
            className="px-lg py-sm rounded-btn bg-forest-green text-white font-label text-label-md hover:bg-emerald-green inline-flex items-center gap-xs"
          >
            {savingInfo ? 'Saving changes...' : 'Save Changes'}
          </button>
        </div>
      </section>

      {/* 4. LANGUAGE PREFERENCES & 5. APPEARANCE SETTINGS */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-xl items-stretch">
        {/* Language Preferences */}
        <div className="bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-lg lg:p-xl flex flex-col justify-between gap-base">
          <div className="flex flex-col gap-sm">
            <h2 className="font-display text-headline-md text-dark-text dark:text-white">
              Language Preferences
            </h2>
            <p className="font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant">
              Choose your preferred language for the D.A.T.A. platform.
            </p>
            <div className="flex flex-col gap-xs pt-xs">
              <label htmlFor="set-lang" className="font-label text-label-md text-dark-text dark:text-white">
                Current Language: <span className="text-forest-green dark:text-primary-90">{language}</span>
              </label>
              <select
                id="set-lang"
                value={selectedLang}
                onChange={(e) => setSelectedLang(e.target.value)}
                className="px-base py-sm rounded-md bg-white dark:bg-dark-surface border border-border dark:border-dark-outline text-body-md text-dark-text dark:text-white"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.code} {l.native !== l.code ? `(${l.native})` : ''}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <button
            type="button"
            onClick={handleSaveLanguage}
            className="w-full py-sm rounded-btn bg-forest-green text-white font-label text-label-md hover:bg-emerald-green"
          >
            Save Language
          </button>
        </div>

        {/* Appearance Settings */}
        <div className="bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-lg lg:p-xl flex flex-col justify-between gap-base">
          <div className="flex flex-col gap-sm">
            <h2 className="font-display text-headline-md text-dark-text dark:text-white">Appearance</h2>
            <p className="font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant">
              Select how D.A.T.A. appears on your device.
            </p>
            <div className="grid grid-cols-3 gap-xs pt-xs" role="radiogroup" aria-label="Theme preference">
              {[
                { id: 'light', label: 'Light Mode', icon: 'light_mode' },
                { id: 'dark', label: 'Dark Mode', icon: 'dark_mode' },
                { id: 'system', label: 'System Default', icon: 'desktop_windows' },
              ].map((opt) => {
                const active = theme === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setTheme(opt.id)}
                    className={`p-md rounded-lg flex flex-col items-center gap-xs font-label text-label-sm transition-colors ${
                      active
                        ? 'border-2 border-forest-green bg-soft-mint/50 text-forest-green'
                        : 'border border-border bg-white text-neutral-40 hover:bg-warm-cream/60'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {opt.icon}
                    </span>
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <span className="font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant">
            {theme === 'light'
              ? 'Light Mode is currently selected.'
              : theme === 'dark'
              ? 'Dark Mode is currently selected.'
              : 'System Default theme is currently active.'}
          </span>
        </div>
      </section>

      {/* 6. NOTIFICATION PREFERENCES */}
      <section
        aria-labelledby="notif-heading"
        className="bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-lg lg:p-xl flex flex-col gap-base"
      >
        <div>
          <h2 id="notif-heading" className="font-display text-headline-md text-dark-text dark:text-white">
            Notifications
          </h2>
          <p className="font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant">
            Optional preferences are saved to your profile and apply when notification delivery is enabled.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-sm">
          {[
            { key: 'accountEmails', label: 'Account-related emails' },
            { key: 'itineraryReminders', label: 'Itinerary reminders' },
            { key: 'tourismUpdates', label: 'Tourism updates' },
            { key: 'productAnnouncements', label: 'Product announcements' },
          ].map((item) => (
            <label
              key={item.key}
              className="p-md rounded-lg border border-border dark:border-dark-outline flex items-center justify-between gap-sm cursor-pointer"
            >
              <span className="font-body text-body-md text-dark-text dark:text-white">{item.label}</span>
              <input
                type="checkbox"
                checked={Boolean(notifications[item.key])}
                onChange={() => handleToggleNotif(item.key)}
                className="rounded border-border text-forest-green focus:ring-forest-green"
              />
            </label>
          ))}
        </div>
      </section>

      {/* 7. SECURITY SETTINGS */}
      <section
        aria-labelledby="security-heading"
        className="bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-lg lg:p-xl flex flex-col gap-base"
      >
        <div className="flex flex-col gap-xs">
          <h2 id="security-heading" className="font-display text-headline-md text-dark-text dark:text-white">
            Security
          </h2>
          <p className="font-body text-body-sm text-neutral-40 dark:text-dark-on-surface-variant">
            Manage your password and active session.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-sm">
          <button
            type="button"
            onClick={() => setPwModalOpen(true)}
            className="py-sm rounded-btn bg-forest-green text-white font-label text-label-md hover:bg-emerald-green"
          >
            Change Password
          </button>
          <Link
            to="/reset-password"
            className="py-sm rounded-btn border border-border bg-white text-forest-green font-label text-label-md text-center hover:bg-soft-mint"
          >
            Reset Password
          </Link>
          <button
            type="button"
            onClick={async () => {
              await signOut();
              navigate('/');
            }}
            className="py-sm rounded-btn border border-border bg-warm-cream/60 text-dark-text font-label text-label-md hover:bg-warm-cream"
          >
            Sign Out
          </button>
        </div>
      </section>

      {/* 8. DANGER ZONE */}
      <section
        aria-labelledby="danger-heading"
        className="bg-white dark:bg-dark-surface-container rounded-xl border-2 border-error p-lg lg:p-xl flex flex-wrap items-center justify-between gap-base"
      >
        <div className="flex flex-col gap-xs">
          <h2 id="danger-heading" className="font-title text-title-lg text-error">
            Delete Account
          </h2>
          <p className="font-body text-body-md text-neutral-40 dark:text-dark-on-surface-variant">
            Permanently delete your account and associated personal information.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setDeleteModalOpen(true)}
          className="px-lg py-sm rounded-btn bg-error text-white font-label text-label-md shrink-0 hover:opacity-90"
        >
          Delete Account
        </button>
      </section>

      {/* CHANGE PASSWORD MODAL */}
      {pwModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Change Password"
          className="fixed inset-0 z-50 bg-forest-green/70 flex items-center justify-center p-base"
        >
          <div className="max-w-md w-full bg-white rounded-xl border border-emerald-green p-xl shadow-xl flex flex-col gap-base">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-lg text-dark-text">Change Password</h2>
              <button
                type="button"
                onClick={() => setPwModalOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-soft-mint inline-flex items-center justify-center"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {pwError && <div className="p-sm rounded border border-error text-error text-body-sm">{pwError}</div>}

            <form onSubmit={handlePasswordChange} className="flex flex-col gap-sm">
              <input
                type="password"
                value={currentPw}
                onChange={(e) => setCurrentPw(e.target.value)}
                placeholder="Current Password"
                className="px-md py-sm rounded-md border border-border text-body-md"
              />
              <input
                type="password"
                value={newPw}
                onChange={(e) => setNewPw(e.target.value)}
                placeholder="New Password (min 8 characters)"
                className="px-md py-sm rounded-md border border-border text-body-md"
              />
              <input
                type="password"
                value={confirmPw}
                onChange={(e) => setConfirmPw(e.target.value)}
                placeholder="Confirm New Password"
                className="px-md py-sm rounded-md border border-border text-body-md"
              />
              <div className="flex justify-end gap-sm pt-sm">
                <button
                  type="button"
                  onClick={() => setPwModalOpen(false)}
                  className="px-md py-sm rounded-btn border border-border text-dark-text font-label text-label-md"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-lg py-sm rounded-btn bg-forest-green text-white font-label text-label-md hover:bg-emerald-green"
                >
                  Update Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE ACCOUNT CONFIRMATION MODAL */}
      {deleteModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm Account Deletion"
          className="fixed inset-0 z-50 bg-forest-green/70 flex items-center justify-center p-base"
        >
          <div className="max-w-md w-full bg-white rounded-xl border-2 border-error p-xl shadow-xl flex flex-col gap-base">
            <h2 className="font-title text-title-lg text-error">Confirm Account Deletion</h2>
            <p className="font-body text-body-md text-dark-text">
              This action cannot be undone. Your saved favorites, itineraries, and profile preferences will be permanently deleted.
            </p>
            <div className="flex justify-end gap-sm pt-xs">
              <button
                type="button"
                onClick={() => setDeleteModalOpen(false)}
                className="px-md py-sm rounded-btn border border-border bg-white text-dark-text font-label text-label-md"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-md py-sm rounded-btn bg-error text-white font-label text-label-md"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </AccountLayout>
  );
}
