'use client';

import { useState, useEffect } from 'react';
import { Habit, HabitType, HabitFrequency } from '@/types';
import { store } from '@/lib/store';

interface HabitFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  habit?: Habit | null;
  onSave: () => void;
}

const CATEGORIES = [
  'general',
  'health',
  'fitness',
  'work',
  'learning',
  'mindfulness',
];

const HABIT_TYPES: { value: HabitType; label: string; description: string }[] = [
  { value: 'binary', label: 'Binary', description: 'Yes/No completion' },
  { value: 'duration', label: 'Duration', description: 'Track minutes' },
  { value: 'count', label: 'Count', description: 'Track repetitions' },
];

export function HabitFormModal({ isOpen, onClose, habit, onSave }: HabitFormModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('general');
  const [type, setType] = useState<HabitType>('binary');
  const [threshold, setThreshold] = useState(1);
  const [frequencyType, setFrequencyType] = useState<'daily' | 'weekly'>('daily');
  const [weeklyTimes, setWeeklyTimes] = useState(3);

  const isEditing = !!habit;

  useEffect(() => {
    if (habit) {
      setTitle(habit.title);
      setCategory(habit.category);
      setType(habit.type);
      setThreshold(habit.threshold);
      
      if (habit.frequency === 'daily') {
        setFrequencyType('daily');
      } else if (habit.frequency.startsWith('weekly:')) {
        setFrequencyType('weekly');
        setWeeklyTimes(parseInt(habit.frequency.split(':')[1]) || 3);
      }
    } else {
      // Reset form
      setTitle('');
      setCategory('general');
      setType('binary');
      setThreshold(1);
      setFrequencyType('daily');
      setWeeklyTimes(3);
    }
  }, [habit, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const frequency: HabitFrequency = frequencyType === 'daily' 
      ? 'daily' 
      : `weekly:${weeklyTimes}`;

    if (isEditing && habit) {
      store.updateHabit(habit.id, {
        title,
        category,
        type,
        threshold: type === 'binary' ? 1 : threshold,
        frequency,
      });
    } else {
      store.createHabit({
        title,
        category,
        type,
        threshold: type === 'binary' ? 1 : threshold,
        frequency,
      });
    }
    
    onSave();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm" 
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md mx-4 bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-white mb-6">
          {isEditing ? 'Edit Habit' : 'Create New Habit'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-1">
              Habit Name
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-green-500"
              placeholder="e.g., Morning meditation"
              required
              autoFocus
            />
          </div>

          {/* Category */}
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-300 mb-1">
              Category
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-green-500"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat} className="bg-gray-800">
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Habit Type */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Type</label>
            <div className="grid grid-cols-3 gap-2">
              {HABIT_TYPES.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setType(t.value)}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    type === t.value
                      ? 'border-green-500 bg-green-500/10'
                      : 'border-gray-700 hover:border-gray-500'
                  }`}
                >
                  <div className="text-sm font-medium text-white">{t.label}</div>
                  <div className="text-xs text-gray-500 mt-1">{t.description}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Threshold (for non-binary) */}
          {type !== 'binary' && (
            <div>
              <label htmlFor="threshold" className="block text-sm font-medium text-gray-300 mb-1">
                Daily Target
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="threshold"
                  type="number"
                  value={threshold}
                  onChange={(e) => setThreshold(parseInt(e.target.value) || 1)}
                  className="w-24 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-green-500"
                  min={1}
                />
                <span className="text-gray-400">
                  {type === 'duration' ? 'minutes' : 'times'}
                </span>
              </div>
            </div>
          )}

          {/* Frequency */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Frequency</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setFrequencyType('daily')}
                className={`flex-1 py-2 px-4 rounded-lg border transition-all ${
                  frequencyType === 'daily'
                    ? 'border-green-500 bg-green-500/10 text-white'
                    : 'border-gray-700 text-gray-400 hover:border-gray-500'
                }`}
              >
                Daily
              </button>
              <button
                type="button"
                onClick={() => setFrequencyType('weekly')}
                className={`flex-1 py-2 px-4 rounded-lg border transition-all ${
                  frequencyType === 'weekly'
                    ? 'border-green-500 bg-green-500/10 text-white'
                    : 'border-gray-700 text-gray-400 hover:border-gray-500'
                }`}
              >
                Weekly
              </button>
            </div>

            {frequencyType === 'weekly' && (
              <div className="mt-3 flex items-center gap-2">
                <input
                  type="number"
                  value={weeklyTimes}
                  onChange={(e) => setWeeklyTimes(Math.max(1, Math.min(7, parseInt(e.target.value) || 1)))}
                  className="w-20 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-green-500"
                  min={1}
                  max={7}
                />
                <span className="text-gray-400">times per week</span>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 px-4 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2 px-4 bg-green-500 text-black font-semibold rounded-lg hover:bg-green-400 transition-colors"
            >
              {isEditing ? 'Save Changes' : 'Create Habit'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
