'use client';

import { useState, useEffect, useCallback } from 'react';
import { Habit, Completion } from '@/types';
import * as store from '@/lib/store';

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    setHabits(store.getHabits());
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const createHabit = useCallback(
    (data: Parameters<typeof store.createHabit>[0]) => {
      const habit = store.createHabit(data);
      refresh();
      return habit;
    },
    [refresh]
  );

  const updateHabit = useCallback(
    (id: string, data: Parameters<typeof store.updateHabit>[1]) => {
      const habit = store.updateHabit(id, data);
      refresh();
      return habit;
    },
    [refresh]
  );

  const deleteHabit = useCallback(
    (id: string) => {
      const result = store.deleteHabit(id);
      refresh();
      return result;
    },
    [refresh]
  );

  return { habits, loading, refresh, createHabit, updateHabit, deleteHabit };
}

export function useCompletions() {
  const [completions, setCompletions] = useState<Completion[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    setCompletions(store.getCompletions());
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const getByDate = useCallback((date: string) => {
    return store.getCompletionsByDate(date);
  }, []);

  const getByDateRange = useCallback((startDate: string, endDate: string) => {
    return store.getCompletionsByDateRange(startDate, endDate);
  }, []);

  const getByHabit = useCallback((habitId: string) => {
    return store.getHabitCompletions(habitId);
  }, []);

  const recordCompletion = useCallback(
    (data: Parameters<typeof store.recordCompletion>[0]) => {
      const completion = store.recordCompletion(data);
      refresh();
      return completion;
    },
    [refresh]
  );

  const deleteCompletion = useCallback(
    (habitId: string, date: string) => {
      const result = store.deleteCompletion(habitId, date);
      refresh();
      return result;
    },
    [refresh]
  );

  return {
    completions,
    loading,
    refresh,
    getByDate,
    getByDateRange,
    getByHabit,
    recordCompletion,
    deleteCompletion,
  };
}
