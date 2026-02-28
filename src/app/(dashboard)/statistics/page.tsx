'use client';

import { useState, useEffect, useCallback } from 'react';
import { WeeklyChart, MonthlyHeatmap, HabitConsistencyList } from '@/components/statistics';
import { getTodayDate, subtractDays, getWeekDates } from '@/utils/dates';
import { HabitConsistency, Habit, Completion } from '@/types';
import { store } from '@/lib/store';

/**
 * Get last N days as array of date strings
 */
function getLastNDays(n: number): string[] {
  const today = getTodayDate();
  const days: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    days.push(subtractDays(today, i));
  }
  return days;
}

/**
 * Calculate daily completion rates for the last N days
 */
function calculateDailyCompletionRates(
  habits: Habit[],
  completions: Completion[],
  days: string[]
): { date: string; completionRate: number }[] {
  return days.map(date => {
    const dailyHabits = habits.filter(h => h.frequency === 'daily');
    if (dailyHabits.length === 0) return { date, completionRate: 0 };

    const dayCompletions = completions.filter(
      c => c.date === date && c.completed
    );
    
    const completedHabits = dailyHabits.filter(h =>
      dayCompletions.some(c => c.habit_id === h.id)
    );

    return {
      date,
      completionRate: dailyHabits.length > 0 ? (completedHabits.length / dailyHabits.length) * 100 : 0,
    };
  });
}

/**
 * Calculate completion data for heatmap
 */
function calculateHeatmapData(
  habits: Habit[],
  completions: Completion[],
  days: string[]
): Record<string, number> {
  const data: Record<string, number> = {};
  
  days.forEach(date => {
    const dailyHabits = habits.filter(h => h.frequency === 'daily');
    if (dailyHabits.length === 0) return;

    const dayCompletions = completions.filter(
      c => c.date === date && c.completed
    );
    
    const completedCount = dailyHabits.filter(h =>
      dayCompletions.some(c => c.habit_id === h.id)
    ).length;

    data[date] = (completedCount / dailyHabits.length) * 100;
  });

  return data;
}

/**
 * Calculate habit consistency for last 30 days
 */
function calculateHabitConsistencies(
  habits: Habit[],
  completions: Completion[],
  today: string
): HabitConsistency[] {
  const thirtyDaysAgo = subtractDays(today, 30);
  
  return habits.map(habit => {
    // Calculate days since habit was created (max 30)
    const habitCreatedDate = habit.created_at.split('T')[0];
    const todayDate = new Date(today);
    const createdDate = new Date(habitCreatedDate);
    const daysSinceCreated = Math.floor((todayDate.getTime() - createdDate.getTime()) / (1000 * 60 * 60 * 24));
    const totalDays = Math.min(Math.max(daysSinceCreated + 1, 1), 30);

    const habitCompletions = completions.filter(
      c => c.habit_id === habit.id && 
      c.completed &&
      c.date >= thirtyDaysAgo &&
      c.date <= today
    );

    // For daily habits, count completed days
    if (habit.frequency === 'daily') {
      return {
        habitId: habit.id,
        habitTitle: habit.title,
        consistency: totalDays > 0 ? (habitCompletions.length / totalDays) * 100 : 0,
        totalDays,
        completedDays: habitCompletions.length,
      };
    }

    // For weekly habits, calculate based on weekly target
    const freqParts = habit.frequency.split(':');
    const timesPerWeek = freqParts.length > 1 ? parseInt(freqParts[1]) || 3 : 3;
    const expectedCompletions = Math.ceil((totalDays / 7) * timesPerWeek);
    
    return {
      habitId: habit.id,
      habitTitle: habit.title,
      consistency: expectedCompletions > 0 ? Math.min((habitCompletions.length / expectedCompletions) * 100, 100) : 0,
      totalDays,
      completedDays: habitCompletions.length,
    };
  });
}

export default function StatisticsPage() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [completions, setCompletions] = useState<Completion[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const today = getTodayDate();

  const loadData = useCallback(() => {
    const allHabits = store.getHabits();
    const ninetyDaysAgo = subtractDays(today, 90);
    const allCompletions = store.getCompletionsByDateRange(ninetyDaysAgo, today);
    setHabits(allHabits);
    setCompletions(allCompletions);
    setIsLoading(false);
  }, [today]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-gray-400">Loading...</div>
      </div>
    );
  }

  // Calculate data for charts
  const last7Days = getLastNDays(7);
  const weeklyData = calculateDailyCompletionRates(habits, completions, last7Days);
  
  const last90Days = getLastNDays(90);
  const heatmapData = calculateHeatmapData(habits, completions, last90Days);
  
  const consistencyData = calculateHabitConsistencies(habits, completions, today);

  // Calculate overall stats
  const avgConsistency = consistencyData.length > 0
    ? consistencyData.reduce((sum, h) => sum + h.consistency, 0) / consistencyData.length
    : 0;

  const thirtyDaysAgo = subtractDays(today, 30);
  const last30DaysCompletions = completions.filter(c => c.completed && c.date >= thirtyDaysAgo);

  // Today's completion rate
  const todayCompletions = completions.filter(c => c.date === today && c.completed);
  const dailyHabits = habits.filter(h => h.frequency === 'daily');
  const todayRate = dailyHabits.length > 0 ? (todayCompletions.length / dailyHabits.length) * 100 : 0;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Statistics</h1>
        <p className="text-gray-400 text-sm mt-1">
          Track your progress and identify areas for improvement
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card">
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Total Habits</p>
          <p className="text-2xl font-semibold text-white">{habits.length}</p>
        </div>
        <div className="card">
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Completions (30d)</p>
          <p className="text-2xl font-semibold text-white">{last30DaysCompletions.length}</p>
        </div>
        <div className="card">
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Avg Consistency</p>
          <p className="text-2xl font-semibold text-white">{Math.round(avgConsistency)}%</p>
        </div>
        <div className="card">
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Today</p>
          <p className="text-2xl font-semibold text-white">
            {Math.round(todayRate)}%
          </p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Completion Chart */}
        <WeeklyChart data={weeklyData} />
        
        {/* Monthly Heatmap */}
        <MonthlyHeatmap completionData={heatmapData} />
      </div>

      {/* Habit Consistency */}
      <HabitConsistencyList habits={consistencyData} />
    </div>
  );
}
