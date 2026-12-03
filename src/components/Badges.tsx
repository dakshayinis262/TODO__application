import React from 'react';
import { TaskPriority, TaskStatus } from '../types/task';

export function PriorityBadge({
  priority,
  verbose = false,
}: {
  priority: TaskPriority;
  verbose?: boolean;
}) {
  if (priority === 'High') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-error-container text-on-error-container font-label text-[12px] leading-4 font-semibold whitespace-nowrap shrink-0">
        {verbose && <span className="w-1.5 h-1.5 rounded-full bg-error" aria-hidden="true" />}
        {verbose || priority === 'High' ? (verbose ? 'High Priority' : 'High') : priority}
      </span>
    );
  }
  if (priority === 'Medium') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-[12px] leading-4 font-semibold whitespace-nowrap shrink-0">
        {verbose && <span className="w-1.5 h-1.5 rounded-full bg-warning" aria-hidden="true" />}
        {verbose ? 'Medium Priority' : 'Medium'}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-lavender-tint text-on-lavender-tint font-label text-[12px] leading-4 font-semibold whitespace-nowrap shrink-0">
      {verbose && <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />}
      {verbose ? 'Low Priority' : 'Low'}
    </span>
  );
}

export function StatusBadge({
  status,
  showDot = false,
}: {
  status: TaskStatus;
  showDot?: boolean;
}) {
  if (status === 'completed') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success-container text-on-success-container font-label text-[12px] leading-4 font-semibold whitespace-nowrap shrink-0">
        {showDot && <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />}
        Completed
      </span>
    );
  }
  if (status === 'overdue') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-error-container text-on-error-container font-label text-[12px] leading-4 font-semibold whitespace-nowrap shrink-0">
        {showDot && <span className="w-1.5 h-1.5 rounded-full bg-error" aria-hidden="true" />}
        Overdue
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label text-[12px] leading-4 font-semibold whitespace-nowrap shrink-0">
      {showDot && <span className="w-1.5 h-1.5 rounded-full bg-warning" aria-hidden="true" />}
      Pending
    </span>
  );
}
