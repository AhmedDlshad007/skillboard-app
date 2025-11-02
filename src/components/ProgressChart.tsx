'use client';

import { Skill } from '@/lib/types';
import { getCategoryStats } from '@/lib/utils';
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import { useMemo } from 'react';

// Register ChartJS components
ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface ProgressChartProps {
  skills: Skill[];
  type?: 'pie' | 'bar';
}

const CHART_COLORS = [
  '#3B82F6', // Primary Blue
  '#60A5FA', // Secondary Blue
  '#2563EB', // Dark Blue
  '#93C5FD', // Light Blue
  '#1E40AF', // Darker Blue
  '#DBEAFE', // Lightest Blue
  '#7C3AED', // Purple
  '#EC4899', // Pink
  '#10B981', // Green
  '#F59E0B', // Orange
];

const ProgressChart = ({ skills, type = 'pie' }: ProgressChartProps) => {
  const categoryStats = useMemo(() => getCategoryStats(skills), [skills]);

  const chartData = useMemo(() => {
    const labels = categoryStats.map((stat) => stat.category);
    const data = categoryStats.map((stat) => stat.averageProgress);
    const backgroundColor = CHART_COLORS.slice(0, categoryStats.length);

    return {
      labels,
      datasets: [
        {
          label: type === 'pie' ? 'Skills by Category' : 'Average Progress (%)',
          data,
          backgroundColor,
          borderColor: '#FFFFFF',
          borderWidth: 2,
        },
      ],
    };
  }, [categoryStats, type]);

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          padding: 15,
          font: {
            size: 12,
            family: 'Inter, sans-serif',
          },
          usePointStyle: true,
          pointStyle: 'circle',
        },
      },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            const label = context.label || '';
            const value = context.parsed || 0;
            const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${label}: ${value.toFixed(0)}% (${percentage}% of total)`;
          },
        },
      },
    },
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: true,
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: function (value: any) {
            return value + '%';
          },
        },
        grid: {
          color: '#E2E8F0',
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            return `Average Progress: ${context.parsed.y.toFixed(0)}%`;
          },
        },
      },
    },
  };

  if (skills.length === 0) {
    return (
      <div className="bg-card rounded-lg shadow-sm p-12 text-center border-2 border-dashed border-border">
        <p className="text-muted">No data to display yet. Add some skills to see your progress!</p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg shadow-sm p-6">
      <h3 className="text-lg font-bold text-foreground mb-4">
        {type === 'pie' ? 'Progress by Category' : 'Average Progress per Category'}
      </h3>
      <div className="w-full" style={{ maxHeight: '400px' }}>
        {type === 'pie' ? (
          <Pie data={chartData} options={pieOptions} />
        ) : (
          <Bar data={chartData} options={barOptions} />
        )}
      </div>
    </div>
  );
};

export default ProgressChart;
