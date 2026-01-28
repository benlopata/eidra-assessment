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

export async function fetchPriceRanges() {
  const response = await fetch(`${BASE_URL}/price-range`);
  if (!response.ok) {
    throw new Error(`Failed to fetch price ranges: ${response.status}`);
  }
  return response.json();
}
