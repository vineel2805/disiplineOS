// Types for DisciplineOS (Local storage version)

export type HabitType = 'binary' | 'duration' | 'count';
export type HabitFrequency = 'daily' | `weekly:${number}`;

export interface Habit {
  id: string;
  user_id: string;
  title: string;
  category: string;
  frequency: HabitFrequency;
  frequency_count: number; // times per week for weekly, always 7 for daily
  type: HabitType;
  threshold: number;
  created_at: string;
}

export interface Completion {
  id: string;
  habit_id: string;
  date: string; // YYYY-MM-DD format
  value: number;
  completed: boolean;
  created_at?: string;
}

export interface HabitConsistency {
  habitId: string;
  habitTitle: string;
  consistency: number;
  completedDays: number;
  totalDays: number;
}
