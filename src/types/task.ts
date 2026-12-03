export type TaskPriority = 'High' | 'Medium' | 'Low';

export type TaskCategory = 'Academic' | 'Personal' | 'Projects' | 'Exams';

export type TaskStatus = 'pending' | 'completed' | 'overdue';

export type ThemePreference = 'lavender' | 'minimal' | 'dark';

export type AppRoute =
  | { page: 'dashboard' }
  | { page: 'tasks'; initialFilter?: 'all' | TaskStatus }
  | { page: 'add-task' }
  | { page: 'task-details'; taskId: number }
  | { page: 'edit-task'; taskId: number }
  | { page: 'settings' };

export interface Task {
  id: number;
  title: string;
  desc: string;
  due: string; // YYYY-MM-DD
  dueTime?: string;
  category: TaskCategory;
  course?: string;
  priority: TaskPriority;
  status: TaskStatus;
  created: string; // YYYY-MM-DD
  completedAt?: string;
}

export interface UserProfile {
  fullName: string;
  email: string;
  major: string;
  academicYear: string;
  graduationLabel: string;
  dailyGoal: number;
}

export interface NotificationPreferences {
  deadlineReminders: boolean;
  dailyDigest: boolean;
  overdueAlerts: boolean;
}
