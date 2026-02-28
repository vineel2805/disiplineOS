import { Completion } from '@/types';
import { getTodayDate, subtractDays } from './dates';

/**
 * Calculate current streak for a habit
 * @param habitId - The ID of the habit
 * @param completions - Array of completions
 * @param today - Optional today's date (defaults to getTodayDate())
 */
export function calculateStreak(
  habitId: string,
  completions: Completion[],
  today?: string
): number {
  const todayDate = today || getTodayDate();
  
  // Filter completions for this habit
  const habitCompletions = completions.filter(
    (c) => c.habit_id === habitId && c.completed
  );
  
  if (habitCompletions.length === 0) return 0;

  // Sort completions by date descending
  const sortedCompletions = [...habitCompletions]
    .sort((a, b) => b.date.localeCompare(a.date));

  const yesterday = subtractDays(todayDate, 1);
  
  // Check if the most recent completion is today or yesterday
  const mostRecent = sortedCompletions[0].date;
  if (mostRecent !== todayDate && mostRecent !== yesterday) {
    return 0; // Streak is broken
  }

  let streak = 0;
  let currentDate = mostRecent;

  // Count consecutive days
  for (const completion of sortedCompletions) {
    if (completion.date === currentDate) {
      streak++;
      currentDate = subtractDays(currentDate, 1);
    } else if (completion.date < currentDate) {
      // Gap found, streak broken
      break;
    }
  }

  return streak;
}

/**
 * Get completion rate for a habit over the last N days
 */
export function getCompletionRate(
  habitId: string,
  completions: Completion[],
  days: number
): number {
  const today = getTodayDate();
  const startDate = subtractDays(today, days - 1);

  const relevantCompletions = completions.filter(
    (c) => c.habit_id === habitId && c.date >= startDate && c.date <= today && c.completed
  );

  return (relevantCompletions.length / days) * 100;
}
