import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AccountLayout from '../components/AccountLayout';
import { useApp } from '../context/AppContext';

export default function ExplorePlayPage() {
  const { destinations, checkins, completeCheckin, showToast } = useApp();
  const [qrInput, setQrInput] = useState('');

  const totalPoints = destinations
    .filter((d) => checkins.includes(d.id))
    .reduce((acc, d) => acc + (d.challenge_points || 50), 0);

  const progressPct = Math.round((checkins.length / Math.max(1, destinations.length)) * 100);

  const badges = [
    {
      title: 'Highland Explorer',
      desc: 'Check in at Osmeña Peak',
      icon: 'terrain',
      unlocked: checkins.includes('dest-osmena-peak'),
    },
    {
      title: 'Spring Seeker',
      desc: 'Check in at Obong Spring',
      icon: 'water',
      unlocked: checkins.includes('dest-obong-spring'),
    },
    {
      title: 'Heritage Keeper',
      desc: 'Check in at San Guillermo Church',
      icon: 'account_balance',
      unlocked: checkins.includes('dest-san-guillermo'),
    },
    {
      title: 'Dalaguete Trailblazer',
      desc: 'Complete 5 landmark check-ins',
      icon: 'military_tech',
      unlocked: checkins.length >= 5,
    },
  ];

  const handleQrSubmit = (e) => {
    e.preventDefault();
    const token = qrInput.trim().toUpperCase();
    const match = destinations.find((d) => d.qr_code_token === token);
    if (!match) {
      showToast('QR marker code not recognized. Try clicking Check In on any landmark below.', 'error');
      return;
    }
    completeCheckin(match.id);
    setQrInput('');
  };

  return (
    <AccountLayout>
      {/* Hero Banner */}
      <section className="bg-forest-green text-white rounded-xl p-xl flex flex-col gap-base shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-base">
          <div className="flex flex-col gap-xs">
            <span className="font-label text-label-md uppercase tracking-widest text-muted-gold">
              Explore &amp; Play
            </span>
            <h1 className="font-display text-headline-lg-mobile md:text-headline-lg text-white">
              Dalaguete Adventure Challenges
            </h1>
            <p className="font-body text-body-md text-soft-mint max-w-xl">
              Scan landmark QR codes around Dalaguete, unlock local cultural facts, and collect badges as you explore.
            </p>
          </div>
          <div className="bg-emerald-green/40 border border-emerald-green rounded-lg px-lg py-md text-center">
            <span className="font-label text-label-sm text-soft-mint block">Explorer Points</span>
            <span className="font-display text-headline-lg text-muted-gold tabular-nums">
              {totalPoints} pts
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-xs pt-xs">
          <div className="flex justify-between font-label text-label-sm text-soft-mint">
            <span>
              {checkins.length} of {destinations.length} landmarks discovered
            </span>
            <span>{progressPct}%</span>
          </div>
          <div className="h-2 rounded-full bg-emerald-green/40 overflow-hidden">
            <div
              className="h-full rounded-full bg-muted-gold transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* QR Code Marker Entry */}
      <section className="bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-lg flex flex-col gap-sm">
        <h2 className="font-title text-title-lg text-dark-text dark:text-white">
          Redeem a Landmark QR Marker
        </h2>
        <form onSubmit={handleQrSubmit} className="flex flex-col sm:flex-row gap-sm">
          <input
            type="text"
            value={qrInput}
            onChange={(e) => setQrInput(e.target.value)}
            placeholder="Enter landmark QR code (e.g., DATA-QR-BEACH-02)"
            className="flex-1 px-base py-sm rounded-md bg-warm-cream/60 dark:bg-dark-surface border border-border dark:border-dark-outline text-body-md text-dark-text dark:text-white"
          />
          <button
            type="submit"
            className="px-lg py-sm rounded-btn bg-forest-green text-white font-label text-label-md hover:bg-emerald-green inline-flex items-center justify-center gap-xs"
          >
            <span className="material-symbols-outlined text-[18px]">qr_code_scanner</span>
            <span>Verify Check-In</span>
          </button>
        </form>
      </section>

      {/* Badges */}
      <section className="bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-lg lg:p-xl flex flex-col gap-base">
        <h2 className="font-display text-headline-md text-dark-text dark:text-white">
          Earned Badges
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-base">
          {badges.map((b) => (
            <div
              key={b.title}
              className={`p-base rounded-lg border flex flex-col items-center text-center gap-xs ${
                b.unlocked
                  ? 'bg-soft-mint/60 border-emerald-green text-forest-green'
                  : 'bg-warm-cream/40 dark:bg-dark-surface border-border dark:border-dark-outline opacity-65'
              }`}
            >
              <span
                className={`w-12 h-12 rounded-full inline-flex items-center justify-center ${
                  b.unlocked ? 'bg-forest-green text-muted-gold' : 'bg-border text-neutral-40'
                }`}
              >
                <span className="material-symbols-outlined text-[24px]">{b.icon}</span>
              </span>
              <span className="font-title text-title-md text-dark-text dark:text-white">{b.title}</span>
              <span className="font-body text-body-sm text-neutral-40">{b.desc}</span>
              <span className="font-label text-label-sm text-emerald-green">
                {b.unlocked ? 'Unlocked' : 'Locked'}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Landmark Check-In Checklist & Fun Facts */}
      <section className="bg-white dark:bg-dark-surface-container rounded-xl border border-border dark:border-dark-outline p-lg lg:p-xl flex flex-col gap-base">
        <h2 className="font-display text-headline-md text-dark-text dark:text-white">
          Landmark Check-Ins &amp; Local Facts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-base">
          {destinations.map((dest) => {
            const done = checkins.includes(dest.id);
            return (
              <div
                key={dest.id}
                className={`p-base rounded-lg border flex flex-col justify-between gap-sm ${
                  done
                    ? 'bg-soft-mint/40 border-emerald-green'
                    : 'bg-warm-cream/40 dark:bg-dark-surface border-border dark:border-dark-outline'
                }`}
              >
                <div className="flex items-start justify-between gap-sm">
                  <div>
                    <Link
                      to={`/destinations/${dest.slug}`}
                      className="font-title text-title-md text-dark-text dark:text-white hover:text-emerald-green"
                    >
                      {dest.name}
                    </Link>
                    <p className="font-body text-body-sm text-neutral-40">
                      {dest.area} · +{dest.challenge_points || 50} pts · Code: {dest.qr_code_token}
                    </p>
                  </div>
                  <span
                    className={`px-sm py-xs rounded-full font-label text-label-sm shrink-0 ${
                      done ? 'bg-forest-green text-white' : 'bg-white border border-border text-neutral-40'
                    }`}
                  >
                    {done ? 'Checked In' : 'Pending'}
                  </span>
                </div>
                {dest.fun_fact && (
                  <p className="font-body text-body-sm text-dark-text dark:text-soft-mint bg-white/80 dark:bg-dark-surface-container p-sm rounded border border-border dark:border-dark-outline">
                    <strong>Local Fact:</strong> {dest.fun_fact}
                  </p>
                )}
                {!done && (
                  <button
                    type="button"
                    onClick={() => completeCheckin(dest.id)}
                    className="self-start px-md py-xs rounded-btn bg-forest-green text-white font-label text-label-sm hover:bg-emerald-green inline-flex items-center gap-xs"
                  >
                    <span className="material-symbols-outlined text-[16px]">qr_code_2</span>
                    <span>Simulate QR Check-In</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </AccountLayout>
  );
}
