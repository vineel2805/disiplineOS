'use client';

import { useState } from 'react';
import { formatDateToString, getTodayDate } from '@/utils/dates';

interface HeatmapProps {
  completionData: Record<string, number>; // date -> completion rate (0-100)
}

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number): number {
  // Returns 0-6 (Sunday=0). Convert to Monday-based (Monday=0)
  const dayOfWeek = new Date(year, month, 1).getDay();
  return dayOfWeek === 0 ? 6 : dayOfWeek - 1;
}

export function MonthlyHeatmap({ completionData }: HeatmapProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  
  const daysInMonth = getDaysInMonth(year, month);
  const offset = getFirstDayOfMonth(year, month);
  
  const today = getTodayDate();
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const getColorForRate = (rate: number | undefined) => {
    if (rate === undefined) return 'bg-gray-900';
    if (rate >= 100) return 'bg-green-500';
    if (rate >= 75) return 'bg-green-500/75';
    if (rate >= 50) return 'bg-green-500/50';
    if (rate >= 25) return 'bg-green-500/25';
    if (rate > 0) return 'bg-green-500/10';
    return 'bg-gray-800';
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    const now = new Date();
    if (year < now.getFullYear() || (year === now.getFullYear() && month < now.getMonth())) {
      setCurrentDate(new Date(year, month + 1, 1));
    }
  };

  const canGoNext = year < new Date().getFullYear() || 
    (year === new Date().getFullYear() && month < new Date().getMonth());

  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  // Create array of days with padding
  const days: (Date | null)[] = [];
  for (let i = 0; i < offset; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(new Date(year, month, i));
  }

  return (
    <div className="card">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wide">
          Monthly Activity
        </h3>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrevMonth}
            className="p-1 text-gray-500 hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <span className="text-white text-sm min-w-[100px] text-center">
            {monthName}
          </span>
          <button
            onClick={handleNextMonth}
            className={`p-1 transition-colors ${
              canGoNext ? 'text-gray-500 hover:text-white' : 'text-gray-700 cursor-not-allowed'
            }`}
            disabled={!canGoNext}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Week day headers */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {weekDays.map((day) => (
          <div key={day} className="text-xs text-gray-500 text-center py-1">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => {
          if (!day) {
            return <div key={`empty-${index}`} className="aspect-square" />;
          }

          const dateStr = formatDateToString(day);
          const rate = completionData[dateStr];
          const isToday = dateStr === today;
          const isFuture = dateStr > today;

          const dayNumber = day.getDate();
          const shortDate = day.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

          return (
            <div
              key={dateStr}
              className={`aspect-square rounded-sm flex items-center justify-center text-xs transition-colors ${
                isFuture 
                  ? 'bg-gray-900 text-gray-700' 
                  : getColorForRate(rate)
              } ${isToday ? 'ring-1 ring-white' : ''}`}
              title={`${shortDate}: ${rate !== undefined ? `${Math.round(rate)}%` : 'No data'}`}
            >
              <span className={rate !== undefined && rate >= 50 ? 'text-black' : 'text-gray-400'}>
                {dayNumber}
              </span>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-end gap-2 mt-4 text-xs text-gray-500">
        <span>Less</span>
        <div className="flex gap-1">
          <div className="w-3 h-3 rounded-sm bg-gray-800" />
          <div className="w-3 h-3 rounded-sm bg-green-500/25" />
          <div className="w-3 h-3 rounded-sm bg-green-500/50" />
          <div className="w-3 h-3 rounded-sm bg-green-500/75" />
          <div className="w-3 h-3 rounded-sm bg-green-500" />
        </div>
        <span>More</span>
      </div>
    </div>
  );
}
