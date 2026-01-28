'use client';

import { useState, useEffect, useMemo } from 'react';
import { Restaurant, Filter } from '@/types';
import Sidebar from '@/components/Sidebar';
import CategoryBar from '@/components/CategoryBar';
import PriceFilter from '@/components/PriceFilter';
import RestaurantList from '@/components/RestaurantList';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorMessage from '@/components/ErrorMessage';
import WelcomeScreen from '@/components/WelcomeScreen';

export default function Home() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [filters, setFilters] = useState<Filter[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [openStatuses, setOpenStatuses] = useState<Record<string, boolean>>({});
  const [priceRanges, setPriceRanges] = useState<Record<string, string>>({});
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showWelcome, setShowWelcome] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      const [restaurantsRes, filtersRes] = await Promise.all([
        fetch('/api/restaurants'),
        fetch('/api/filters'),
      ]);

      if (!restaurantsRes.ok || !filtersRes.ok) {
        throw new Error('Failed to fetch data');
      }

      const [restaurantsData, filtersData] = await Promise.all([
        restaurantsRes.json(),
        filtersRes.json(),
      ]);

      const restaurantsList: Restaurant[] = restaurantsData.restaurants || restaurantsData;
      setRestaurants(restaurantsList);
      setFilters(filtersData.filters || filtersData);

      // Fetch open statuses and price ranges in parallel
      const ids = restaurantsList.map((r) => r.id);
      const priceRangeIds = restaurantsList.map((r) => r.price_range_id);

      const [openRes, priceRes] = await Promise.all([
        fetch(`/api/open-status?ids=${ids.join(',')}`),
        fetch(`/api/price-ranges?ids=${priceRangeIds.join(',')}`),
      ]);

      if (openRes.ok) {
        setOpenStatuses(await openRes.json());
      }
      if (priceRes.ok) {
        setPriceRanges(await priceRes.json());
      }
    } catch (err) {
      setError('Unable to load restaurants. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCategoryToggle = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handlePriceRangeToggle = (range: string) => {
    setSelectedPriceRanges((prev) =>
      prev.includes(range)
        ? prev.filter((r) => r !== range)
        : [...prev, range]
    );
  };

  const availablePriceRanges = useMemo(() => {
    const ranges = new Set<string>();
    for (const restaurant of restaurants) {
      const range = priceRanges[restaurant.price_range_id];
      if (range) ranges.add(range);
    }
    return Array.from(ranges).sort();
  }, [restaurants, priceRanges]);

  const filteredRestaurants = useMemo(() => {
    let result = restaurants;

    if (selectedCategories.length > 0) {
      result = result.filter((restaurant) =>
        selectedCategories.some((categoryId) =>
          restaurant.filter_ids.includes(categoryId)
        )
      );
    }

    if (selectedPriceRanges.length > 0) {
      result = result.filter((restaurant) => {
        const range = priceRanges[restaurant.price_range_id];
        return range && selectedPriceRanges.includes(range);
      });
    }

    return result.slice().sort((a, b) => {
      const aOpen = openStatuses[a.id] === false ? 1 : 0;
      const bOpen = openStatuses[b.id] === false ? 1 : 0;
      return aOpen - bOpen;
    });
  }, [restaurants, selectedCategories, selectedPriceRanges, priceRanges, openStatuses]);

  if (isMobile && showWelcome) {
    return <WelcomeScreen onContinue={() => setShowWelcome(false)} />;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <header className="px-6 md:px-8 py-4 md:py-6 border-b border-gray-100">
          <h1 className="text-2xl md:text-4xl font-semibold text-gray-900 flex items-center gap-2">
            <img src="/images/logo.png" alt="Munchies" className="h-8" />
          </h1>
        </header>
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white">
        <header className="px-6 md:px-8 py-4 md:py-6 border-b border-gray-100">
          <h1 className="text-2xl md:text-4xl font-semibold text-gray-900 flex items-center gap-2">
            <img src="/images/logo.png" alt="Munchies" className="h-8" />
          </h1>
        </header>
        <ErrorMessage message={error} onRetry={fetchData} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <header className="px-6 md:px-8 py-4 md:py-6 border-b border-gray-100">
        <h1 className="text-2xl md:text-4xl font-semibold text-gray-900 flex items-center gap-2">
          <img src="/images/logo.png" alt="Munchies" className="h-8" />
        </h1>
      </header>

      <div className="flex">
        {/* Sidebar - hidden on mobile */}
        <div className="hidden md:block">
          <Sidebar
            filters={filters}
            selectedCategories={selectedCategories}
            onCategoryToggle={handleCategoryToggle}
            priceRanges={availablePriceRanges}
            selectedPriceRanges={selectedPriceRanges}
            onPriceRangeToggle={handlePriceRangeToggle}
          />
        </div>

        <main className="flex-1 px-6 py-4 md:p-6 max-w-lg md:max-w-none mx-auto md:mx-0">
          {/* Mobile: Price Range Filter */}
          <div className="md:hidden">
            <PriceFilter
              priceRanges={availablePriceRanges}
              selectedPriceRanges={selectedPriceRanges}
              onPriceRangeToggle={handlePriceRangeToggle}
            />
          </div>

          <CategoryBar
            filters={filters}
            selectedCategories={selectedCategories}
            onCategoryToggle={handleCategoryToggle}
          />

          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mt-6 md:mt-8 mb-4 md:mb-6">
            Restaurant&apos;s
          </h2>

          <RestaurantList
            restaurants={filteredRestaurants}
            openStatuses={openStatuses}
            priceRanges={priceRanges}
          />
        </main>
      </div>
    </div>
  );
}
