export type TaskStatus = 'noping' | 'done';

export interface Task {
  id: string;
  title: string;
  note?: string;
  createdAt: number; // timestamp
  doneAt?: number; // timestamp
  status: TaskStatus;
  category: TaskCategory;
}

export type TaskCategory = 'home' | 'work' | 'health' | 'social' | 'other';

export const CATEGORY_CONFIG: Record<
  TaskCategory,
  { label: string; emoji: string; color: string }
> = {
  home: { label: 'Home', emoji: '🏠', color: '#F59E0B' },
  work: { label: 'Work', emoji: '💼', color: '#3B82F6' },
  health: { label: 'Health', emoji: '🥦', color: '#10B981' },
  social: { label: 'Social', emoji: '👥', color: '#8B5CF6' },
  other: { label: 'Other', emoji: '🌀', color: '#6B7280' },
};
