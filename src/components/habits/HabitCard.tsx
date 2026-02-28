'use client';

import { useState } from 'react';
import { Habit, Completion } from '@/types';
import { store } from '@/lib/store';
import { getTodayDate } from '@/utils/dates';

interface HabitCardProps {
  habit: Habit;
  todayCompletion?: Completion;
  currentStreak: number;
  onEdit: (habit: Habit) => void;
  onUpdate: () => void;
}

export function HabitCard({ habit, todayCompletion, currentStreak, onEdit, onUpdate }: HabitCardProps) {
  const [value, setValue] = useState(todayCompletion?.value || 0);
  const [showInput, setShowInput] = useState(false);

  const isCompleted = todayCompletion?.completed || false;
  const progress = habit.threshold > 0 
    ? Math.min((todayCompletion?.value || 0) / habit.threshold, 1) * 100 
    : 0;

  const handleToggle = () => {
    if (habit.type !== 'binary') {
      setShowInput(true);
      return;
    }

    const today = getTodayDate();
    store.recordCompletion({
      habit_id: habit.id,
      date: today,
      value: 1,
      completed: !isCompleted,
    });
    onUpdate();
  };

  const handleValueSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowInput(false);

    const today = getTodayDate();
    store.recordCompletion({
      habit_id: habit.id,
      date: today,
      value,
      completed: value >= habit.threshold,
    });
    onUpdate();
  };

  const handleDelete = () => {
    if (!confirm('Are you sure you want to delete this habit?')) return;
    store.deleteHabit(habit.id);
    onUpdate();
  };

  const getTypeLabel = () => {
    switch (habit.type) {
      case 'duration':
        return 'min';
      case 'count':
        return 'x';
      default:
        return '';
    }
  };

  const getCategoryColor = () => {
    const colors: Record<string, string> = {
      health: 'bg-green-500',
      work: 'bg-blue-500',
      learning: 'bg-purple-500',
      fitness: 'bg-orange-500',
      mindfulness: 'bg-cyan-500',
      general: 'bg-gray-500',
    };
    return colors[habit.category] || colors.general;
  };

  return (
    <div className="card transition-all">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          {/* Completion toggle */}
          <button
            onClick={handleToggle}
            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
              isCompleted
                ? 'bg-green-500 border-green-500'
                : 'border-gray-500 hover:border-green-500'
            }`}
          >
            {isCompleted && (
              <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </button>

          <div>
            <h3 className={`font-medium ${isCompleted ? 'text-gray-400 line-through' : 'text-white'}`}>
              {habit.title}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <span className={`w-2 h-2 rounded-full ${getCategoryColor()}`} />
              <span className="text-xs text-gray-500 capitalize">{habit.category}</span>
              {habit.type !== 'binary' && (
                <span className="text-xs text-gray-500">
                  · {habit.threshold}{getTypeLabel()}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Streak badge */}
          {currentStreak > 0 && (
            <div className="flex items-center gap-1 text-orange-500 text-sm">
              <span>🔥</span>
              <span>{currentStreak}</span>
            </div>
          )}

          {/* Edit button */}
          <button
            onClick={() => onEdit(habit)}
            className="p-1.5 text-gray-500 hover:text-white rounded transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </button>

          {/* Delete button */}
          <button
            onClick={handleDelete}
            className="p-1.5 text-gray-500 hover:text-red-500 rounded transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Progress bar for duration/count habits */}
      {habit.type !== 'binary' && (
        <div className="mt-3">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>{todayCompletion?.value || 0} / {habit.threshold} {getTypeLabel()}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-green-500 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Value input modal */}
      {showInput && (
        <form onSubmit={handleValueSubmit} className="mt-3 flex gap-2">
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(parseInt(e.target.value) || 0)}
            className="flex-1 bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white text-sm"
            placeholder={`Enter ${habit.type === 'duration' ? 'minutes' : 'count'}`}
            autoFocus
          />
          <button type="submit" className="btn-primary text-sm">
            Save
          </button>
          <button 
            type="button" 
            onClick={() => setShowInput(false)}
            className="px-3 py-2 text-gray-400 hover:text-white"
          >
            Cancel
          </button>
        </form>
      )}
    </div>
  );
}
