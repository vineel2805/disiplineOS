'use client';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  type TooltipItem,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler
);

interface WeeklyChartProps {
  data: {
    date: string;
    completionRate: number;
  }[];
}

export function WeeklyChart({ data }: WeeklyChartProps) {
  const chartData = {
    labels: data.map(d => {
      const date = new Date(d.date);
      return date.toLocaleDateString('en-US', { weekday: 'short' });
    }),
    datasets: [
      {
        label: 'Completion Rate',
        data: data.map(d => d.completionRate),
        borderColor: '#22c55e',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.3,
        pointBackgroundColor: '#22c55e',
        pointBorderColor: '#22c55e',
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#141414',
        borderColor: '#262626',
        borderWidth: 1,
        titleColor: '#fff',
        bodyColor: '#a1a1aa',
        padding: 12,
        displayColors: false,
        callbacks: {
          label: (context: TooltipItem<'line'>) => {
            const value = context.parsed.y ?? 0;
            return `${Math.round(value)}% completed`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#737373',
        },
      },
      y: {
        min: 0,
        max: 100,
        grid: {
          color: '#262626',
        },
        ticks: {
          color: '#737373',
          callback: (value: number | string) => `${value}%`,
        },
      },
    },
  };

  return (
    <div className="card">
      <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-4">
        Weekly Completion
      </h3>
      <div className="h-48">
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
}
