import Image from 'next/image';
import { Restaurant } from '@/types';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

function formatDeliveryTime(minutes: number): string {
  if (minutes >= 60) {
    const hours = Math.floor(minutes / 60);
    return hours === 1 ? '1 hour' : `${hours} hours`;
  }
  if (minutes <= 10) return '5-10 min';
  if (minutes <= 30) return '10-30 min';
  if (minutes <= 45) return '25-40 min';
  return '20-25 min';
}

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const isOpen = restaurant.delivery_time_minutes < 60;

  return (
    <div className={`relative bg-white rounded-xl border border-gray-200 p-3 md:p-4 h-36 md:h-48 flex flex-col justify-between overflow-hidden ${!isOpen ? 'opacity-60' : ''}`}>
      {/* Status badges */}
      <div className="flex items-center gap-2 z-10">
        <span className={`inline-flex items-center gap-1 px-2 md:px-3 py-1 rounded-full text-xs font-medium border ${
          isOpen
            ? 'bg-white border-gray-200 text-gray-700'
            : 'bg-white border-gray-200 text-gray-500'
        }`}>
          <span className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full ${isOpen ? 'bg-green-500' : 'bg-gray-400'}`}></span>
          {isOpen ? 'Open' : 'Closed'}
        </span>
        {isOpen && (
          <span className="inline-flex items-center px-2 md:px-3 py-1 rounded-full text-xs font-medium bg-white border border-gray-200 text-gray-700">
            {formatDeliveryTime(restaurant.delivery_time_minutes)}
          </span>
        )}
      </div>

      {/* Food image - positioned on the right */}
      <div className="absolute right-1 md:right-2 top-1 md:top-2 w-20 h-20 md:w-28 md:h-28 flex items-center justify-center">
        <Image
          src={restaurant.image_url}
          alt={restaurant.name}
          width={100}
          height={100}
          className="object-contain w-16 h-16 md:w-24 md:h-24"
        />
      </div>

      {/* Closed message */}
      {!isOpen && (
        <div className="absolute right-2 bottom-12 md:bottom-14 z-10">
          <span className="inline-flex items-center px-2 py-1 rounded text-[10px] md:text-xs font-medium bg-white border border-gray-200 text-gray-600">
            Opens tomorrow at 12 pm
          </span>
        </div>
      )}

      {/* Bottom section with name and arrow */}
      <div className="flex items-center justify-between mt-auto">
        <h3 className={`font-semibold text-sm md:text-lg truncate pr-2 max-w-[70%] ${isOpen ? 'text-gray-900' : 'text-gray-400'}`}>
          {restaurant.name}
        </h3>
        <button
          className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex-shrink-0 flex items-center justify-center transition-colors ${
            isOpen
              ? 'bg-green-500 hover:bg-green-600'
              : 'bg-green-300'
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="white"
            className="w-4 h-4"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </button>
      </div>
    </div>
  );
}
