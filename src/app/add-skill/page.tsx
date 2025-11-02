'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Skill } from '@/lib/types';
import { getSkillById, addSkill, updateSkill } from '@/lib/storage';
import AddSkillForm from '@/components/AddSkillForm';
import SkeletonLoader from '@/components/SkeletonLoader';
import { useToast } from '@/components/ToastContainer';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

function AddSkillContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const skillId = searchParams.get('id');
  const prefilledCategory = searchParams.get('category');
  const { showToast } = useToast();

  const [skill, setSkill] = useState<Skill | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (skillId) {
      const existingSkill = getSkillById(skillId);
      setSkill(existingSkill);
    }
    setLoading(false);
  }, [skillId]);

  const handleSubmit = async (data: Omit<Skill, 'id' | 'created_at' | 'updated_at'>) => {
    setSubmitting(true);
    
    try {
      if (skillId && skill) {
        // Update existing skill
        updateSkill(skillId, data);
        showToast(`"${data.name}" updated successfully!`, 'success');
      } else {
        // Add new skill
        const skillData = prefilledCategory 
          ? { ...data, category: prefilledCategory }
          : data;
        addSkill(skillData);
        showToast(`"${data.name}" added successfully!`, 'success');
      }
      
      // Small delay for UX
      setTimeout(() => {
        router.push('/');
      }, 500);
    } catch (error) {
      console.error('Error saving skill:', error);
      showToast('Failed to save skill. Please try again.', 'error');
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    router.push('/');
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="h-6 w-32 bg-border rounded skeleton" />
        <div className="space-y-2">
          <div className="h-10 w-64 bg-border rounded skeleton" />
          <div className="h-5 w-96 bg-border rounded skeleton" />
        </div>
        <div className="bg-card rounded-lg shadow-card p-6 space-y-4">
          <SkeletonLoader type="text" count={8} />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Back Button */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-muted hover:text-foreground transition-fast mb-6 touch-manipulation animate-fade-in-left hover-wiggle"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </Link>

      {/* Page Header */}
      <div className="mb-6 sm:mb-8 animate-bounce-in-down">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2 hover-rubber-band">
          {skillId ? 'Edit Skill' : 'Add New Skill'}
        </h1>
        <p className="text-muted text-sm sm:text-base">
          {skillId 
            ? 'Update your skill progress and information'
            : 'Track a new skill and monitor your learning journey'
          }
        </p>
      </div>

      {/* Form */}
      <div className="animate-zoom-in-rotate stagger-2">
        <AddSkillForm
          initialData={skill}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isSubmitting={submitting}
        />
      </div>
    </div>
  );
}

export default function AddSkillPage() {
  return (
    <Suspense fallback={
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="h-6 w-32 bg-border rounded skeleton animate-pulse" />
        <div className="space-y-2">
          <div className="h-10 w-64 bg-border rounded skeleton animate-pulse" />
          <div className="h-5 w-96 bg-border rounded skeleton animate-pulse" />
        </div>
        <div className="bg-card rounded-lg shadow-card p-6 space-y-4 animate-pulse">
          <div className="h-4 bg-border rounded skeleton w-full" />
          <div className="h-4 bg-border rounded skeleton w-3/4" />
          <div className="h-4 bg-border rounded skeleton w-5/6" />
        </div>
      </div>
    }>
      <AddSkillContent />
    </Suspense>
  );
}
