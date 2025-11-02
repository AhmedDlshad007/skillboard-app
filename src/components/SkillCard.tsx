'use client';

import { Skill } from '@/lib/types';
import { formatDate, truncateText } from '@/lib/utils';
import { Edit2, Trash2, Calendar } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface SkillCardProps {
  skill: Skill;
  onDelete: (id: string) => void;
}

const SkillCard = ({ skill, onDelete }: SkillCardProps) => {
  const router = useRouter();

  const handleEdit = () => {
    router.push(`/add-skill?id=${skill.id}`);
  };

  const handleDelete = () => {
    onDelete(skill.id);
  };

  return (
    <div className="bg-card rounded-lg shadow-card hover:shadow-card-hover transition-all duration-500 p-4 sm:p-6 card-hover group animate-scale-in hover-rubber-band">
      {/* Header */}
      <div className="flex justify-between items-start mb-3 gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="text-base sm:text-lg font-bold text-foreground mb-1.5 sm:mb-1 truncate transition-colors group-hover:text-primary group-hover:animate-wiggle">{skill.name}</h3>
          <span className="inline-block px-2.5 sm:px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:scale-110 group-hover:animate-jello">
            {skill.category}
          </span>
        </div>
        
        {/* Action buttons - visible on hover (desktop) or always visible (mobile) */}
        <div className="flex gap-1.5 sm:gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 flex-shrink-0">
          <button
            onClick={handleEdit}
            className="p-2 sm:p-2 text-muted hover:text-primary hover:bg-primary/10 rounded-lg transition-all duration-300 min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 flex items-center justify-center touch-manipulation hover:scale-125 hover:rotate-12 hover-tada"
            aria-label="Edit skill"
          >
            <Edit2 className="h-4 w-4" />
          </button>
          <button
            onClick={handleDelete}
            className="p-2 sm:p-2 text-muted hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-all duration-300 min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 flex items-center justify-center touch-manipulation hover:scale-125 hover:rotate-12 hover-shake"
            aria-label="Delete skill"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Description */}
      {skill.description && (
        <p className="text-xs sm:text-sm text-muted mb-3 sm:mb-4 line-clamp-2">
          {truncateText(skill.description, 100)}
        </p>
      )}

      {/* Progress Bar */}
      <div className="mb-3">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-medium text-muted">Progress</span>
          <span className="text-sm font-bold text-primary group-hover:animate-heartbeat">{skill.level}%</span>
        </div>
        <div className="w-full bg-border rounded-full h-2 overflow-hidden group-hover:h-3 transition-all duration-300">
          <div
            className="h-full bg-gradient-to-r from-secondary to-primary rounded-full progress-bar transition-all duration-300 dark:shadow-[0_0_10px_rgba(139,92,246,0.5)] group-hover:animate-neon-pulse"
            style={{ width: `${skill.level}%` }}
          />
        </div>
      </div>

      {/* Start Date */}
      <div className="flex items-center gap-2 text-xs text-muted">
        <Calendar className="h-3 w-3 flex-shrink-0" />
        <span className="truncate">Started: {formatDate(skill.start_date)}</span>
      </div>
    </div>
  );
};

export default SkillCard;
