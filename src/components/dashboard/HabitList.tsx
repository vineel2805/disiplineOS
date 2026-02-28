'use client';

import { useState, useEffect, useCallback } from 'react';
import { Habit, Completion } from '@/types';
import { HabitCard, HabitFormModal } from '@/components/habits';
import { calculateStreak } from '@/utils/streaks';
import { getTodayDate, subtractDays } from '@/utils/dates';
import { store } from '@/lib/store';

export function HabitList() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [completions, setCompletions] = useState<Completion[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);

  const today = getTodayDate();

  const loadData = useCallback(() => {
    const allHabits = store.getHabits();
    const weekStart = subtractDays(today, 7);
    const allCompletions = store.getCompletionsByDateRange(weekStart, today);
    setHabits(allHabits);
    setCompletions(allCompletions);
  }, [today]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleEdit = (habit: Habit) => {
    setEditingHabit(habit);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingHabit(null);
  };

  const handleAddNew = () => {
    setEditingHabit(null);
    setIsModalOpen(true);
  };

  // Group habits by category
  const habitsByCategory = habits.reduce((acc, habit) => {
    const cat = habit.category || 'general';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(habit);
    return acc;
  }, {} as Record<string, Habit[]>);

  const categories = Object.keys(habitsByCategory).sort();

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white">Today&apos;s Habits</h2>
        <button onClick={handleAddNew} className="btn-primary flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Habit
        </button>
      </div>

      {/* Empty State */}
      {habits.length === 0 && (
        <div className="card text-center py-12">
          <p className="text-gray-400 mb-4">No habits yet. Start building your discipline.</p>
          <button onClick={handleAddNew} className="btn-primary">
            Create Your First Habit
          </button>
        </div>
      )}

      {/* Habit List by Category */}
      {categories.length > 0 && (
        <div className="space-y-6">
          {categories.map((category) => (
            <div key={category}>
              <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-3">
                {category}
              </h3>
              <div className="space-y-3">
                {habitsByCategory[category].map((habit) => {
                  const todayCompletion = completions.find(
                    (c) => c.habit_id === habit.id && c.date === today
                  );
                  const currentStreak = calculateStreak(habit.id, completions, today);

                  return (
                    <HabitCard
                      key={habit.id}
                      habit={habit}
                      todayCompletion={todayCompletion}
                      currentStreak={currentStreak}
                      onEdit={handleEdit}
                      onUpdate={loadData}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      <HabitFormModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        habit={editingHabit}
        onSave={loadData}
      />
    </div>
  );
}
