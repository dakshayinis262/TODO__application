import React from 'react';
import { useTasks } from '../context/TaskContext';

export function Toast() {
  const { toastMessage } = useTasks();

  if (!toastMessage) return null;

  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3.5 rounded-xl bg-success text-on-success shadow-lg transition-all duration-200"
      role="status"
      aria-live="polite"
    >
      <span className="material-symbols-outlined text-[20px]">check_circle</span>
      <span className="font-label text-[14px] font-semibold">{toastMessage}</span>
    </div>
  );
}
