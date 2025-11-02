// TypeScript interfaces for SkillBoard application

export interface Skill {
  id: string;
  name: string;
  category: string;
  level: number; // 0-100
  description: string;
  start_date: string;
  goal_date: string | null;
  resources: string[];
  created_at: string;
  updated_at: string;
}

export interface CategoryStats {
  category: string;
  count: number;
  averageProgress: number;
}

export interface Profile {
  name: string;
  bio: string;
}

export interface Settings {
  theme: 'light' | 'dark';
  defaultCategory: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface StorageData {
  skills: Skill[];
  profile: Profile;
  settings: Settings;
}
