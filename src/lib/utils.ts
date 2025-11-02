// Utility functions for SkillBoard application

import { Skill, CategoryStats } from './types';
import { format, parseISO } from 'date-fns';

// Generate UUID v4
export const generateId = (): string => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replaceAll(/[xy]/g, (c) => {
    const r = Math.trunc(Math.random() * 16);
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

// Calculate average progress across all skills
export const calculateAverageProgress = (skills: Skill[]): number => {
  if (skills.length === 0) return 0;
  
  const total = skills.reduce((sum, skill) => sum + skill.level, 0);
  return Math.round(total / skills.length);
};

// Group skills by category
export const groupByCategory = (skills: Skill[]): Record<string, Skill[]> => {
  return skills.reduce((acc, skill) => {
    const category = skill.category || 'General';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);
};

// Get statistics per category
export const getCategoryStats = (skills: Skill[]): CategoryStats[] => {
  const grouped = groupByCategory(skills);
  
  return Object.entries(grouped).map(([category, categorySkills]) => {
    const averageProgress = calculateAverageProgress(categorySkills);
    return {
      category,
      count: categorySkills.length,
      averageProgress,
    };
  });
};

// Format date for display
export const formatDate = (dateString: string | null): string => {
  if (!dateString) return 'Not set';
  
  try {
    const date = parseISO(dateString);
    return format(date, 'MMM d, yyyy');
  } catch (error) {
    console.error('Error formatting date:', error);
    return 'Invalid date';
  }
};

// Format date for input field (YYYY-MM-DD)
export const formatDateForInput = (dateString: string | null): string => {
  if (!dateString) return '';
  
  try {
    const date = parseISO(dateString);
    return format(date, 'yyyy-MM-dd');
  } catch (error) {
    console.error('Error formatting date for input:', error);
    return '';
  }
};

// Validate skill data
export const validateSkill = (skill: Partial<Skill>): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (!skill.name || skill.name.trim() === '') {
    errors.push('Skill name is required');
  }
  
  if (skill.level !== undefined && (skill.level < 0 || skill.level > 100)) {
    errors.push('Level must be between 0 and 100');
  }
  
  if (skill.name && skill.name.length > 100) {
    errors.push('Skill name must be less than 100 characters');
  }
  
  if (skill.description && skill.description.length > 500) {
    errors.push('Description must be less than 500 characters');
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
};

// Get highest skill
export const getHighestSkill = (skills: Skill[]): Skill | null => {
  if (skills.length === 0) return null;
  
  return skills.reduce((highest, skill) => {
    return skill.level > highest.level ? skill : highest;
  }, skills[0]);
};

// Get completed skills (level >= 90)
export const getCompletedSkills = (skills: Skill[], threshold: number = 90): Skill[] => {
  return skills.filter((skill) => skill.level >= threshold);
};

// Count skills by level ranges
export const getSkillsByLevelRange = (skills: Skill[]): Record<string, number> => {
  return {
    beginner: skills.filter((s) => s.level < 30).length,
    intermediate: skills.filter((s) => s.level >= 30 && s.level < 70).length,
    advanced: skills.filter((s) => s.level >= 70 && s.level < 90).length,
    expert: skills.filter((s) => s.level >= 90).length,
  };
};

// Truncate text to specified length
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

// Sort skills by different criteria
export const sortSkills = (
  skills: Skill[],
  sortBy: 'name' | 'level' | 'date' | 'category',
  order: 'asc' | 'desc' = 'asc'
): Skill[] => {
  const sorted = [...skills].sort((a, b) => {
    let comparison = 0;
    
    switch (sortBy) {
      case 'name':
        comparison = a.name.localeCompare(b.name);
        break;
      case 'level':
        comparison = a.level - b.level;
        break;
      case 'date':
        comparison = new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
        break;
      case 'category':
        comparison = a.category.localeCompare(b.category);
        break;
    }
    
    return order === 'asc' ? comparison : -comparison;
  });
  
  return sorted;
};

// Filter skills by search query
export const filterSkills = (skills: Skill[], searchQuery: string): Skill[] => {
  if (!searchQuery.trim()) return skills;
  
  const query = searchQuery.toLowerCase();
  
  return skills.filter(
    (skill) =>
      skill.name.toLowerCase().includes(query) ||
      skill.category.toLowerCase().includes(query) ||
      skill.description.toLowerCase().includes(query)
  );
};

// Get unique categories from skills
export const getUniqueCategories = (skills: Skill[]): string[] => {
  const categories = skills.map((skill) => skill.category);
  return Array.from(new Set(categories)).sort((a, b) => a.localeCompare(b));
};

// Calculate completion percentage for a specific category
export const getCategoryCompletion = (skills: Skill[], category: string): number => {
  const categorySkills = skills.filter((s) => s.category === category);
  return calculateAverageProgress(categorySkills);
};

// Get skills started in the current month
export const getSkillsStartedThisMonth = (skills: Skill[]): number => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  
  return skills.filter((skill) => {
    const startDate = parseISO(skill.start_date);
    return (
      startDate.getMonth() === currentMonth &&
      startDate.getFullYear() === currentYear
    );
  }).length;
};

// Advanced search with multiple filters
export const searchAndFilterSkills = (
  skills: Skill[],
  options: {
    searchQuery?: string;
    category?: string;
    minProgress?: number;
    maxProgress?: number;
    sortBy?: string;
  }
): Skill[] => {
  let filtered = [...skills];

  // Search filter
  if (options.searchQuery?.trim()) {
    filtered = filterSkills(filtered, options.searchQuery);
  }

  // Category filter
  if (options.category && options.category !== 'all') {
    filtered = filtered.filter((skill) => skill.category === options.category);
  }

  // Progress range filter
  if (options.minProgress !== undefined || options.maxProgress !== undefined) {
    const min = options.minProgress ?? 0;
    const max = options.maxProgress ?? 100;
    filtered = filtered.filter((skill) => skill.level >= min && skill.level <= max);
  }

  // Sort
  if (options.sortBy) {
    switch (options.sortBy) {
      case 'name':
        filtered = sortSkills(filtered, 'name', 'asc');
        break;
      case 'name-desc':
        filtered = sortSkills(filtered, 'name', 'desc');
        break;
      case 'progress':
        filtered = sortSkills(filtered, 'level', 'asc');
        break;
      case 'progress-desc':
        filtered = sortSkills(filtered, 'level', 'desc');
        break;
      case 'date':
        filtered = sortSkills(filtered, 'date', 'asc');
        break;
      case 'date-desc':
        filtered = sortSkills(filtered, 'date', 'desc');
        break;
      default:
        filtered = sortSkills(filtered, 'name', 'asc');
    }
  }

  return filtered;
};
