import React, { useEffect, useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { TaskCategory, TaskPriority, TaskStatus } from '../types/task';

export function EditTaskView({ taskId }: { taskId: number }) {
  const { tasks, updateTask, navigate } = useTasks();
  const task = tasks.find((t) => t.id === taskId);

  const [title, setTitle] = useState(task?.title || '');
  const [desc, setDesc] = useState(task?.desc || '');
  const [due, setDue] = useState(task?.due || '2026-12-03');
  const [category, setCategory] = useState<TaskCategory>(task?.category || 'Academic');
  const [priority, setPriority] = useState<TaskPriority>(task?.priority || 'High');
  const [status, setStatus] = useState<TaskStatus>(task?.status || 'pending');

  const [titleError, setTitleError] = useState(false);
  const [dueError, setDueError] = useState(false);
  const [updatedBanner, setUpdatedBanner] = useState(false);

  useEffect(() => {
    if (!task) return;
    setTitle(task.title);
    setDesc(task.desc);
    setDue(task.due);
    setCategory(task.category);
    setPriority(task.priority);
    setStatus(task.status);
    setTitleError(false);
    setDueError(false);
    setUpdatedBanner(false);
  }, [taskId]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!task) {
    return (
      <div className="flex-1 min-w-0 p-4 md:p-8 max-w-4xl mx-auto w-full flex flex-col gap-6">
        <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/60 p-8 text-center flex flex-col items-center gap-4">
          <h1 className="font-headline text-[22px] font-semibold text-on-surface">
            Task not found
          </h1>
          <button
            type="button"
            onClick={() => navigate({ page: 'tasks' })}
            className="px-6 py-2.5 rounded-lg bg-primary text-on-primary font-label text-[14px] font-semibold hover:bg-primary-container hover:text-on-primary-container cursor-pointer"
          >
            Back to Tasks
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isTitleMissing = !title.trim();
    const isDueMissing = !due;
    setTitleError(isTitleMissing);
    setDueError(isDueMissing);
    if (isTitleMissing || isDueMissing) return;

    updateTask(task.id, {
      title,
      desc,
      due,
      category,
      priority,
      status,
    });
    setUpdatedBanner(true);
  };

  return (
    <div className="flex-1 min-w-0 p-4 md:p-8 max-w-4xl mx-auto w-full flex flex-col gap-6">
      <header className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => navigate({ page: 'task-details', taskId: task.id })}
          aria-label="Back to Task Details"
          className="w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant/60 flex items-center justify-center text-on-surface hover:bg-surface-container-low transition-colors duration-150 shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
        </button>
        <div>
          <h1 className="font-headline text-[28px] leading-9 tracking-[-0.25px] font-bold text-on-surface">
            Edit Task
          </h1>
          <p className="text-[14px] leading-5 text-on-surface-variant">
            Modify task details, priority, or deadline below.
          </p>
        </div>
      </header>

      {/* Success Banner */}
      {updatedBanner && (
        <div
          className="flex items-center justify-between gap-4 p-4 rounded-xl bg-success-container text-on-success-container border border-success/30"
          role="status"
        >
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px]">check_circle</span>
            <span className="font-label text-[14px] leading-5 font-semibold">
              Task updated successfully!
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'task-details', taskId: task.id })}
            className="font-label text-[12px] font-semibold underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            View Task Details
          </button>
        </div>
      )}

      {/* Edit Task Form Card */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-surface-container-lowest rounded-2xl border border-outline-variant/60 p-6 md:p-8 card-elevated flex flex-col gap-6"
      >
        {/* Task Title */}
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-[12px] leading-4 font-semibold text-on-surface">
            Task Title <span className="text-error">*</span>
          </span>
          <input
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (titleError && e.target.value.trim()) setTitleError(false);
            }}
            aria-invalid={titleError ? 'true' : undefined}
            className={`w-full rounded-xl border bg-surface-container-lowest px-4 py-2.5 text-[14px] leading-5 text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none ${
              titleError ? 'border-error' : 'border-outline-variant'
            }`}
          />
          {titleError && (
            <span role="alert" className="text-[12px] leading-4 font-medium text-error flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                error
              </span>
              Task title cannot be empty.
            </span>
          )}
        </label>

        {/* Task Description */}
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-[12px] leading-4 font-semibold text-on-surface">
            Task Description
          </span>
          <textarea
            rows={4}
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-[14px] leading-5 text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
          />
        </label>

        {/* Due Date & Category */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[12px] leading-4 font-semibold text-on-surface">
              Due Date <span className="text-error">*</span>
            </span>
            <input
              type="date"
              value={due}
              onChange={(e) => {
                setDue(e.target.value);
                if (dueError && e.target.value) setDueError(false);
              }}
              aria-invalid={dueError ? 'true' : undefined}
              className={`w-full rounded-xl border bg-surface-container-lowest px-4 py-2.5 text-[14px] leading-5 text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none ${
                dueError ? 'border-error' : 'border-outline-variant'
              }`}
            />
            {dueError && (
              <span role="alert" className="text-[12px] leading-4 font-medium text-error flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  error
                </span>
                Please select a due date.
              </span>
            )}
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[12px] leading-4 font-semibold text-on-surface">
              Category
            </span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as TaskCategory)}
              className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-[14px] leading-5 text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none cursor-pointer"
            >
              <option value="Academic">Academic</option>
              <option value="Personal">Personal</option>
              <option value="Projects">Projects</option>
              <option value="Exams">Exams</option>
            </select>
          </label>
        </div>

        {/* Priority & Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <fieldset className="flex flex-col gap-1.5">
            <legend className="font-label text-[12px] leading-4 font-semibold text-on-surface mb-1">
              Priority
            </legend>
            <div className="grid grid-cols-3 gap-2">
              {(['High', 'Medium', 'Low'] as TaskPriority[]).map((level) => {
                const selected = priority === level;
                const activeStyle =
                  level === 'High'
                    ? 'border-error bg-error-container text-on-error-container'
                    : level === 'Medium'
                      ? 'border-warning bg-warning-container text-on-warning-container'
                      : 'border-primary bg-lavender-tint text-on-lavender-tint';
                return (
                  <label key={level} className="cursor-pointer">
                    <input
                      type="radio"
                      name="edit-priority"
                      value={level}
                      checked={selected}
                      onChange={() => setPriority(level)}
                      className="sr-only"
                    />
                    <span
                      className={`flex items-center justify-center py-2 px-4 rounded-xl border text-[14px] leading-5 font-label font-semibold transition-colors duration-150 ${
                        selected
                          ? activeStyle
                          : 'border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low'
                      }`}
                    >
                      {level}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[12px] leading-4 font-semibold text-on-surface">
              Status
            </span>
            <select
              value={status === 'overdue' ? 'pending' : status}
              onChange={(e) => setStatus(e.target.value as TaskStatus)}
              className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-[14px] leading-5 text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none cursor-pointer"
            >
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
          </label>
        </div>

        {/* Actions */}
        <footer className="flex flex-wrap items-center justify-end gap-4 pt-4 border-t border-outline-variant/60">
          <button
            type="button"
            onClick={() => navigate({ page: 'task-details', taskId: task.id })}
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low font-label text-[14px] leading-5 font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-on-primary shadow-sm hover:bg-primary-container hover:text-on-primary-container font-label text-[14px] leading-5 font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              check
            </span>
            <span>Update Task</span>
          </button>
        </footer>
      </form>
    </div>
  );
}
