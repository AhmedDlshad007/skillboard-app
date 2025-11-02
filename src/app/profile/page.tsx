'use client';

import { useEffect, useState } from 'react';
import { Skill, Achievement, Profile } from '@/lib/types';
import { 
  getAllSkills, 
  getProfile, 
  updateProfile, 
  exportData, 
  importData, 
  clearAllData 
} from '@/lib/storage';
import { 
  getUniqueCategories, 
  getCompletedSkills,
  getSkillsStartedThisMonth 
} from '@/lib/utils';
import StatsCard from '@/components/StatsCard';
import ImportModal from '@/components/ImportModal';
import { useToast } from '@/components/ToastContainer';
import { 
  User, 
  Award, 
  FolderOpen, 
  TrendingUp, 
  Calendar,
  Download,
  Upload,
  Trash2,
  Edit2,
  Check,
  X
} from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [profile, setProfile] = useState<Profile>({ name: '', bio: '' });
  const [editingProfile, setEditingProfile] = useState(false);
  const [editedProfile, setEditedProfile] = useState<Profile>({ name: '', bio: '' });
  const [mounted, setMounted] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const { showToast } = useToast();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    loadData();
  }, []);

  const loadData = () => {
    const allSkills = getAllSkills();
    const userProfile = getProfile();
    setSkills(allSkills);
    setProfile(userProfile);
    setEditedProfile(userProfile);
  };

  const handleSaveProfile = () => {
    updateProfile(editedProfile);
    setProfile(editedProfile);
    setEditingProfile(false);
    showToast('Profile updated successfully!', 'success');
  };

  const handleCancelEdit = () => {
    setEditedProfile(profile);
    setEditingProfile(false);
  };

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `skillboard-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Data exported successfully!', 'success');
  };

  const handleImportFile = async (file: File, merge: boolean): Promise<boolean> => {
    try {
      const content = await file.text();
      const success = importData(content, merge);
      if (success) {
        loadData();
        const mode = merge ? 'merged' : 'imported';
        showToast(`Data ${mode} successfully!`, 'success');
        return true;
      } else {
        showToast('Failed to import data. Please check the file format.', 'error');
        return false;
      }
    } catch (error) {
      console.error('Error importing file:', error);
      showToast('Failed to read the file.', 'error');
      return false;
    }
  };

  const handleClearAll = () => {
    clearAllData();
    loadData();
    setShowClearConfirm(false);
    showToast('All data cleared successfully.', 'info');
    router.push('/');
  };

  // Prevent hydration issues
  if (!mounted) {
    return null;
  }

  // Calculate statistics
  const totalSkills = skills.length;
  const categoriesCount = getUniqueCategories(skills).length;
  const completedSkills = getCompletedSkills(skills, 100);
  const completionRate = totalSkills > 0 
    ? Math.round((completedSkills.length / totalSkills) * 100) 
    : 0;
  const skillsThisMonth = getSkillsStartedThisMonth(skills);

  // Calculate achievements
  const achievements: Achievement[] = [
    {
      id: 'first-skill',
      title: 'First Step',
      description: 'Added your first skill',
      icon: '🎯',
      unlocked: totalSkills >= 1,
    },
    {
      id: 'getting-started',
      title: 'Getting Started',
      description: 'Added 5 skills',
      icon: '🚀',
      unlocked: totalSkills >= 5,
    },
    {
      id: 'dedicated-learner',
      title: 'Dedicated Learner',
      description: 'Added 10 skills',
      icon: '📚',
      unlocked: totalSkills >= 10,
    },
    {
      id: 'progress-master',
      title: 'Progress Master',
      description: '3+ skills above 80%',
      icon: '⭐',
      unlocked: skills.filter(s => s.level >= 80).length >= 3,
    },
    {
      id: 'completionist',
      title: 'Completionist',
      description: '5+ skills at 100%',
      icon: '🏆',
      unlocked: completedSkills.length >= 5,
    },
    {
      id: 'category-expert',
      title: 'Category Expert',
      description: '5+ skills in one category',
      icon: '🎓',
      unlocked: (() => {
        const categoryGroups: Record<string, number> = {};
        for (const skill of skills) {
          categoryGroups[skill.category] = (categoryGroups[skill.category] || 0) + 1;
        }
        return Object.values(categoryGroups).some(count => count >= 5);
      })(),
    },
  ];

  const unlockedAchievements = achievements.filter(a => a.unlocked);

  return (
    <div className="space-y-6 sm:space-y-8 max-w-5xl mx-auto">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">Profile</h1>
        <p className="text-muted text-sm sm:text-base">Manage your profile and view your achievements</p>
      </div>

      {/* Profile Card */}
      <div className="bg-card rounded-lg shadow-card p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row items-start justify-between mb-4 gap-4">
          <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <div className="p-3 sm:p-4 bg-primary/10 rounded-full flex-shrink-0">
              <User className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              {editingProfile ? (
                <div className="space-y-2 w-full">
                  <input
                    type="text"
                    value={editedProfile.name}
                    onChange={(e) => setEditedProfile({ ...editedProfile, name: e.target.value })}
                    className="w-full px-3 py-1.5 sm:py-1 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-base sm:text-lg font-bold"
                    placeholder="Your Name"
                  />
                  <textarea
                    value={editedProfile.bio}
                    onChange={(e) => setEditedProfile({ ...editedProfile, bio: e.target.value })}
                    className="w-full px-3 py-1 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm resize-none"
                    placeholder="Your bio..."
                    rows={2}
                  />
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-foreground">{profile.name}</h2>
                  <p className="text-muted">{profile.bio}</p>
                </>
              )}
            </div>
          </div>
          
          {editingProfile ? (
            <div className="flex gap-2">
              <button
                onClick={handleSaveProfile}
                className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                aria-label="Save profile"
              >
                <Check className="h-5 w-5" />
              </button>
              <button
                onClick={handleCancelEdit}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                aria-label="Cancel editing"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setEditingProfile(true)}
              className="p-2 text-muted hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
              aria-label="Edit profile"
            >
              <Edit2 className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      {/* Summary Statistics */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-4">Summary Statistics</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            icon={<Award className="h-6 w-6" />}
            label="Total Skills"
            value={totalSkills}
          />
          <StatsCard
            icon={<FolderOpen className="h-6 w-6" />}
            label="Categories"
            value={categoriesCount}
          />
          <StatsCard
            icon={<TrendingUp className="h-6 w-6" />}
            label="Completion Rate"
            value={`${completionRate}%`}
          />
          <StatsCard
            icon={<Calendar className="h-6 w-6" />}
            label="Started This Month"
            value={skillsThisMonth}
          />
        </div>
      </div>

      {/* Achievements */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-4">
          Achievements ({unlockedAchievements.length}/{achievements.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`bg-card rounded-lg shadow-sm p-4 border-2 transition-all ${
                achievement.unlocked
                  ? 'border-primary bg-primary/5'
                  : 'border-border opacity-50'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="text-3xl">{achievement.icon}</div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground mb-1">{achievement.title}</h3>
                  <p className="text-sm text-muted">{achievement.description}</p>
                  {achievement.unlocked && (
                    <span className="inline-block mt-2 px-2 py-1 bg-primary/20 text-primary text-xs font-medium rounded">
                      Unlocked
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Data Management */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-4">Data Management</h2>
        <div className="bg-card rounded-lg shadow-sm p-6 space-y-4">
          {/* Export */}
          <div className="flex items-center justify-between pb-4 border-b border-border">
            <div>
              <h3 className="font-bold text-foreground mb-1">Export Data</h3>
              <p className="text-sm text-muted">Download all your skills and progress as JSON</p>
            </div>
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-accent transition-colors font-medium"
            >
              <Download className="h-4 w-4" />
              Export
            </button>
          </div>

          {/* Import */}
          <div className="flex items-center justify-between pb-4 border-b border-border">
            <div>
              <h3 className="font-bold text-foreground mb-1">Import Data</h3>
              <p className="text-sm text-muted">Restore from a backup file (merge or replace)</p>
            </div>
            <button
              onClick={() => setShowImportModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-secondary text-white rounded-lg hover:bg-primary transition-colors font-medium"
            >
              <Upload className="h-4 w-4" />
              Import
            </button>
          </div>

          {/* Clear All */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-red-600 mb-1">Clear All Data</h3>
              <p className="text-sm text-muted">Permanently delete all skills and reset to default</p>
            </div>
            {showClearConfirm ? (
              <div className="flex gap-2">
                <button
                  onClick={handleClearAll}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium"
                >
                  Confirm Delete
                </button>
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="px-4 py-2 bg-background text-foreground border border-border rounded-lg hover:bg-gray-100 transition-colors font-medium"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowClearConfirm(true)}
                className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 border border-red-200 rounded-lg hover:bg-red-100 transition-colors font-medium"
              >
                <Trash2 className="h-4 w-4" />
                Clear All
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Import Modal */}
      <ImportModal
        isOpen={showImportModal}
        onClose={() => setShowImportModal(false)}
        onImport={handleImportFile}
      />
    </div>
  );
}
