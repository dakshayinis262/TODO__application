import React, { useEffect, useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { formatShortDate } from '../data/initialData';
import { Task, TaskPriority, TaskStatus } from '../types/task';
import { PriorityBadge, StatusBadge } from './Badges';
import { DeleteModal } from './DeleteModal';

const PRIORITY_RANK: Record<TaskPriority, number> = {
  High: 3,
  Medium: 2,
  Low: 1,
};

type FilterValue = 'all' | TaskStatus;
type SortValue = 'dueDate' | 'priority';

export function TaskManagementView({ initialFilter }: { initialFilter?: FilterValue }) {
  const { tasks, navigate, deleteTask, showToast } = useTasks();

  const [activeFilter, setActiveFilter] = useState<FilterValue>(initialFilter || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortValue>('dueDate');
  const [pendingDeleteTask, setPendingDeleteTask] = useState<Task | null>(null);

  useEffect(() => {
    if (initialFilter) {
      setActiveFilter(initialFilter);
    }
  }, [initialFilter]);

  const filteredTasks = tasks
    .filter((t) => activeFilter === 'all' || t.status === activeFilter)
    .filter((t) => {
      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.desc.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (sortBy === 'priority') {
        const diff = PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority];
        return diff !== 0 ? diff : a.due.localeCompare(b.due);
      }
      // Keep active/December tasks in chronological order at the top, older archived November completions below
      const aRecent = a.due >= '2026-12-01' || a.status !== 'completed';
      const bRecent = b.due >= '2026-12-01' || b.status !== 'completed';
      if (aRecent && !bRecent) return -1;
      if (!aRecent && bRecent) return 1;
      if (!aRecent && !bRecent) return b.due.localeCompare(a.due);
      return a.due.localeCompare(b.due);
    });

  const filterTabs: { id: FilterValue; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'pending', label: 'Pending' },
    { id: 'completed', label: 'Completed' },
    { id: 'overdue', label: 'Overdue' },
  ];

  const handleConfirmDelete = () => {
    if (!pendingDeleteTask) return;
    deleteTask(pendingDeleteTask.id);
    setPendingDeleteTask(null);
    showToast('Task deleted successfully.');
  };

  return (
    <div className="flex-1 min-w-0 p-4 md:p-8 pb-24 max-w-7xl mx-auto w-full flex flex-col gap-6">
      {/* Page Header */}
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-headline text-[28px] leading-9 tracking-[-0.25px] font-bold text-on-surface">
            Task Management
          </h1>
          <p className="text-[14px] leading-5 text-on-surface-variant mt-0.5">
            Search, filter, and organize all academic assignments and personal goals.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate({ page: 'add-task' })}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-on-primary shadow-sm hover:bg-primary-container hover:text-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150 self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            add
          </span>
          <span className="font-label text-[14px] leading-5 font-semibold">Add Task</span>
        </button>
      </header>

      {/* Search, Filter & Sort Toolbar */}
      <section
        aria-label="Search and filter tasks"
        className="bg-surface-container-lowest rounded-2xl border border-outline-variant/60 p-4 card-elevated flex flex-col lg:flex-row lg:items-center justify-between gap-4"
      >
        {/* Search */}
        <div className="relative flex items-center flex-1 max-w-md">
          <span
            className="material-symbols-outlined text-[18px] text-outline absolute left-3 pointer-events-none"
            aria-hidden="true"
          >
            search
          </span>
          <input
            id="task-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tasks by title..."
            aria-label="Search tasks by title"
            className="w-full rounded-xl border border-outline-variant bg-surface-container-low/50 pl-10 pr-4 py-2 text-[14px] leading-5 text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Status Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter tasks by status"
            className="inline-flex flex-wrap items-center gap-1 bg-surface-container-low p-1 rounded-xl"
          >
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-4 py-1.5 rounded-lg font-label text-[12px] leading-4 font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Sort Select */}
          <label className="flex items-center gap-2">
            <span className="font-label text-[12px] leading-4 font-semibold text-on-surface-variant whitespace-nowrap">
              Sort by
            </span>
            <select
              id="task-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortValue)}
              className="rounded-xl border border-outline-variant bg-surface-container-lowest px-3 py-1.5 text-[14px] leading-5 text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none cursor-pointer"
            >
              <option value="dueDate">Due Date</option>
              <option value="priority">Priority (High to Low)</option>
            </select>
          </label>
        </div>
      </section>

      {/* Task Cards Grid or Empty State */}
      {filteredTasks.length === 0 ? (
        <section
          aria-label="No tasks found"
          className="bg-surface-container-lowest rounded-2xl border border-dashed border-outline-variant p-12 text-center flex flex-col items-center justify-center gap-4"
        >
          <div className="w-14 h-14 rounded-full bg-lavender-tint text-on-lavender-tint flex items-center justify-center">
            <span className="material-symbols-outlined text-[28px]">inbox</span>
          </div>
          <div className="max-w-md flex flex-col gap-1">
            <h2 className="font-headline text-[18px] leading-6 font-semibold text-on-surface">
              No matching tasks found
            </h2>
            <p className="text-[14px] leading-5 text-on-surface-variant">
              Try clearing your search or status filter, or create a new task to stay ahead of your
              coursework.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {(searchQuery || activeFilter !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveFilter('all');
                }}
                className="px-5 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-[14px] font-semibold hover:bg-surface-container-low transition-colors cursor-pointer"
              >
                Clear Filters
              </button>
            )}
            <button
              type="button"
              onClick={() => navigate({ page: 'add-task' })}
              className="inline-flex items-center gap-2 px-6 py-2 rounded-lg bg-primary text-on-primary font-label text-[14px] font-semibold hover:bg-primary-container hover:text-on-primary-container transition-colors duration-150 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                add
              </span>
              Add Task
            </button>
          </div>
        </section>
      ) : (
        <section
          aria-label="Task list"
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 items-stretch"
        >
          {filteredTasks.map((task) => (
            <article
              key={task.id}
              className="h-full bg-surface-container-lowest rounded-2xl border border-outline-variant/60 p-6 card-elevated flex flex-col justify-between gap-4 hover:border-primary/40 transition-colors"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-[12px] leading-4 font-semibold text-primary">
                    {task.category}
                  </span>
                  <span className="font-mono text-[12px] leading-4 font-medium text-on-surface-variant tabular-nums">
                    {formatShortDate(task.due)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'task-details', taskId: task.id })}
                  className="text-left cursor-pointer group"
                >
                  <h2 className="font-title text-[16px] leading-6 font-semibold text-on-surface group-hover:text-primary transition-colors">
                    {task.title}
                  </h2>
                </button>
                <p className="text-[14px] leading-5 text-on-surface-variant line-clamp-2">
                  {task.desc}
                </p>
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <PriorityBadge priority={task.priority} verbose={task.priority === 'High'} />
                  <StatusBadge status={task.status} />
                </div>
              </div>

              <footer className="flex items-center justify-between gap-2 pt-4 border-t border-outline-variant/50">
                <button
                  type="button"
                  onClick={() => navigate({ page: 'task-details', taskId: task.id })}
                  className="font-label text-[12px] leading-4 font-semibold text-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View Details
                </button>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'edit-task', taskId: task.id })}
                    aria-label={`Edit ${task.title}`}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingDeleteTask(task)}
                    aria-label={`Delete ${task.title}`}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-error hover:bg-error-container/60 transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                </div>
              </footer>
            </article>
          ))}
        </section>
      )}

      <DeleteModal
        open={pendingDeleteTask !== null}
        taskTitle={pendingDeleteTask?.title}
        onCancel={() => setPendingDeleteTask(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
