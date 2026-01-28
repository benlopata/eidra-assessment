'use client';

import Image from 'next/image';
import { Filter } from '@/types';

interface CategoryBarProps {
  filters: Filter[];
  selectedCategories: string[];
  onCategoryToggle: (categoryId: string) => void;
}

export default function CategoryBar({ filters, selectedCategories, onCategoryToggle }: CategoryBarProps) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-2">
      {filters.map((filter) => {
        const isSelected = selectedCategories.includes(filter.id);
        return (
          <button
            key={filter.id}
            onClick={() => onCategoryToggle(filter.id)}
            className={`flex-shrink-0 flex items-center gap-3 px-4 py-3 rounded-lg border transition-all min-w-[140px] ${
              isSelected
                ? 'bg-gray-100 border-gray-300'
                : 'bg-white border-gray-200 hover:border-gray-300'
            }`}
          >
            <span className="text-sm font-medium text-gray-700">{filter.name}</span>
            {filter.image_url && (
              <Image
                src={filter.image_url}
                alt={filter.name}
                width={48}
                height={48}
                className="ml-auto"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
