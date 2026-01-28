'use client';

import { useState, useEffect, useMemo } from 'react';
import { Restaurant, Filter } from '@/types';
import Sidebar from '@/components/Sidebar';
import CategoryBar from '@/components/CategoryBar';
import DeliveryTimeFilter from '@/components/DeliveryTimeFilter';
import RestaurantList from '@/components/RestaurantList';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorMessage from '@/components/ErrorMessage';
import WelcomeScreen from '@/components/WelcomeScreen';

export default function Home() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [filters, setFilters] = useState<Filter[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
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

      setRestaurants(restaurantsData.restaurants || restaurantsData);
      setFilters(filtersData.filters || filtersData);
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

  const filteredRestaurants = useMemo(() => {
    if (selectedCategories.length === 0) {
      return restaurants;
    }
    return restaurants.filter((restaurant) =>
      selectedCategories.some((categoryId) =>
        restaurant.filter_ids.includes(categoryId)
      )
    );
  }, [restaurants, selectedCategories]);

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
          />
        </div>

        <main className="flex-1 px-6 py-4 md:p-6 max-w-lg md:max-w-none mx-auto md:mx-0">
          {/* Mobile: Delivery Time Filter */}
          <div className="md:hidden">
            <DeliveryTimeFilter />
          </div>

          <CategoryBar
            filters={filters}
            selectedCategories={selectedCategories}
            onCategoryToggle={handleCategoryToggle}
          />

          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mt-6 md:mt-8 mb-4 md:mb-6">
            Restaurant&apos;s
          </h2>

          <RestaurantList restaurants={filteredRestaurants} />
        </main>
      </div>
    </div>
  );
}
