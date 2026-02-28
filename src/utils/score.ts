import { Habit, Completion } from '@/types';
import { getTodayDate, subtractDays } from './dates';

/**
 * Calculate the Discipline Score (0-100)
 * 
 * Formula:
 * Score = (Weekly Completion Rate × 0.6) + (Streak Stability × 0.3) + (Today Completion × 0.1)
 */
export function calculateDisciplineScore(
  habits: Habit[],
  weekCompletions: Completion[],
  todayCompletions: Completion[]
): number {
  if (habits.length === 0) return 0;

  // 1. Weekly Completion Rate (60%)
  const weeklyRate = calculateWeeklyCompletionRate(habits, weekCompletions);

  // 2. Streak Stability (30%)
  const streakStability = calculateStreakStability(habits, weekCompletions);

  // 3. Today's Completion (10%)
  const todayRate = calculateTodayCompletionRate(habits, todayCompletions);

  // Calculate final score
  const score = Math.round(
    weeklyRate * 0.6 + streakStability * 0.3 + todayRate * 0.1
  );

  return Math.min(Math.max(score, 0), 100);
}

function calculateWeeklyCompletionRate(
  habits: Habit[],
  weekCompletions: Completion[]
): number {
  if (habits.length === 0) return 0;

  let totalExpected = 0;
  let totalCompleted = 0;

  for (const habit of habits) {
    const habitCompletions = weekCompletions.filter(
      (c) => c.habit_id === habit.id && c.completed
    );

    if (habit.frequency === 'daily') {
      totalExpected += 7;
    } else {
      totalExpected += habit.frequency_count || 3;
    }

    totalCompleted += habitCompletions.length;
  }

  if (totalExpected === 0) return 0;
  return Math.min((totalCompleted / totalExpected) * 100, 100);
}

function calculateStreakStability(
  habits: Habit[],
  weekCompletions: Completion[]
): number {
  if (habits.length === 0) return 0;

  const today = getTodayDate();
  let stabilityScore = 0;

  for (const habit of habits) {
    const habitCompletions = weekCompletions
      .filter((c) => c.habit_id === habit.id && c.completed)
      .sort((a, b) => b.date.localeCompare(a.date));

    if (habitCompletions.length === 0) {
      continue;
    }

    // Check for consecutive days
    let consecutiveDays = 0;
    let currentDate = today;

    for (let i = 0; i < 7; i++) {
      const hasCompletion = habitCompletions.some((c) => c.date === currentDate);
      if (hasCompletion) {
        consecutiveDays++;
      } else {
        break;
      }
      currentDate = subtractDays(currentDate, 1);
    }

    // Higher score for more consecutive days
    stabilityScore += (consecutiveDays / 7) * 100;
  }

  return stabilityScore / habits.length;
}

function calculateTodayCompletionRate(
  habits: Habit[],
  todayCompletions: Completion[]
): number {
  if (habits.length === 0) return 0;

  const completedToday = todayCompletions.filter((c) => c.completed).length;
  return (completedToday / habits.length) * 100;
}

/**
 * Get score color based on value
 */
export function getScoreColor(score: number): string {
  if (score >= 80) return 'text-green-500';
  if (score >= 60) return 'text-blue-500';
  if (score >= 40) return 'text-yellow-500';
  return 'text-red-500';
}

/**
 * Get background color for score
 */
export function getScoreBgColor(score: number): string {
  if (score >= 80) return 'bg-green-500';
  if (score >= 60) return 'bg-blue-500';
  if (score >= 40) return 'bg-yellow-500';
  return 'bg-red-500';
}

/**
 * Get score label based on value
 */
export function getScoreLabel(score: number): string {
  if (score >= 90) return 'Excellent';
  if (score >= 80) return 'Great';
  if (score >= 70) return 'Good';
  if (score >= 60) return 'Solid';
  if (score >= 50) return 'Average';
  if (score >= 40) return 'Needs Work';
  if (score >= 30) return 'Struggling';
  if (score >= 20) return 'Critical';
  return 'Start Today';
}
