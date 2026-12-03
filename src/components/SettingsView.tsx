import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { getInitials } from '../data/initialData';
import { NotificationPreferences, ThemePreference, UserProfile } from '../types/task';

export function SettingsView() {
  const { profile, theme, notifications, setTheme, savePreferences } = useTasks();

  const [draftProfile, setDraftProfile] = useState<UserProfile>(profile);
  const [draftTheme, setDraftTheme] = useState<ThemePreference>(theme);
  const [draftNotifications, setDraftNotifications] =
    useState<NotificationPreferences>(notifications);
  const [savedBanner, setSavedBanner] = useState(false);

  const handleThemeSelect = (nextTheme: ThemePreference) => {
    setDraftTheme(nextTheme);
    setTheme(nextTheme);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    savePreferences(
      {
        ...draftProfile,
        fullName: draftProfile.fullName.trim() || 'Maya Patel',
        major: draftProfile.major.trim() || 'Computer Science',
        dailyGoal: Math.min(15, Math.max(1, Number(draftProfile.dailyGoal) || 4)),
      },
      draftTheme,
      draftNotifications
    );
    setSavedBanner(true);
  };

  const initials = getInitials(draftProfile.fullName);

  const themeOptions: {
    id: ThemePreference;
    title: string;
    subtitle: string;
    swatchLeft: string;
    swatchRight: string;
  }[] = [
    {
      id: 'lavender',
      title: 'Lavender Light',
      subtitle: 'Default crisp workspace',
      swatchLeft: 'bg-[#5300B7]',
      swatchRight: 'bg-[#EBDDFF] border border-outline-variant',
    },
    {
      id: 'minimal',
      title: 'Pure White',
      subtitle: 'High-contrast minimal',
      swatchLeft: 'bg-[#6D28D9]',
      swatchRight: 'bg-white border border-outline-variant',
    },
    {
      id: 'dark',
      title: 'Midnight Violet',
      subtitle: 'Low-light study mode',
      swatchLeft: 'bg-[#15121B] border border-outline-variant',
      swatchRight: 'bg-[#D3BBFF]',
    },
  ];

  return (
    <div className="flex-1 min-w-0 p-4 md:p-8 max-w-4xl mx-auto w-full flex flex-col gap-6">
      <header>
        <h1 className="font-headline text-[28px] leading-9 tracking-[-0.25px] font-bold text-on-surface">
          Settings
        </h1>
        <p className="text-[14px] leading-5 text-on-surface-variant mt-0.5">
          Manage your student profile, theme appearance, and deadline notifications.
        </p>
      </header>

      {/* Success Toast Banner */}
      {savedBanner && (
        <div
          className="flex items-center gap-2 p-4 rounded-xl bg-success-container text-on-success-container border border-success/30"
          role="status"
        >
          <span className="material-symbols-outlined text-[20px]">check_circle</span>
          <span className="font-label text-[14px] leading-5 font-semibold">
            Preferences saved successfully!
          </span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {/* Profile Information */}
        <section className="bg-surface-container-lowest rounded-2xl border border-outline-variant/60 p-6 card-elevated flex flex-col gap-4">
          <h2 className="font-headline text-[18px] leading-6 font-semibold text-on-surface">
            Profile Information
          </h2>
          <div className="flex items-center gap-4 pb-2">
            <div className="w-14 h-14 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-[22px] font-semibold shrink-0">
              {initials}
            </div>
            <div>
              <p className="font-title text-[16px] leading-6 font-semibold text-on-surface">
                {draftProfile.fullName || 'Maya Patel'}
              </p>
              <p className="text-[12px] leading-4 font-medium text-on-surface-variant">
                {draftProfile.graduationLabel}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] leading-4 font-semibold text-on-surface">
                Full Name
              </span>
              <input
                type="text"
                value={draftProfile.fullName}
                onChange={(e) =>
                  setDraftProfile((prev) => ({ ...prev, fullName: e.target.value }))
                }
                className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-[14px] leading-5 text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] leading-4 font-semibold text-on-surface">
                University Email
              </span>
              <input
                type="email"
                value={draftProfile.email}
                onChange={(e) =>
                  setDraftProfile((prev) => ({ ...prev, email: e.target.value }))
                }
                className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-[14px] leading-5 text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] leading-4 font-semibold text-on-surface">
                Major
              </span>
              <input
                type="text"
                value={draftProfile.major}
                onChange={(e) =>
                  setDraftProfile((prev) => ({ ...prev, major: e.target.value }))
                }
                className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-[14px] leading-5 text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] leading-4 font-semibold text-on-surface">
                Daily Task Goal
              </span>
              <input
                type="number"
                min={1}
                max={15}
                value={draftProfile.dailyGoal}
                onChange={(e) =>
                  setDraftProfile((prev) => ({
                    ...prev,
                    dailyGoal: Number(e.target.value),
                  }))
                }
                className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-[14px] leading-5 text-on-surface tabular-nums focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              />
            </label>
          </div>
        </section>

        {/* Theme Preferences */}
        <section className="bg-surface-container-lowest rounded-2xl border border-outline-variant/60 p-6 card-elevated flex flex-col gap-4">
          <h2 className="font-headline text-[18px] leading-6 font-semibold text-on-surface">
            Theme Preferences
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {themeOptions.map((opt) => {
              const selected = draftTheme === opt.id;
              return (
                <label key={opt.id} className="cursor-pointer">
                  <input
                    type="radio"
                    name="theme"
                    value={opt.id}
                    checked={selected}
                    onChange={() => handleThemeSelect(opt.id)}
                    className="sr-only"
                  />
                  <div
                    className={`p-4 rounded-xl border-2 transition-colors duration-150 flex flex-col gap-1.5 ${
                      selected
                        ? 'border-primary bg-surface-container-low'
                        : 'border-outline-variant hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span className={`w-4 h-4 rounded-full ${opt.swatchLeft}`} />
                      <span className={`w-4 h-4 rounded-full ${opt.swatchRight}`} />
                    </div>
                    <span className="font-label text-[14px] leading-5 font-semibold text-on-surface">
                      {opt.title}
                    </span>
                    <span className="text-[12px] leading-4 font-medium text-on-surface-variant">
                      {opt.subtitle}
                    </span>
                  </div>
                </label>
              );
            })}
          </div>
        </section>

        {/* Notification Preferences */}
        <section className="bg-surface-container-lowest rounded-2xl border border-outline-variant/60 p-6 card-elevated flex flex-col gap-4">
          <h2 className="font-headline text-[18px] leading-6 font-semibold text-on-surface">
            Notification Preferences
          </h2>
          <div className="flex flex-col gap-4">
            <label className="flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <p className="font-title text-[16px] leading-6 font-semibold text-on-surface">
                  Assignment Deadline Reminders
                </p>
                <p className="text-[12px] leading-4 font-medium text-on-surface-variant">
                  Receive a reminder 24 hours before a task is due.
                </p>
              </div>
              <input
                type="checkbox"
                checked={draftNotifications.deadlineReminders}
                onChange={(e) =>
                  setDraftNotifications((prev) => ({
                    ...prev,
                    deadlineReminders: e.target.checked,
                  }))
                }
                className="w-5 h-5 rounded border-outline text-primary focus:ring-primary cursor-pointer accent-[var(--color-primary)]"
              />
            </label>

            <label className="flex items-center justify-between gap-4 cursor-pointer pt-4 border-t border-outline-variant/40">
              <div>
                <p className="font-title text-[16px] leading-6 font-semibold text-on-surface">
                  Daily Morning Digest
                </p>
                <p className="text-[12px] leading-4 font-medium text-on-surface-variant">
                  Summary of today&apos;s classes and priority tasks at 8:00 AM.
                </p>
              </div>
              <input
                type="checkbox"
                checked={draftNotifications.dailyDigest}
                onChange={(e) =>
                  setDraftNotifications((prev) => ({
                    ...prev,
                    dailyDigest: e.target.checked,
                  }))
                }
                className="w-5 h-5 rounded border-outline text-primary focus:ring-primary cursor-pointer accent-[var(--color-primary)]"
              />
            </label>

            <label className="flex items-center justify-between gap-4 cursor-pointer pt-4 border-t border-outline-variant/40">
              <div>
                <p className="font-title text-[16px] leading-6 font-semibold text-on-surface">
                  Overdue Task Alerts
                </p>
                <p className="text-[12px] leading-4 font-medium text-on-surface-variant">
                  Highlight missed deadlines on your dashboard and send an alert.
                </p>
              </div>
              <input
                type="checkbox"
                checked={draftNotifications.overdueAlerts}
                onChange={(e) =>
                  setDraftNotifications((prev) => ({
                    ...prev,
                    overdueAlerts: e.target.checked,
                  }))
                }
                className="w-5 h-5 rounded border-outline text-primary focus:ring-primary cursor-pointer accent-[var(--color-primary)]"
              />
            </label>
          </div>
        </section>

        <footer className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-on-primary shadow-sm hover:bg-primary-container hover:text-on-primary-container font-label text-[14px] leading-5 font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              save
            </span>
            <span>Save Preferences</span>
          </button>
        </footer>
      </form>
    </div>
  );
}
