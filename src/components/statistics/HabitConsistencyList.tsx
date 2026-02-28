'use client';

import { HabitConsistency } from '@/types';

interface HabitConsistencyListProps {
  habits: HabitConsistency[];
}

export function HabitConsistencyList({ habits }: HabitConsistencyListProps) {
  // Sort by consistency (lowest first for "weakest habits")
  const sortedHabits = [...habits].sort((a, b) => a.consistency - b.consistency);
  
  const weakestHabit = sortedHabits.length > 0 ? sortedHabits[0] : null;

  const getBarColor = (consistency: number) => {
    if (consistency >= 80) return 'bg-green-500';
    if (consistency >= 60) return 'bg-blue-500';
    if (consistency >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="card">
      <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-4">
        Habit Consistency (30 Days)
      </h3>

      {habits.length === 0 && (
        <p className="text-gray-500 text-sm">No habit data available yet.</p>
      )}

      {/* Weakest Habit Alert */}
      {weakestHabit && weakestHabit.consistency < 50 && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 mb-4">
          <div className="flex items-center gap-2 text-red-500 text-sm">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span className="font-medium">Weakest Habit: {weakestHabit.habitTitle}</span>
          </div>
          <p className="text-xs text-gray-400 mt-1">
            Only {Math.round(weakestHabit.consistency)}% consistency. Focus on improving this habit.
          </p>
        </div>
      )}

      {/* Habit List */}
      <div className="space-y-4">
        {sortedHabits.map((habit, index) => (
          <div key={habit.habitId}>
            <div className="flex items-center justify-between mb-1">
              <span className={`text-sm ${index === 0 && habit.consistency < 50 ? 'text-red-500' : 'text-white'}`}>
                {habit.habitTitle}
              </span>
              <span className="text-sm text-gray-400">
                {Math.round(habit.consistency)}%
              </span>
            </div>
            <div className="h-2 bg-gray-900 rounded-full overflow-hidden">
              <div
                className={`h-full ${getBarColor(habit.consistency)} transition-all duration-500`}
                style={{ width: `${habit.consistency}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {habit.completedDays}/{habit.totalDays} days completed
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
