'use client';

import { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';

interface SearchFilterProps {
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onProgressRangeChange: (min: number, max: number) => void;
  onSortChange: (value: string) => void;
  categories: string[];
  searchValue: string;
  selectedCategory: string;
  sortValue: string;
}

const SearchFilter = ({
  onSearchChange,
  onCategoryChange,
  onProgressRangeChange,
  onSortChange,
  categories,
  searchValue,
  selectedCategory,
  sortValue,
}: SearchFilterProps) => {
  const [showFilters, setShowFilters] = useState(false);
  const [minProgress, setMinProgress] = useState(0);
  const [maxProgress, setMaxProgress] = useState(100);

  const handleProgressChange = () => {
    onProgressRangeChange(minProgress, maxProgress);
  };

  const handleClearFilters = () => {
    onSearchChange('');
    onCategoryChange('all');
    onSortChange('name');
    setMinProgress(0);
    setMaxProgress(100);
    onProgressRangeChange(0, 100);
  };

  const hasActiveFilters = searchValue !== '' || selectedCategory !== 'all' || minProgress !== 0 || maxProgress !== 100 || sortValue !== 'name';

  return (
    <div className="bg-card rounded-lg shadow-card p-4 sm:p-6 mb-6 transition-base">
      {/* Search Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted" />
          <input
            type="text"
            placeholder="Search skills..."
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-fast text-foreground bg-background"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border transition-fast font-medium ${
              showFilters
                ? 'bg-primary text-white border-primary'
                : 'bg-background text-foreground border-border hover:border-primary hover:text-primary'
            }`}
          >
            <SlidersHorizontal className="h-5 w-5" />
            <span className="hidden sm:inline">Filters</span>
          </button>

          {hasActiveFilters && (
            <button
              onClick={handleClearFilters}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border bg-background text-foreground hover:bg-error/10 hover:text-error hover:border-error transition-fast font-medium"
              title="Clear all filters"
            >
              <X className="h-5 w-5" />
              <span className="hidden sm:inline">Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* Advanced Filters */}
      {showFilters && (
        <div className="mt-4 pt-4 border-t border-border grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 fade-in">
          {/* Category Filter */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-background text-foreground transition-fast"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Sort By
            </label>
            <select
              value={sortValue}
              onChange={(e) => onSortChange(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-background text-foreground transition-fast"
            >
              <option value="name">Name (A-Z)</option>
              <option value="name-desc">Name (Z-A)</option>
              <option value="progress">Progress (Low to High)</option>
              <option value="progress-desc">Progress (High to Low)</option>
              <option value="date">Date Started (Oldest)</option>
              <option value="date-desc">Date Started (Newest)</option>
            </select>
          </div>

          {/* Progress Range - Min */}
          <div>
            <label htmlFor="min-progress" className="block text-sm font-medium text-foreground mb-2">
              Min Progress: {minProgress}%
            </label>
            <input
              id="min-progress"
              type="range"
              min="0"
              max="100"
              value={minProgress}
              onChange={(e) => setMinProgress(Number(e.target.value))}
              onMouseUp={handleProgressChange}
              onTouchEnd={handleProgressChange}
              className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>

          {/* Progress Range - Max */}
          <div>
            <label htmlFor="max-progress" className="block text-sm font-medium text-foreground mb-2">
              Max Progress: {maxProgress}%
            </label>
            <input
              id="max-progress"
              type="range"
              min="0"
              max="100"
              value={maxProgress}
              onChange={(e) => setMaxProgress(Number(e.target.value))}
              onMouseUp={handleProgressChange}
              onTouchEnd={handleProgressChange}
              className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>
        </div>
      )}

      {/* Active Filters Summary */}
      {hasActiveFilters && (
        <div className="mt-4 flex flex-wrap gap-2">
          {searchValue && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
              Search: "{searchValue}"
            </span>
          )}
          {selectedCategory !== 'all' && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
              Category: {selectedCategory}
            </span>
          )}
          {(minProgress !== 0 || maxProgress !== 100) && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
              Progress: {minProgress}% - {maxProgress}%
            </span>
          )}
          {sortValue !== 'name' && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
              Sorted by: {sortValue.replace('-', ' ').replace('desc', '(desc)')}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchFilter;
