'use client';

import { useState, useEffect, useCallback } from 'react';
import { ScoreDisplay, HabitList } from '@/components/dashboard';
import { calculateDisciplineScore } from '@/utils/score';
import { getTodayDate, subtractDays, getWeekDates } from '@/utils/dates';
import { store } from '@/lib/store';
import { Habit, Completion } from '@/types';

export default function DashboardPage() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [completions, setCompletions] = useState<Completion[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const today = getTodayDate();
  const weekDates = getWeekDates();

  const loadData = useCallback(() => {
    const allHabits = store.getHabits();
    const weekStart = subtractDays(today, 7);
    const allCompletions = store.getCompletionsByDateRange(weekStart, today);
    setHabits(allHabits);
    setCompletions(allCompletions);
    setIsLoading(false);
  }, [today]);

  useEffect(() => {
    loadData();
    
    // Set up event listener for storage changes
    const handleStorage = () => loadData();
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [loadData]);

  // Calculate stats
  const todayCompletions = completions.filter(c => c.date === today);
  const weekCompletions = completions.filter(c => weekDates.includes(c.date));
  
  const score = calculateDisciplineScore(habits, weekCompletions, todayCompletions);
  const completedToday = todayCompletions.filter(c => c.completed).length;
  const dailyHabitsCount = habits.filter(h => h.frequency === 'daily').length;
  const todayCompletionRate = dailyHabitsCount > 0 ? (completedToday / dailyHabitsCount) * 100 : 0;
  
  // Calculate weekly completion rate
  let weeklyTotal = 0;
  let weeklyCompleted = 0;
  for (const habit of habits) {
    const habitCompletions = weekCompletions.filter(c => c.habit_id === habit.id && c.completed);
    if (habit.frequency === 'daily') {
      weeklyTotal += 7;
    } else {
      weeklyTotal += 3; // default for weekly
    }
    weeklyCompleted += habitCompletions.length;
  }
  const weeklyCompletionRate = weeklyTotal > 0 ? (weeklyCompleted / weeklyTotal) * 100 : 0;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-gray-400">Loading...</div>
      </div>
    );
  }

  const todayFormatted = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-400 text-sm mt-1">
          {todayFormatted}
        </p>
      </div>

      {/* Discipline Score */}
      <ScoreDisplay
        score={score}
        todayCompletion={todayCompletionRate}
        weeklyCompletion={weeklyCompletionRate}
        completedCount={completedToday}
        totalCount={dailyHabitsCount || habits.length}
      />

      {/* Habits List */}
      <HabitList />
    </div>
  );
}
