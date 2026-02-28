'use client';

import { getScoreColor, getScoreLabel } from '@/utils/score';

interface ScoreDisplayProps {
  score: number;
  todayCompletion: number;
  weeklyCompletion: number;
  completedCount: number;
  totalCount: number;
}

export function ScoreDisplay({ 
  score, 
  todayCompletion, 
  weeklyCompletion,
  completedCount,
  totalCount 
}: ScoreDisplayProps) {
  const scoreColor = getScoreColor(score);
  const scoreLabel = getScoreLabel(score);

  return (
    <div className="card">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
        {/* Main Score */}
        <div className="text-center md:text-left">
          <p className="text-sm text-gray-400 uppercase tracking-wide mb-1">
            Discipline Score
          </p>
          <div className={`text-7xl md:text-8xl font-bold ${scoreColor}`}>
            {score}
          </div>
          <p className={`text-lg ${scoreColor} mt-1`}>{scoreLabel}</p>
        </div>

        {/* Stats Grid */}
        <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-4 w-full">
          {/* Today's Progress */}
          <div className="bg-dark-bg rounded-lg p-4">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
              Today
            </p>
            <p className="text-2xl font-semibold text-white">
              {Math.round(todayCompletion)}%
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {completedCount}/{totalCount} habits
            </p>
          </div>

          {/* Weekly Progress */}
          <div className="bg-dark-bg rounded-lg p-4">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
              This Week
            </p>
            <p className="text-2xl font-semibold text-white">
              {Math.round(weeklyCompletion)}%
            </p>
            <p className="text-xs text-gray-500 mt-1">completion rate</p>
          </div>

          {/* Score Breakdown */}
          <div className="bg-dark-bg rounded-lg p-4 col-span-2 md:col-span-1">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">
              Score Breakdown
            </p>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">Weekly (60%)</span>
                <span className="text-white">{Math.round(weeklyCompletion * 0.6)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Stability (30%)</span>
                <span className="text-white">{Math.round(score - Math.round(weeklyCompletion * 0.6) - Math.round(todayCompletion * 0.1))}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Today (10%)</span>
                <span className="text-white">{Math.round(todayCompletion * 0.1)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
