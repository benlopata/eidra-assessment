'use client';

export default function DeliveryTimeFilter() {
  return (
    <div className="mb-4">
      <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
        Delivery Time
      </h3>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {['0-10 min', '10-30 min', '30-60 min', '1 hour+'].map((time) => (
          <button
            key={time}
            className="flex-shrink-0 px-4 py-2 text-sm rounded-md border bg-white text-gray-700 border-gray-200 hover:border-gray-300 transition-colors"
          >
            {time}
          </button>
        ))}
      </div>
    </div>
  );
}
