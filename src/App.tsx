import React from 'react';
import { TaskProvider, useTasks } from './context/TaskContext';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { TaskManagementView } from './components/TaskManagementView';
import { AddTaskView } from './components/AddTaskView';
import { TaskDetailsView } from './components/TaskDetailsView';
import { EditTaskView } from './components/EditTaskView';
import { SettingsView } from './components/SettingsView';
import { Toast } from './components/Toast';

function WorkspaceShell() {
  const { route } = useTasks();

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface text-on-surface">
      <Sidebar />
      <main className="flex-1 min-w-0 flex flex-col">
        {route.page === 'dashboard' && <DashboardView />}
        {route.page === 'tasks' && (
          <TaskManagementView initialFilter={route.initialFilter} />
        )}
        {route.page === 'add-task' && <AddTaskView />}
        {route.page === 'task-details' && <TaskDetailsView taskId={route.taskId} />}
        {route.page === 'edit-task' && <EditTaskView taskId={route.taskId} />}
        {route.page === 'settings' && <SettingsView />}
      </main>
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <TaskProvider>
      <WorkspaceShell />
    </TaskProvider>
  );
}
