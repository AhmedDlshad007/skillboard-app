'use client';

import { useState, FormEvent } from 'react';
import { Skill } from '@/lib/types';
import { validateSkill } from '@/lib/utils';
import { X, Plus } from 'lucide-react';

interface AddSkillFormProps {
  initialData?: Skill | null;
  onSubmit: (data: Omit<Skill, 'id' | 'created_at' | 'updated_at'>) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
}

const CATEGORIES = [
  'Programming',
  'Design',
  'Communication',
  'Personal Development',
  'Languages',
  'Business',
  'Marketing',
  'Data Science',
  'Other',
];

const AddSkillForm = ({ initialData, onSubmit, onCancel, isSubmitting = false }: AddSkillFormProps) => {
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    category: initialData?.category || 'Programming',
    level: initialData?.level || 0,
    description: initialData?.description || '',
    start_date: initialData?.start_date || new Date().toISOString().split('T')[0],
    goal_date: initialData?.goal_date || '',
    resources: initialData?.resources || [],
  });

  const [newResource, setNewResource] = useState('');
  const [errors, setErrors] = useState<string[]>([]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // Validate
    const validation = validateSkill({
      ...formData,
      goal_date: formData.goal_date || null,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    // Submit
    onSubmit({
      ...formData,
      goal_date: formData.goal_date || null,
    });
  };

  const handleAddResource = () => {
    if (newResource.trim()) {
      setFormData({
        ...formData,
        resources: [...formData.resources, newResource.trim()],
      });
      setNewResource('');
    }
  };

  const handleRemoveResource = (index: number) => {
    setFormData({
      ...formData,
      resources: formData.resources.filter((_, i) => i !== index),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-card rounded-lg shadow-card p-4 sm:p-6 space-y-4 sm:space-y-6">
      {/* Error Messages */}
      {errors.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-red-800 mb-2">Please fix the following errors:</h4>
          <ul className="list-disc list-inside space-y-1">
            {errors.map((error) => (
              <li key={error} className="text-sm text-red-700">{error}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Skill Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
          Skill Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-4 py-2 bg-card text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="e.g., JavaScript, UI Design, Public Speaking"
          required
          autoFocus
        />
      </div>

      {/* Category */}
      <div>
        <label htmlFor="category" className="block text-sm font-medium text-foreground mb-2">
          Category
        </label>
        <select
          id="category"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          className="w-full px-4 py-2 bg-card text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat} className="bg-card text-foreground">
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Level Slider */}
      <div>
        <label htmlFor="level" className="block text-sm font-medium text-foreground mb-2">
          Skill Level: <span className="text-primary font-bold">{formData.level}%</span>
        </label>
        <input
          type="range"
          id="level"
          min="0"
          max="100"
          step="5"
          value={formData.level}
          onChange={(e) => setFormData({ ...formData, level: Number.parseInt(e.target.value, 10) })}
          className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-primary"
        />
        <div className="flex justify-between text-xs text-muted mt-1">
          <span>Beginner</span>
          <span>Intermediate</span>
          <span>Advanced</span>
          <span>Expert</span>
        </div>
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-foreground mb-2">
          Description
        </label>
        <textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="w-full px-4 py-2 bg-card text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          placeholder="What are you learning? What are your goals?"
          rows={4}
          maxLength={500}
        />
        <p className="text-xs text-muted mt-1">{formData.description.length}/500 characters</p>
      </div>

      {/* Dates */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="start_date" className="block text-sm font-medium text-foreground mb-2">
            Start Date
          </label>
          <input
            type="date"
            id="start_date"
            value={formData.start_date}
            onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
            className="w-full px-4 py-2 bg-card text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <div>
          <label htmlFor="goal_date" className="block text-sm font-medium text-foreground mb-2">
            Goal Date (Optional)
          </label>
          <input
            type="date"
            id="goal_date"
            value={formData.goal_date}
            onChange={(e) => setFormData({ ...formData, goal_date: e.target.value })}
            className="w-full px-4 py-2 bg-card text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {/* Resources */}
      <div>
        <label htmlFor="resources" className="block text-sm font-medium text-foreground mb-2">
          Resources (Links or Notes)
        </label>
        
        {/* Existing Resources */}
        {formData.resources.length > 0 && (
          <div className="space-y-2 mb-3">
            {formData.resources.map((resource) => (
              <div key={resource} className="flex items-center gap-2 bg-background p-2 rounded-lg">
                <span className="flex-1 text-sm text-foreground truncate">{resource}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveResource(formData.resources.indexOf(resource))}
                  className="p-1 text-muted hover:text-red-500 transition-colors"
                  aria-label="Remove resource"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Add Resource */}
        <div className="flex gap-2">
          <input
            type="text"
            id="resources"
            value={newResource}
            onChange={(e) => setNewResource(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddResource();
              }
            }}
            className="flex-1 px-4 py-2 bg-card text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Add a link or note..."
          />
          <button
            type="button"
            onClick={handleAddResource}
            className="px-4 py-2 bg-secondary text-white rounded-lg hover:bg-primary transition-colors flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Add
          </button>
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4 border-t border-border">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 px-6 py-3 bg-primary text-white rounded-lg hover:bg-accent transition-fast font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-h-[44px] sm:min-h-0 touch-manipulation btn-primary hover-tada animate-neon-pulse"
        >
          {isSubmitting ? (
            <>
              <div className="spinner h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            <span>{initialData ? 'Update Skill' : 'Add Skill'}</span>
          )}
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="px-6 py-3 bg-card text-foreground border border-border rounded-lg hover:bg-border hover:border-muted transition-fast font-medium disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px] sm:min-h-0 touch-manipulation hover-wiggle"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default AddSkillForm;
