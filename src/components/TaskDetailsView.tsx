import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { formatShortDate } from '../data/initialData';
import { PriorityBadge, StatusBadge } from './Badges';
import { DeleteModal } from './DeleteModal';

export function TaskDetailsView({ taskId }: { taskId: number }) {
  const { tasks, navigate, toggleTaskCompletion, deleteTask, showToast } = useTasks();
  const [deleteOpen, setDeleteOpen] = useState(false);

  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    return (
      <div className="flex-1 min-w-0 p-4 md:p-8 max-w-4xl mx-auto w-full flex flex-col gap-6">
        <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/60 p-8 text-center flex flex-col items-center gap-4">
          <span className="material-symbols-outlined text-[32px] text-on-surface-variant">
            task_alt
          </span>
          <h1 className="font-headline text-[22px] font-semibold text-on-surface">
            Task not found
          </h1>
          <p className="text-[14px] text-on-surface-variant">
            This task may have been deleted or moved.
          </p>
          <button
            type="button"
            onClick={() => navigate({ page: 'tasks' })}
            className="px-6 py-2.5 rounded-lg bg-primary text-on-primary font-label text-[14px] font-semibold hover:bg-primary-container hover:text-on-primary-container transition-colors cursor-pointer"
          >
            Back to Tasks
          </button>
        </div>
      </div>
    );
  }

  const isCompleted = task.status === 'completed';

  const handleToggleComplete = () => {
    toggleTaskCompletion(task.id);
    showToast(isCompleted ? 'Task reopened as pending.' : 'Task marked as completed!');
  };

  const handleConfirmDelete = () => {
    deleteTask(task.id);
    setDeleteOpen(false);
    showToast('Task deleted successfully.');
    navigate({ page: 'tasks' });
  };

  return (
    <div className="flex-1 min-w-0 p-4 md:p-8 pb-24 max-w-4xl mx-auto w-full flex flex-col gap-6">
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate({ page: 'tasks' })}
            aria-label="Back to Task Management"
            className="w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant/60 flex items-center justify-center text-on-surface hover:bg-surface-container-low transition-colors duration-150 shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          </button>
          <div>
            <span className="font-label text-[12px] leading-4 font-semibold text-primary">
              {task.category}
              {task.course && task.course !== task.category ? ` • ${task.course}` : ''}
            </span>
            <h1 className="font-headline text-[28px] leading-9 tracking-[-0.25px] font-bold text-on-surface">
              Task Details
            </h1>
          </div>
        </div>
      </header>

      {/* Detail Card */}
      <article className="bg-surface-container-lowest rounded-2xl border border-outline-variant/60 p-6 md:p-8 card-elevated flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <PriorityBadge priority={task.priority} verbose />
            <StatusBadge status={task.status} showDot />
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-lavender-tint text-on-lavender-tint font-label text-[12px] leading-4 font-semibold whitespace-nowrap shrink-0">
              {task.category}
            </span>
          </div>

          <h2 className="font-headline text-[22px] leading-7 tracking-[-0.15px] font-semibold text-on-surface">
            {task.title}
          </h2>
          <p className="text-[16px] leading-6 text-on-surface-variant max-w-prose">
            {task.desc}
          </p>
        </div>

        {/* Metadata Grid */}
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-surface-container-low/70 border border-outline-variant/40">
          <div>
            <dt className="font-label text-[12px] leading-4 font-semibold text-on-surface-variant">
              Due Date
            </dt>
            <dd className="font-mono text-[14px] leading-5 text-on-surface mt-1 tabular-nums">
              {formatShortDate(task.due)}
              {task.dueTime ? ` • ${task.dueTime}` : ''}
            </dd>
          </div>
          <div>
            <dt className="font-label text-[12px] leading-4 font-semibold text-on-surface-variant">
              Category
            </dt>
            <dd className="text-[14px] leading-5 text-on-surface mt-1">{task.category}</dd>
          </div>
          <div>
            <dt className="font-label text-[12px] leading-4 font-semibold text-on-surface-variant">
              Created
            </dt>
            <dd className="font-mono text-[14px] leading-5 text-on-surface mt-1 tabular-nums">
              {formatShortDate(task.created)}
            </dd>
          </div>
        </dl>

        {/* Action Buttons */}
        <footer className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-outline-variant/60">
          <button
            type="button"
            onClick={() => setDeleteOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-error text-on-error hover:opacity-90 font-label text-[14px] leading-5 font-semibold transition-opacity duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              delete
            </span>
            <span>Delete</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => navigate({ page: 'edit-task', taskId: task.id })}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low font-label text-[14px] leading-5 font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                edit
              </span>
              <span>Edit</span>
            </button>
            <button
              type="button"
              onClick={handleToggleComplete}
              className={`inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg font-label text-[14px] leading-5 font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                isCompleted
                  ? 'bg-success-container text-on-success-container border border-success/30 hover:opacity-90'
                  : 'bg-primary text-on-primary shadow-sm hover:bg-primary-container hover:text-on-primary-container'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                {isCompleted ? 'check_circle' : 'task_alt'}
              </span>
              <span>{isCompleted ? 'Completed (Reopen)' : 'Mark as Completed'}</span>
            </button>
          </div>
        </footer>
      </article>

      <DeleteModal
        open={deleteOpen}
        taskTitle={task.title}
        onCancel={() => setDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
