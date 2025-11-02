'use client';

interface SkeletonLoaderProps {
  type?: 'card' | 'stats' | 'text' | 'chart';
  count?: number;
}

const SkeletonLoader = ({ type = 'card', count = 1 }: SkeletonLoaderProps) => {
  if (type === 'stats') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={`stat-skeleton-${i}`} className="bg-card rounded-lg shadow-card p-6 animate-pulse">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-border rounded-lg skeleton" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-border rounded skeleton w-20" />
                <div className="h-8 bg-border rounded skeleton w-16" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'chart') {
    return (
      <div className="bg-card rounded-lg shadow-card p-6 animate-pulse">
        <div className="h-64 bg-border rounded skeleton" />
      </div>
    );
  }

  if (type === 'text') {
    return (
      <div className="space-y-2 animate-pulse">
        {Array.from({ length: count }).map((_, i) => (
          <div key={`text-skeleton-${i}`} className="h-4 bg-border rounded skeleton" style={{ width: `${Math.random() * 40 + 60}%` }} />
        ))}
      </div>
    );
  }

  // Default: card skeleton
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={`card-skeleton-${i}`} className="bg-card rounded-lg shadow-card p-4 sm:p-6 animate-pulse">
          <div className="space-y-3">
            <div className="flex justify-between">
              <div className="space-y-2 flex-1">
                <div className="h-5 bg-border rounded skeleton w-3/4" />
                <div className="h-4 bg-border rounded skeleton w-1/3" />
              </div>
              <div className="flex gap-2">
                <div className="w-8 h-8 bg-border rounded-lg skeleton" />
                <div className="w-8 h-8 bg-border rounded-lg skeleton" />
              </div>
            </div>
            <div className="h-12 bg-border rounded skeleton" />
            <div className="space-y-2">
              <div className="flex justify-between">
                <div className="h-3 bg-border rounded skeleton w-16" />
                <div className="h-3 bg-border rounded skeleton w-12" />
              </div>
              <div className="h-2 bg-border rounded-full skeleton" />
            </div>
            <div className="h-3 bg-border rounded skeleton w-32" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonLoader;
