import React, { useEffect } from 'react';

interface DeleteModalProps {
  open: boolean;
  taskTitle?: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export function DeleteModal({ open, taskTitle, onCancel, onConfirm }: DeleteModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      onClick={onCancel}
    >
      <div
        className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-6 max-w-md w-full shadow-xl flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-error-container text-on-error-container flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[20px]">delete_forever</span>
          </div>
          <div>
            <h2
              id="delete-modal-title"
              className="font-headline text-[18px] leading-6 font-semibold text-on-surface"
            >
              {taskTitle ? `Delete ${taskTitle}?` : 'Delete this task?'}
            </h2>
            <p className="text-[14px] leading-5 text-on-surface-variant mt-1">
              This action cannot be undone. The task will be permanently removed from your list.
            </p>
          </div>
        </div>
        <div className="flex items-center justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-[14px] font-semibold hover:bg-surface-container-low transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-5 py-2 rounded-lg bg-error text-on-error font-label text-[14px] font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            Delete Task
          </button>
        </div>
      </div>
    </div>
  );
}
