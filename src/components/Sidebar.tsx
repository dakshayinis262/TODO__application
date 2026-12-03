import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { getInitials } from '../data/initialData';
import { AppRoute } from '../types/task';

export function Sidebar() {
  const { route, navigate, tasks, profile } = useTasks();
  const [mobileOpen, setMobileOpen] = useState(false);

  const openTasksCount = tasks.filter((t) => t.status !== 'completed').length;
  const initials = getInitials(profile.fullName);

  const isTasksSection =
    route.page === 'tasks' || route.page === 'task-details' || route.page === 'edit-task';

  const handleNav = (nextRoute: AppRoute) => {
    navigate(nextRoute);
    setMobileOpen(false);
  };

  const navItemClass = (active: boolean) =>
    `w-full flex items-center justify-between px-4 py-2.5 rounded-xl font-label text-[14px] leading-5 font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
      active
        ? 'bg-lavender-tint text-on-lavender-tint'
        : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
    }`;

  return (
    <>
      {/* Mobile Header */}
      <header className="lg:hidden flex items-center justify-between px-4 py-2 bg-surface-container-lowest border-b border-outline-variant/60 sticky top-0 z-30">
        <button
          type="button"
          onClick={() => handleNav({ page: 'dashboard' })}
          className="flex items-center gap-2 text-left cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-primary text-on-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[20px]">school</span>
          </div>
          <span className="font-headline text-[18px] leading-6 font-semibold text-on-surface whitespace-nowrap">
            Smart Task Manager
          </span>
        </button>
        <button
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(true)}
          className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high cursor-pointer"
        >
          <span className="material-symbols-outlined text-[22px]">menu</span>
        </button>
      </header>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-inverse-surface/40 z-40 lg:hidden"
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        aria-label="Workspace sidebar"
        className={`fixed lg:sticky lg:top-0 inset-y-0 left-0 z-50 w-[260px] shrink-0 h-screen bg-surface-container-lowest border-r border-outline-variant/60 flex flex-col justify-between p-6 transition-transform duration-200 ease-out ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => handleNav({ page: 'dashboard' })}
              className="flex items-center gap-2.5 text-left cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-primary text-on-primary flex items-center justify-center shadow-sm shrink-0">
                <span className="material-symbols-outlined text-[22px]">school</span>
              </div>
              <div>
                <span className="block font-headline text-[16px] leading-tight font-semibold text-on-surface">
                  Smart Task
                </span>
                <span className="block text-[12px] leading-4 font-medium text-on-surface-variant">
                  Student Workspace
                </span>
              </div>
            </button>

            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
              className="lg:hidden w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>

          <nav aria-label="Main navigation" className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleNav({ page: 'dashboard' })}
              aria-current={route.page === 'dashboard' ? 'page' : undefined}
              className={navItemClass(route.page === 'dashboard')}
            >
              <span className="flex items-center gap-2.5">
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    route.page === 'dashboard' ? 'material-symbols-filled' : ''
                  }`}
                >
                  dashboard
                </span>
                <span>Dashboard</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleNav({ page: 'tasks' })}
              aria-current={isTasksSection ? 'page' : undefined}
              className={navItemClass(isTasksSection)}
            >
              <span className="flex items-center gap-2.5">
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    isTasksSection ? 'material-symbols-filled' : ''
                  }`}
                >
                  check_box
                </span>
                <span>Tasks</span>
              </span>
              <span className="inline-flex items-center justify-center min-w-[24px] h-6 px-1.5 rounded-full bg-surface-container-lowest text-primary border border-outline-variant/40 font-mono text-[12px] leading-4 font-semibold tabular-nums">
                {openTasksCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleNav({ page: 'add-task' })}
              aria-current={route.page === 'add-task' ? 'page' : undefined}
              className={navItemClass(route.page === 'add-task')}
            >
              <span className="flex items-center gap-2.5">
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    route.page === 'add-task' ? 'material-symbols-filled' : ''
                  }`}
                >
                  add_circle
                </span>
                <span>Add Task</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleNav({ page: 'settings' })}
              aria-current={route.page === 'settings' ? 'page' : undefined}
              className={navItemClass(route.page === 'settings')}
            >
              <span className="flex items-center gap-2.5">
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    route.page === 'settings' ? 'material-symbols-filled' : ''
                  }`}
                >
                  settings
                </span>
                <span>Settings</span>
              </span>
            </button>
          </nav>
        </div>

        <button
          type="button"
          onClick={() => handleNav({ page: 'settings' })}
          className="pt-6 border-t border-outline-variant/60 flex items-center gap-2.5 text-left hover:opacity-90 transition-opacity cursor-pointer"
        >
          <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-label text-[14px] font-semibold shrink-0">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="font-label text-[14px] leading-5 font-semibold text-on-surface truncate">
              {profile.fullName}
            </p>
            <p className="text-[12px] leading-4 font-medium text-on-surface-variant truncate">
              {profile.major} • {profile.academicYear}
            </p>
          </div>
        </button>
      </aside>
    </>
  );
}
