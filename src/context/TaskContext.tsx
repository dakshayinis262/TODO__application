import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  AppRoute,
  NotificationPreferences,
  Task,
  TaskCategory,
  TaskPriority,
  TaskStatus,
  ThemePreference,
  UserProfile,
} from '../types/task';
import {
  INITIAL_NOTIFICATIONS,
  INITIAL_PROFILE,
  INITIAL_TASKS,
  TODAY_ISO,
} from '../data/initialData';

const STORAGE_KEYS = {
  tasks: 'stm_tasks_v1',
  profile: 'stm_profile_v1',
  theme: 'stm_theme_v1',
  notifications: 'stm_notifications_v1',
};

export interface CreateTaskInput {
  title: string;
  desc: string;
  due: string;
  category: TaskCategory;
  priority: TaskPriority;
  status: 'pending' | 'completed';
  course?: string;
  dueTime?: string;
}

export interface UpdateTaskInput {
  title: string;
  desc: string;
  due: string;
  category: TaskCategory;
  priority: TaskPriority;
  status: TaskStatus;
  course?: string;
  dueTime?: string;
}

interface TaskContextValue {
  tasks: Task[];
  profile: UserProfile;
  theme: ThemePreference;
  notifications: NotificationPreferences;
  route: AppRoute;
  toastMessage: string | null;
  navigate: (nextRoute: AppRoute) => void;
  showToast: (message: string) => void;
  addTask: (input: CreateTaskInput) => Task;
  updateTask: (id: number, input: UpdateTaskInput) => void;
  deleteTask: (id: number) => void;
  toggleTaskCompletion: (id: number) => void;
  setTheme: (theme: ThemePreference) => void;
  savePreferences: (
    nextProfile: UserProfile,
    nextTheme: ThemePreference,
    nextNotifications: NotificationPreferences
  ) => void;
}

const TaskContext = createContext<TaskContextValue | null>(null);

function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function applyThemeToDocument(theme: ThemePreference) {
  const root = document.documentElement;
  root.classList.remove('dark');
  root.removeAttribute('data-theme');
  if (theme === 'dark') {
    root.classList.add('dark');
    root.setAttribute('data-theme', 'dark');
  } else if (theme === 'minimal') {
    root.setAttribute('data-theme', 'minimal');
  } else {
    root.setAttribute('data-theme', 'lavender');
  }
}

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(() =>
    safeReadStorage<Task[]>(STORAGE_KEYS.tasks, INITIAL_TASKS)
  );
  const [profile, setProfile] = useState<UserProfile>(() =>
    safeReadStorage<UserProfile>(STORAGE_KEYS.profile, INITIAL_PROFILE)
  );
  const [theme, setThemeState] = useState<ThemePreference>(() =>
    safeReadStorage<ThemePreference>(STORAGE_KEYS.theme, 'lavender')
  );
  const [notifications, setNotifications] = useState<NotificationPreferences>(() =>
    safeReadStorage<NotificationPreferences>(STORAGE_KEYS.notifications, INITIAL_NOTIFICATIONS)
  );
  const [route, setRoute] = useState<AppRoute>({ page: 'dashboard' });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    applyThemeToDocument(theme);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(theme));
    } catch {
      // ignore storage quota errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(tasks));
    } catch {
      // ignore
    }
  }, [tasks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      // ignore
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.notifications, JSON.stringify(notifications));
    } catch {
      // ignore
    }
  }, [notifications]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigate = useCallback((nextRoute: AppRoute) => {
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const addTask = useCallback((input: CreateTaskInput): Task => {
    const derivedStatus: TaskStatus =
      input.status === 'completed'
        ? 'completed'
        : input.due < TODAY_ISO
          ? 'overdue'
          : 'pending';

    const nextId = tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
    const newTask: Task = {
      id: nextId,
      title: input.title.trim(),
      desc: input.desc.trim() || 'No additional notes provided.',
      due: input.due,
      dueTime: input.dueTime || '11:59 PM',
      category: input.category,
      course: input.course?.trim() || input.category,
      priority: input.priority,
      status: derivedStatus,
      created: TODAY_ISO,
      completedAt:
        derivedStatus === 'completed'
          ? new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
          : undefined,
    };
    setTasks((prev) => [newTask, ...prev]);
    return newTask;
  }, [tasks]);

  const updateTask = useCallback((id: number, input: UpdateTaskInput) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;
        const resolvedStatus: TaskStatus =
          input.status === 'completed'
            ? 'completed'
            : input.due < TODAY_ISO
              ? 'overdue'
              : 'pending';
        return {
          ...task,
          title: input.title.trim(),
          desc: input.desc.trim() || 'No additional notes provided.',
          due: input.due,
          dueTime: input.dueTime || task.dueTime || '11:59 PM',
          category: input.category,
          course: input.course || task.course,
          priority: input.priority,
          status: resolvedStatus,
          completedAt:
            resolvedStatus === 'completed'
              ? task.completedAt ||
                new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
              : undefined,
        };
      })
    );
  }, []);

  const deleteTask = useCallback((id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  const toggleTaskCompletion = useCallback((id: number) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;
        if (task.status === 'completed') {
          const reopenedStatus: TaskStatus = task.due < TODAY_ISO ? 'overdue' : 'pending';
          return {
            ...task,
            status: reopenedStatus,
            completedAt: undefined,
          };
        }
        return {
          ...task,
          status: 'completed',
          completedAt: new Date().toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
          }),
        };
      })
    );
  }, []);

  const setTheme = useCallback((nextTheme: ThemePreference) => {
    setThemeState(nextTheme);
  }, []);

  const savePreferences = useCallback(
    (
      nextProfile: UserProfile,
      nextTheme: ThemePreference,
      nextNotifications: NotificationPreferences
    ) => {
      setProfile(nextProfile);
      setThemeState(nextTheme);
      setNotifications(nextNotifications);
    },
    []
  );

  return (
    <TaskContext.Provider
      value={{
        tasks,
        profile,
        theme,
        notifications,
        route,
        toastMessage,
        navigate,
        showToast,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskCompletion,
        setTheme,
        savePreferences,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be used inside TaskProvider');
  return ctx;
}
