// LocalStorage manager for SkillBoard application

import { Skill, StorageData, Profile, Settings } from './types';
import { generateId } from './utils';

const STORAGE_KEY = 'skillboard_data';
const STORAGE_VERSION = '1.0.0';

// Default data structure
const getDefaultData = (): StorageData => ({
  skills: [],
  profile: {
    name: 'Your Name',
    bio: 'Passionate learner tracking skills and progress',
  },
  settings: {
    theme: 'light',
    defaultCategory: 'General',
  },
});

// Get all data from localStorage
const getData = (): StorageData => {
  try {
    if (globalThis.window === undefined) {
      return getDefaultData();
    }
    
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return getDefaultData();
    }
    
    const parsed = JSON.parse(stored);
    return {
      ...getDefaultData(),
      ...parsed,
    };
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return getDefaultData();
  }
};

// Save data to localStorage
const saveData = (data: StorageData): void => {
  try {
    if (globalThis.window === undefined) return;
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
    throw new Error('Failed to save data');
  }
};

// Get all skills
export const getAllSkills = (): Skill[] => {
  const data = getData();
  return data.skills;
};

// Get skill by ID
export const getSkillById = (id: string): Skill | null => {
  const data = getData();
  const skill = data.skills.find((s) => s.id === id);
  return skill || null;
};

// Add new skill
export const addSkill = (skillData: Omit<Skill, 'id' | 'created_at' | 'updated_at'>): Skill => {
  const data = getData();
  
  const newSkill: Skill = {
    ...skillData,
    id: generateId(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  
  data.skills.push(newSkill);
  saveData(data);
  
  return newSkill;
};

// Update existing skill
export const updateSkill = (id: string, updates: Partial<Omit<Skill, 'id' | 'created_at'>>): Skill | null => {
  const data = getData();
  const skillIndex = data.skills.findIndex((s) => s.id === id);
  
  if (skillIndex === -1) {
    return null;
  }
  
  data.skills[skillIndex] = {
    ...data.skills[skillIndex],
    ...updates,
    updated_at: new Date().toISOString(),
  };
  
  saveData(data);
  return data.skills[skillIndex];
};

// Delete skill
export const deleteSkill = (id: string): boolean => {
  const data = getData();
  const initialLength = data.skills.length;
  
  data.skills = data.skills.filter((s) => s.id !== id);
  
  if (data.skills.length === initialLength) {
    return false; // Skill not found
  }
  
  saveData(data);
  return true;
};

// Get deleted skill for undo (before actual deletion)
export const getDeletedSkill = (id: string): Skill | null => {
  const data = getData();
  return data.skills.find((s) => s.id === id) || null;
};

// Restore a skill (for undo functionality)
export const restoreSkill = (skill: Skill): boolean => {
  try {
    const data = getData();
    // Check if skill already exists
    if (data.skills.some((s) => s.id === skill.id)) {
      return false;
    }
    data.skills.push(skill);
    saveData(data);
    return true;
  } catch (error) {
    console.error('Error restoring skill:', error);
    return false;
  }
};

// Export all data as JSON string
export const exportData = (): string => {
  const data = getData();
  return JSON.stringify(data, null, 2);
};

// Import data from JSON string
export const importData = (jsonString: string, merge: boolean = false): boolean => {
  try {
    const imported = JSON.parse(jsonString) as Partial<StorageData>;
    
    // Validate structure
    if (!imported.skills || !Array.isArray(imported.skills)) {
      throw new Error('Invalid data structure: skills array not found');
    }
    
    const currentData = merge ? getData() : getDefaultData();
    
    const newData: StorageData = {
      skills: merge 
        ? [...currentData.skills, ...imported.skills]
        : imported.skills,
      profile: imported.profile || currentData.profile,
      settings: imported.settings || currentData.settings,
    };
    
    saveData(newData);
    return true;
  } catch (error) {
    console.error('Error importing data:', error);
    return false;
  }
};

// Clear all data
export const clearAllData = (): void => {
  if (globalThis.window === undefined) return;
  
  localStorage.removeItem(STORAGE_KEY);
};

// Get profile
export const getProfile = (): Profile => {
  const data = getData();
  return data.profile;
};

// Update profile
export const updateProfile = (updates: Partial<Profile>): Profile => {
  const data = getData();
  data.profile = {
    ...data.profile,
    ...updates,
  };
  saveData(data);
  return data.profile;
};

// Get settings
export const getSettings = (): Settings => {
  const data = getData();
  return data.settings;
};

// Update settings
export const updateSettings = (updates: Partial<Settings>): Settings => {
  const data = getData();
  data.settings = {
    ...data.settings,
    ...updates,
  };
  saveData(data);
  return data.settings;
};
