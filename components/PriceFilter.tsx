'use client';

interface PriceFilterProps {
  priceRanges: string[];
  selectedPriceRanges: string[];
  onPriceRangeToggle: (range: string) => void;
}

export default function PriceFilter({ priceRanges, selectedPriceRanges, onPriceRangeToggle }: PriceFilterProps) {
  if (priceRanges.length === 0) return null;

  return (
    <div className="mb-4">
      <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
        Price Range
      </h3>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {priceRanges.map((range) => {
          const isSelected = selectedPriceRanges.includes(range);
          return (
            <button
              key={range}
              onClick={() => onPriceRangeToggle(range)}
              className={`flex-shrink-0 px-4 py-2 text-sm rounded-md border transition-colors ${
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
  );
}
