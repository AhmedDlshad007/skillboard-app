'use client';

import { Skill } from '@/lib/types';
import SkillCard from './SkillCard';
import { Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface CategorySectionProps {
  category: string;
  skills: Skill[];
  onDelete: (id: string) => void;
}

const CategorySection = ({ category, skills, onDelete }: CategorySectionProps) => {
  const router = useRouter();

  const handleAddSkill = () => {
    router.push(`/add-skill?category=${encodeURIComponent(category)}`);
  };

  return (
    <section className="mb-6 sm:mb-8">
      {/* Category Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-3 sm:gap-0">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground">{category}</h2>
          <p className="text-xs sm:text-sm text-muted mt-1">
            {skills.length} {skills.length === 1 ? 'skill' : 'skills'}
          </p>
        </div>
        <button
          onClick={handleAddSkill}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-white rounded-lg hover:bg-accent transition-fast text-sm font-medium btn-primary min-h-[44px] sm:min-h-0 touch-manipulation"
        >
          <Plus className="h-4 w-4" />
          Add Skill
        </button>
      </div>

      {/* Skills Grid */}
      {skills.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {skills.map((skill) => (
            <SkillCard key={skill.id} skill={skill} onDelete={onDelete} />
          ))}
        </div>
      ) : (
        <div className="bg-card rounded-lg shadow-card p-8 sm:p-12 text-center border-2 border-dashed border-border">
          <p className="text-muted text-sm">No skills in this category yet.</p>
          <button
            onClick={handleAddSkill}
            className="mt-4 text-primary hover:text-accent font-medium text-sm"
          >
            Add your first skill →
          </button>
        </div>
      )}
    </section>
  );
};

export default CategorySection;
