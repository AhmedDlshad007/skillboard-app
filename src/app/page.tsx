'use client';

import { useEffect, useState } from 'react';
import { Skill } from '@/lib/types';
import { getAllSkills, deleteSkill, getDeletedSkill, restoreSkill } from '@/lib/storage';
import { 
  calculateAverageProgress, 
  groupByCategory, 
  getHighestSkill, 
  getCompletedSkills,
  getUniqueCategories,
  searchAndFilterSkills
} from '@/lib/utils';
import StatsCard from '@/components/StatsCard';
import CategorySection from '@/components/CategorySection';
import ProgressChart from '@/components/ProgressChart';
import DeleteConfirmModal from '@/components/DeleteConfirmModal';
import SearchFilter from '@/components/SearchFilter';
import SkeletonLoader from '@/components/SkeletonLoader';
import { useToast } from '@/components/ToastContainer';
import { BookOpen, TrendingUp, Award, Target, Plus } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [filteredSkills, setFilteredSkills] = useState<Skill[]>([]);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [skillToDelete, setSkillToDelete] = useState<Skill | null>(null);
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();
  
  // Search and filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [minProgress, setMinProgress] = useState(0);
  const [maxProgress, setMaxProgress] = useState(100);
  const [sortBy, setSortBy] = useState('name');

  // Load skills on mount
  useEffect(() => {
    setMounted(true);
    loadSkills();
    // Simulate loading delay for UX
    setTimeout(() => setLoading(false), 300);
  }, []);

  // Apply filters whenever search/filter criteria change
  useEffect(() => {
    if (skills.length > 0) {
      const filtered = searchAndFilterSkills(skills, {
        searchQuery,
        category: selectedCategory,
        minProgress,
        maxProgress,
        sortBy,
      });
      setFilteredSkills(filtered);
    } else {
      setFilteredSkills([]);
    }
  }, [skills, searchQuery, selectedCategory, minProgress, maxProgress, sortBy]);

  const loadSkills = () => {
    const allSkills = getAllSkills();
    setSkills(allSkills);
  };

  const handleDeleteClick = (id: string) => {
    const skill = skills.find((s) => s.id === id);
    if (skill) {
      setSkillToDelete(skill);
      setDeleteModalOpen(true);
    }
  };

  const handleConfirmDelete = () => {
    if (skillToDelete) {
      const deletedSkill = getDeletedSkill(skillToDelete.id);
      const success = deleteSkill(skillToDelete.id);
      
      if (success && deletedSkill) {
        loadSkills();
        showToast(`"${skillToDelete.name}" deleted successfully`, 'success');
        
        // Show undo option
        const undoTimeout = setTimeout(() => {
          // After 5 seconds, undo is no longer available
        }, 5000);
        
        // Provide immediate undo functionality
        const handleUndo = () => {
          clearTimeout(undoTimeout);
          if (restoreSkill(deletedSkill)) {
            loadSkills();
            showToast(`"${deletedSkill.name}" restored`, 'success');
          }
        };
        
        // Store undo handler temporarily (in real app, would use state)
        (globalThis as typeof globalThis & { _undoDelete?: () => void })._undoDelete = handleUndo;
      } else {
        showToast('Failed to delete skill', 'error');
      }
      
      setDeleteModalOpen(false);
      setSkillToDelete(null);
    }
  };

  const handleCancelDelete = () => {
    setDeleteModalOpen(false);
    setSkillToDelete(null);
  };

  const handleProgressRangeChange = (min: number, max: number) => {
    setMinProgress(min);
    setMaxProgress(max);
  };

  // Prevent hydration issues
  if (!mounted) {
    return null;
  }

  // Show loading state
  if (loading) {
    return (
      <div className="space-y-6 sm:space-y-8">
        <div>
          <div className="h-10 bg-border rounded skeleton w-48 mb-2" />
          <div className="h-5 bg-border rounded skeleton w-64" />
        </div>
        <SkeletonLoader type="stats" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <SkeletonLoader type="chart" />
          <SkeletonLoader type="chart" />
        </div>
        <SkeletonLoader type="card" count={3} />
      </div>
    );
  }

  // Calculate stats from all skills (not filtered)
  const totalSkills = skills.length;
  const averageProgress = calculateAverageProgress(skills);
  const highestSkill = getHighestSkill(skills);
  const completedSkills = getCompletedSkills(skills, 90);
  const groupedByCategory = groupByCategory(filteredSkills);
  const categories = getUniqueCategories(skills);

  // Empty state
  if (totalSkills === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
        <div className="text-center max-w-md">
          <div className="mb-6 flex justify-center animate-bounce-in-down">
            <div className="p-6 bg-primary/10 rounded-full animate-neon-pulse">
              <BookOpen className="h-16 w-16 text-primary animate-heartbeat" />
            </div>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-3 animate-zoom-in-rotate stagger-1">Welcome to SkillBoard!</h1>
          <p className="text-muted mb-8 text-sm sm:text-base animate-fade-in-up stagger-2">
            Start tracking your learning journey by adding your first skill. Monitor your progress 
            and watch yourself grow!
          </p>
          <div className="animate-rubber-band stagger-3">
            <Link
              href="/add-skill"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-accent transition-colors font-medium btn-primary hover-tada animate-rainbow-border"
            >
              <Plus className="h-5 w-5" />
              Add Your First Skill
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Page Header */}
      <div className="animate-bounce-in-down">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2 hover-rubber-band">Dashboard</h1>
        <p className="text-muted text-sm sm:text-base">Track your skills and monitor your progress</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="animate-zoom-in-rotate stagger-1 hover-tada">
          <StatsCard
            icon={<BookOpen className="h-6 w-6" />}
            label="Total Skills"
            value={totalSkills}
          />
        </div>
        <div className="animate-zoom-in-rotate stagger-2 hover-tada">
          <StatsCard
            icon={<TrendingUp className="h-6 w-6" />}
            label="Average Progress"
            value={`${averageProgress}%`}
          />
        </div>
        <div className="animate-zoom-in-rotate stagger-3 hover-tada">
          <StatsCard
            icon={<Award className="h-6 w-6" />}
            label="Highest Skill"
            value={highestSkill ? `${highestSkill.level}%` : 'N/A'}
            subtext={highestSkill?.name}
          />
        </div>
        <div className="animate-zoom-in-rotate stagger-4 hover-tada">
          <StatsCard
            icon={<Target className="h-6 w-6" />}
            label="Completed Skills"
            value={completedSkills.length}
            subtext="≥90% progress"
          />
        </div>
      </div>

      {/* Search and Filter */}
      <div className="animate-light-speed-in stagger-5">
        <SearchFilter
          onSearchChange={setSearchQuery}
          onCategoryChange={setSelectedCategory}
          onProgressRangeChange={handleProgressRangeChange}
          onSortChange={setSortBy}
          categories={categories}
          searchValue={searchQuery}
          selectedCategory={selectedCategory}
          sortValue={sortBy}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <div className="animate-roll-in stagger-1 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-primary/20">
          <ProgressChart skills={skills} type="pie" />
        </div>
        <div className="animate-roll-in stagger-2 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-primary/20">
          <ProgressChart skills={skills} type="bar" />
        </div>
      </div>

      {/* Filtered Results Info */}
      {filteredSkills.length !== skills.length && (
        <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 text-sm animate-fade-in-down">
          <p className="text-foreground">
            Showing <span className="font-semibold">{filteredSkills.length}</span> of{' '}
            <span className="font-semibold">{skills.length}</span> skills
          </p>
        </div>
      )}

      {/* Category Sections */}
      {filteredSkills.length > 0 ? (
        <div className="space-y-6 sm:space-y-8">
          {Object.entries(groupedByCategory).map(([category, categorySkills], index) => (
            <div key={category} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <CategorySection
                category={category}
                skills={categorySkills}
                onDelete={handleDeleteClick}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-card rounded-lg shadow-card p-12 text-center border border-border animate-scale-in">
          <p className="text-muted text-lg mb-2">No skills match your filters</p>
          <p className="text-muted text-sm">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        skillName={skillToDelete?.name || ''}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
}
