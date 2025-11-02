'use client';

import { ReactNode } from 'react';

interface StatsCardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  subtext?: string;
}

const StatsCard = ({ icon, label, value, subtext }: StatsCardProps) => {
  return (
    <div className="bg-card rounded-lg shadow-sm p-6 border border-border hover:shadow-md transition-shadow duration-200 dark:hover:shadow-[0_8px_16px_rgba(139,92,246,0.15)] card-hover group">
      <div className="flex items-center gap-4">
        {/* Icon */}
        <div className="p-3 bg-primary/10 rounded-lg dark:bg-primary/20 group-hover:bg-primary group-hover:scale-125 transition-all duration-500 group-hover:animate-tada">
          <div className="text-primary group-hover:text-white transition-colors">
            {icon}
          </div>
        </div>
        
        {/* Content */}
        <div className="flex-1">
          <p className="text-sm text-muted font-medium mb-1 group-hover:text-primary transition-colors">{label}</p>
          <p className="text-2xl font-bold text-foreground group-hover:scale-110 inline-block transition-transform">{value}</p>
          {subtext && (
            <p className="text-xs text-muted mt-1">{subtext}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
