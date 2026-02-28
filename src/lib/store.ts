// Local storage-based store for habits and completions (no auth required)

import { Habit, Completion, HabitType, HabitFrequency } from '@/types';

const HABITS_KEY = 'disciplineos_habits';
const COMPLETIONS_KEY = 'disciplineos_completions';

// Generate UUID
function generateId(): string {
  return crypto.randomUUID();
}

// Get habits from localStorage
export function getHabits(): Habit[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(HABITS_KEY);
  return data ? JSON.parse(data) : [];
}

// Save habits to localStorage
function saveHabits(habits: Habit[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(HABITS_KEY, JSON.stringify(habits));
}

// Get completions from localStorage
export function getCompletions(): Completion[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(COMPLETIONS_KEY);
  return data ? JSON.parse(data) : [];
}

// Save completions to localStorage
function saveCompletions(completions: Completion[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(COMPLETIONS_KEY, JSON.stringify(completions));
}

// Create a new habit
export function createHabit(data: {
  title: string;
  category: string;
  frequency: HabitFrequency;
  frequency_count?: number;
  type: HabitType;
  threshold: number;
}): Habit {
  const habits = getHabits();
  const newHabit: Habit = {
    id: generateId(),
    user_id: 'local-user',
    title: data.title,
    category: data.category,
    frequency: data.frequency,
    frequency_count: data.frequency_count || (data.frequency === 'daily' ? 7 : 3),
    type: data.type,
    threshold: data.threshold,
    created_at: new Date().toISOString(),
  };
  habits.push(newHabit);
  saveHabits(habits);
  return newHabit;
}

// Update a habit
export function updateHabit(
  id: string,
  data: Partial<{
    title: string;
    category: string;
    frequency: HabitFrequency;
    frequency_count: number;
    type: HabitType;
    threshold: number;
  }>
): Habit | null {
  const habits = getHabits();
  const index = habits.findIndex((h) => h.id === id);
  if (index === -1) return null;
  
  habits[index] = { ...habits[index], ...data };
  saveHabits(habits);
  return habits[index];
}

// Delete a habit
export function deleteHabit(id: string): boolean {
  const habits = getHabits();
  const filtered = habits.filter((h) => h.id !== id);
  if (filtered.length === habits.length) return false;
  
  saveHabits(filtered);
  
  // Also delete related completions
  const completions = getCompletions();
  const filteredCompletions = completions.filter((c) => c.habit_id !== id);
  saveCompletions(filteredCompletions);
  
  return true;
}

// Get completions for a specific habit
export function getHabitCompletions(habitId: string): Completion[] {
  const completions = getCompletions();
  return completions.filter((c) => c.habit_id === habitId);
}

// Get completions for a specific date
export function getCompletionsByDate(date: string): Completion[] {
  const completions = getCompletions();
  return completions.filter((c) => c.date === date);
}

// Get completions for a date range
export function getCompletionsByDateRange(startDate: string, endDate: string): Completion[] {
  const completions = getCompletions();
  return completions.filter((c) => c.date >= startDate && c.date <= endDate);
}

// Record a completion
export function recordCompletion(data: {
  habit_id: string;
  date: string;
  value: number;
  completed: boolean;
}): Completion {
  const completions = getCompletions();
  
  // Check if completion already exists for this habit and date
  const existingIndex = completions.findIndex(
    (c) => c.habit_id === data.habit_id && c.date === data.date
  );
  
  if (existingIndex !== -1) {
    // Update existing completion
    completions[existingIndex] = {
      ...completions[existingIndex],
      value: data.value,
      completed: data.completed,
    };
    saveCompletions(completions);
    return completions[existingIndex];
  }
  
  // Create new completion
  const newCompletion: Completion = {
    id: generateId(),
    habit_id: data.habit_id,
    date: data.date,
    value: data.value,
    completed: data.completed,
    created_at: new Date().toISOString(),
  };
  completions.push(newCompletion);
  saveCompletions(completions);
  return newCompletion;
}

// Delete a completion
export function deleteCompletion(habitId: string, date: string): boolean {
  const completions = getCompletions();
  const filtered = completions.filter(
    (c) => !(c.habit_id === habitId && c.date === date)
  );
  if (filtered.length === completions.length) return false;
  
  saveCompletions(filtered);
  return true;
}

// Clear all data
export function clearAllData(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(HABITS_KEY);
  localStorage.removeItem(COMPLETIONS_KEY);
}

// Export as object for convenience
export const store = {
  getHabits,
  getCompletions,
  getHabitCompletions,
  getCompletionsByDate,
  getCompletionsByDateRange,
  createHabit,
  updateHabit,
  deleteHabit,
  recordCompletion,
  deleteCompletion,
  clearAllData,
};
