import { Restaurant } from '@/types';
import RestaurantCard from './RestaurantCard';

interface RestaurantListProps {
  restaurants: Restaurant[];
  openStatuses: Record<string, boolean>;
  priceRanges: Record<string, string>;
}

export default function RestaurantList({ restaurants, openStatuses, priceRanges }: RestaurantListProps) {
  if (restaurants.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        No restaurants match your filters. Try adjusting your selection.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
      {restaurants.map((restaurant) => (
        <RestaurantCard
          key={restaurant.id}
          restaurant={restaurant}
          isOpen={openStatuses[restaurant.id]}
          priceRange={priceRanges[restaurant.price_range_id]}
        />
      ))}
    </div>
  );
}
