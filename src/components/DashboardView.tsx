import React from 'react';
import { useTasks } from '../context/TaskContext';
import {
  INITIAL_WEEKLY_HISTORY,
  TODAY_ISO,
  formatRelativeCountdown,
  formatShortDate,
  getDaysDifference,
} from '../data/initialData';
import { PriorityBadge } from './Badges';

export function DashboardView() {
  const { tasks, navigate, toggleTaskCompletion, profile } = useTasks();

  const totalTasks = tasks.length;
  const completedCount = tasks.filter((t) => t.status === 'completed').length;
  const pendingCount = tasks.filter((t) => t.status === 'pending').length;
  const overdueCount = tasks.filter((t) => t.status === 'overdue').length;
  const progressPct = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  const activeCourses = new Set(
    tasks.filter((t) => t.status !== 'completed' && t.course).map((t) => t.course)
  ).size;

  // Today's tasks include all tasks due today plus task #3 (Review Macroeconomics Lecture Notes completed today)
  const todaysTasks = tasks.filter(
    (t) => t.due === TODAY_ISO || (t.id === 3 && t.status === 'completed')
  );
  const dueTodayCount = tasks.filter((t) => t.due === TODAY_ISO && t.status !== 'completed').length;

  const upcomingDeadlines = tasks
    .filter((t) => t.status === 'pending' && t.due > TODAY_ISO)
    .sort((a, b) => a.due.localeCompare(b.due))
    .slice(0, 3);

  // Dynamically reflect today's (Thu) completions in weekly productivity chart
  const todayCompletedDelta =
    todaysTasks.filter((t) => t.status === 'completed').length - 1;
  const weeklyData = INITIAL_WEEKLY_HISTORY.map((entry) =>
    entry.day === 'Thu'
      ? { ...entry, completed: Math.max(0, entry.completed + todayCompletedDelta) }
      : entry
  );
  const maxWeekly = Math.max(5, ...weeklyData.map((d) => d.completed));
  const weeklyTotal = weeklyData.reduce((acc, d) => acc + d.completed, 0);

  return (
    <div className="flex-1 min-w-0 p-4 md:p-8 max-w-7xl mx-auto w-full flex flex-col gap-6">
      {/* Top Welcome Bar */}
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-headline text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] tracking-[-0.5px] font-bold text-on-surface text-balance">
            Welcome Back{profile.fullName ? `, ${profile.fullName.split(' ')[0]}` : ''}!
          </h1>
          <p className="text-[14px] leading-5 text-on-surface-variant mt-0.5">
            Thursday, Dec 3 • Fall Semester Week 14 — You have{' '}
            <span className="font-semibold text-on-surface tabular-nums">
              {todaysTasks.length}
            </span>{' '}
            tasks on today&apos;s schedule ({dueTodayCount} remaining).
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate({ page: 'add-task' })}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-on-primary shadow-sm hover:bg-primary-container hover:text-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150 self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            add
          </span>
          <span className="font-label text-[14px] leading-5 font-semibold">Quick Add Task</span>
        </button>
      </header>

      {/* Summary Cards */}
      <section
        aria-label="Task summary metrics"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch"
      >
        <button
          type="button"
          onClick={() => navigate({ page: 'tasks', initialFilter: 'all' })}
          className="text-left h-full bg-surface-container-lowest rounded-2xl border border-outline-variant/60 hover:border-primary/50 p-6 card-elevated flex flex-col justify-between gap-4 transition-colors cursor-pointer"
        >
          <header className="w-full flex items-center justify-between gap-2">
            <h2 className="font-label text-[14px] leading-5 font-semibold text-on-surface-variant">
              Total Tasks
            </h2>
            <div className="w-10 h-10 rounded-xl bg-lavender-tint text-on-lavender-tint flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[20px]">assignment</span>
            </div>
          </header>
          <div className="w-full flex items-center justify-between gap-2">
            <p className="font-headline text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-bold text-on-surface tabular-nums">
              {totalTasks}
            </p>
            <span className="text-[12px] leading-4 font-medium text-on-surface-variant">
              {activeCourses || 4} courses active
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigate({ page: 'tasks', initialFilter: 'completed' })}
          className="text-left h-full bg-surface-container-lowest rounded-2xl border border-outline-variant/60 hover:border-primary/50 p-6 card-elevated flex flex-col justify-between gap-4 transition-colors cursor-pointer"
        >
          <header className="w-full flex items-center justify-between gap-2">
            <h2 className="font-label text-[14px] leading-5 font-semibold text-on-surface-variant">
              Completed
            </h2>
            <div className="w-10 h-10 rounded-xl bg-success-container text-on-success-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[20px]">task_alt</span>
            </div>
          </header>
          <div className="w-full flex items-center justify-between gap-2">
            <p className="font-headline text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-bold text-on-surface tabular-nums">
              {completedCount}
            </p>
            <span className="text-[12px] leading-4 text-success font-label font-semibold">
              +3 this week
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigate({ page: 'tasks', initialFilter: 'pending' })}
          className="text-left h-full bg-surface-container-lowest rounded-2xl border border-outline-variant/60 hover:border-primary/50 p-6 card-elevated flex flex-col justify-between gap-4 transition-colors cursor-pointer"
        >
          <header className="w-full flex items-center justify-between gap-2">
            <h2 className="font-label text-[14px] leading-5 font-semibold text-on-surface-variant">
              Pending Tasks
            </h2>
            <div className="w-10 h-10 rounded-xl bg-warning-container text-on-warning-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[20px]">schedule</span>
            </div>
          </header>
          <div className="w-full flex items-center justify-between gap-2">
            <p className="font-headline text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-bold text-on-surface tabular-nums">
              {pendingCount}
            </p>
            <span className="text-[12px] leading-4 font-medium text-on-surface-variant tabular-nums">
              {dueTodayCount} due today
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigate({ page: 'tasks', initialFilter: 'overdue' })}
          className="text-left h-full bg-surface-container-lowest rounded-2xl border border-outline-variant/60 hover:border-primary/50 p-6 card-elevated flex flex-col justify-between gap-4 transition-colors cursor-pointer"
        >
          <header className="w-full flex items-center justify-between gap-2">
            <h2 className="font-label text-[14px] leading-5 font-semibold text-on-surface-variant">
              Overdue Tasks
            </h2>
            <div className="w-10 h-10 rounded-xl bg-error-container text-on-error-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[20px]">warning</span>
            </div>
          </header>
          <div className="w-full flex items-center justify-between gap-2">
            <p className="font-headline text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-bold text-error tabular-nums">
              {overdueCount}
            </p>
            <span className="text-[12px] leading-4 text-error font-label font-semibold">
              {overdueCount > 0 ? 'Needs attention' : 'All caught up'}
            </span>
          </div>
        </button>
      </section>

      {/* Task Completion Progress Bar */}
      <section
        aria-label="Semester task completion progress"
        className="bg-surface-container-lowest rounded-2xl border border-outline-variant/60 p-6 card-elevated flex flex-col gap-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
          <div>
            <h2 className="font-headline text-[18px] leading-6 font-semibold text-on-surface">
              Task Completion Progress
            </h2>
            <p className="text-[12px] leading-4 font-medium text-on-surface-variant mt-0.5 tabular-nums">
              {completedCount} of {totalTasks} semester tasks completed
            </p>
          </div>
          <span className="font-headline text-[22px] leading-7 font-semibold text-primary tabular-nums">
            {progressPct}%
          </span>
        </div>
        <div
          className="w-full h-3 rounded-full bg-surface-container-high overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${progressPct}% of tasks completed`}
        >
          <div
            className="h-full rounded-full bg-primary transition-all duration-200 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </section>

      {/* Main Grid: Today's Tasks & Upcoming Deadlines / Weekly Productivity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Today's Tasks */}
        <section className="lg:col-span-7 bg-surface-container-lowest rounded-2xl border border-outline-variant/60 p-6 card-elevated flex flex-col gap-4">
          <header className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-headline text-[18px] leading-6 font-semibold text-on-surface">
                Today&apos;s Tasks
              </h2>
              <p className="text-[12px] leading-4 font-medium text-on-surface-variant">
                Check off tasks as you finish them
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'tasks' })}
              className="font-label text-[12px] leading-4 font-semibold text-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              View All
            </button>
          </header>

          {todaysTasks.length === 0 ? (
            <div className="p-8 rounded-xl bg-surface-container-low/60 border border-dashed border-outline-variant text-center flex flex-col items-center gap-2">
              <span className="material-symbols-outlined text-[28px] text-primary">task_alt</span>
              <p className="font-title text-[16px] font-semibold text-on-surface">
                No tasks scheduled for today
              </p>
              <button
                type="button"
                onClick={() => navigate({ page: 'add-task' })}
                className="mt-1 font-label text-[13px] font-semibold text-primary hover:underline cursor-pointer"
              >
                Schedule a task
              </button>
            </div>
          ) : (
            <ul className="flex flex-col gap-2">
              {todaysTasks.map((task) => {
                const isDone = task.status === 'completed';
                return (
                  <li
                    key={task.id}
                    className="flex items-center justify-between gap-4 p-4 rounded-xl bg-surface-container-low/60 border border-outline-variant/40 hover:border-primary/40 transition-colors duration-150"
                  >
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      <input
                        type="checkbox"
                        checked={isDone}
                        onChange={() => toggleTaskCompletion(task.id)}
                        aria-label={`Mark ${task.title} as ${isDone ? 'pending' : 'completed'}`}
                        className="w-4 h-4 rounded border-outline text-primary focus:ring-primary shrink-0 cursor-pointer accent-[var(--color-primary)]"
                      />
                      <button
                        type="button"
                        onClick={() => navigate({ page: 'task-details', taskId: task.id })}
                        className="min-w-0 flex-1 text-left cursor-pointer group"
                      >
                        <p
                          className={`font-title text-[16px] leading-6 font-semibold truncate group-hover:text-primary transition-colors ${
                            isDone ? 'text-on-surface-variant line-through' : 'text-on-surface'
                          }`}
                        >
                          {task.title}
                        </p>
                        <p className="text-[12px] leading-4 font-medium text-on-surface-variant text-balance">
                          {task.category} •{' '}
                          {isDone
                            ? `Completed at ${task.completedAt || '9:30 AM'}`
                            : `Due today, ${task.dueTime || '11:59 PM'}`}
                        </p>
                      </button>
                    </div>
                    {isDone ? (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-success-container text-on-success-container font-label text-[12px] leading-4 font-semibold shrink-0">
                        Done
                      </span>
                    ) : (
                      <PriorityBadge priority={task.priority} />
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Right Column: Upcoming Deadlines + Weekly Productivity */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Upcoming Deadlines */}
          <section className="bg-surface-container-lowest rounded-2xl border border-outline-variant/60 p-6 card-elevated flex flex-col gap-4">
            <header className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-[18px] leading-6 font-semibold text-on-surface">
                Upcoming Deadlines
              </h2>
              <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">
                event
              </span>
            </header>

            {upcomingDeadlines.length === 0 ? (
              <p className="text-[14px] text-on-surface-variant py-2">
                No upcoming deadlines right now.
              </p>
            ) : (
              <div className="flex flex-col gap-2">
                {upcomingDeadlines.map((task) => {
                  const daysAway = getDaysDifference(TODAY_ISO, task.due);
                  const countdownColor =
                    daysAway <= 3
                      ? 'text-error'
                      : daysAway <= 6
                        ? 'text-primary'
                        : 'text-on-surface-variant';
                  return (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => navigate({ page: 'task-details', taskId: task.id })}
                      className="w-full text-left flex items-center justify-between gap-4 p-2.5 rounded-xl hover:bg-surface-container-low transition-colors duration-150 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="font-title text-[16px] leading-6 font-semibold text-on-surface truncate">
                          {task.title}
                        </p>
                        <p className="text-[12px] leading-4 font-medium text-on-surface-variant">
                          {task.category} • {formatShortDate(task.due)}
                        </p>
                      </div>
                      <span
                        className={`font-mono text-[12px] leading-4 font-medium shrink-0 tabular-nums ${countdownColor}`}
                      >
                        {formatRelativeCountdown(task.due)}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* Weekly Productivity Overview */}
          <section className="bg-surface-container-lowest rounded-2xl border border-outline-variant/60 p-6 card-elevated flex flex-col gap-4">
            <header className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-headline text-[18px] leading-6 font-semibold text-on-surface">
                  Weekly Productivity
                </h2>
                <p className="text-[12px] leading-4 font-medium text-on-surface-variant">
                  Tasks completed per day
                </p>
              </div>
              <span className="font-label text-[12px] leading-4 font-semibold text-on-lavender-tint bg-lavender-tint px-2.5 py-1 rounded-full whitespace-nowrap shrink-0 tabular-nums">
                {weeklyTotal} total
              </span>
            </header>

            <div className="grid grid-cols-7 gap-2 items-end h-36 pt-4">
              {weeklyData.map((item) => {
                const isToday = item.day === 'Thu';
                const isPast = ['Mon', 'Tue', 'Wed'].includes(item.day);
                const heightPct = Math.max(15, Math.round((item.completed / maxWeekly) * 95));
                const barClass = isToday
                  ? 'bg-primary'
                  : isPast
                    ? 'bg-lavender-tint'
                    : 'bg-surface-container-high';
                return (
                  <div
                    key={item.day}
                    className="flex flex-col items-center gap-1.5 h-full justify-end group"
                    title={`${item.day}: ${item.completed} tasks`}
                  >
                    <div
                      className={`w-full max-w-[28px] rounded-t-md transition-all duration-200 ${barClass}`}
                      style={{ height: `${heightPct}%` }}
                    />
                    <span
                      className={`font-mono text-[12px] leading-4 font-medium ${
                        isToday ? 'text-primary font-semibold' : 'text-on-surface-variant'
                      }`}
                    >
                      {item.day}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
