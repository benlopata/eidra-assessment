const BASE_URL = 'https://work-test-web-2024-eze6j4scpq-lz.a.run.app/api';

export async function fetchRestaurants() {
  const response = await fetch(`${BASE_URL}/restaurants`);
  if (!response.ok) {
    throw new Error(`Failed to fetch restaurants: ${response.status}`);
  }
  return response.json();
}

export async function fetchFilters() {
  const response = await fetch(`${BASE_URL}/filter`);
  if (!response.ok) {
    throw new Error(`Failed to fetch filters: ${response.status}`);
  }
  return response.json();
}

export async function fetchOpenStatus(id: string) {
  const response = await fetch(`${BASE_URL}/open/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch open status for ${id}: ${response.status}`);
  }
  return response.json();
}

export async function fetchOpenStatuses(ids: string[]): Promise<Record<string, boolean>> {
  const results = await Promise.allSettled(
    ids.map((id) => fetchOpenStatus(id))
  );

  const statuses: Record<string, boolean> = {};
  results.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      statuses[ids[index]] = result.value.is_open;
    }
  });
  return statuses;
}

export async function fetchPriceRange(id: string) {
  const response = await fetch(`${BASE_URL}/price-range/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch price range for ${id}: ${response.status}`);
  }
  return response.json();
}

export async function fetchPriceRangesById(ids: string[]): Promise<Record<string, string>> {
  const uniqueIds = Array.from(new Set(ids));
  const results = await Promise.allSettled(
    uniqueIds.map((id) => fetchPriceRange(id))
  );

  const ranges: Record<string, string> = {};
  results.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      ranges[uniqueIds[index]] = result.value.range;
    }
  });
  return ranges;
}
