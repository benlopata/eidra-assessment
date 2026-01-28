'use client';

import { Filter } from '@/types';

interface SidebarProps {
  filters: Filter[];
  selectedCategories: string[];
  onCategoryToggle: (categoryId: string) => void;
  priceRanges: string[];
  selectedPriceRanges: string[];
  onPriceRangeToggle: (range: string) => void;
}

export default function Sidebar({ filters, selectedCategories, onCategoryToggle, priceRanges, selectedPriceRanges, onPriceRangeToggle }: SidebarProps) {
  return (
    <aside className="w-64 p-6 border-r border-gray-100 min-h-[calc(100vh-88px)]">
      <div className="bg-gray-50 rounded-lg p-4">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Filter</h2>

        {/* Food Category */}
        <div>
          <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
            Food Category
          </h3>
          <div className="flex flex-col gap-2">
            {filters.map((filter) => {
              const isSelected = selectedCategories.includes(filter.id);
              return (
                <button
                  key={filter.id}
                  onClick={() => onCategoryToggle(filter.id)}
                  className={`px-3 py-2 text-sm text-left rounded-md border transition-colors ${
                    isSelected
                      ? 'bg-gray-900 text-white border-gray-900'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {filter.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Price Range */}
        {priceRanges.length > 0 && (
          <div className="mt-6">
            <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
              Price Range
            </h3>
            <div className="flex flex-col gap-2">
              {priceRanges.map((range) => {
                const isSelected = selectedPriceRanges.includes(range);
                return (
                  <button
                    key={range}
                    onClick={() => onPriceRangeToggle(range)}
                    className={`px-3 py-2 text-sm text-left rounded-md border transition-colors ${
                      isSelected
                        ? 'bg-gray-900 text-white border-gray-900'
                        : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {range}
                  </button>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </aside>
  );
}
