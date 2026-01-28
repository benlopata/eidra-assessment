import { NextResponse } from 'next/server';
import { get, set, getStale } from '@/lib/cache';
import { fetchRestaurants } from '@/lib/api';
import { Restaurant } from '@/types';

const CACHE_KEY = 'restaurants';
const CACHE_HEADERS = { 'Cache-Control': 'public, max-age=300, stale-while-revalidate=60' };

export async function GET() {
  const cached = get<Restaurant[]>(CACHE_KEY);
  if (cached) {
    return NextResponse.json(cached, { headers: CACHE_HEADERS });
  }

  try {
    const data = await fetchRestaurants();
    set(CACHE_KEY, data);
    return NextResponse.json(data, { headers: CACHE_HEADERS });
  } catch (error) {
    const stale = getStale<Restaurant[]>(CACHE_KEY);
    if (stale) {
      return NextResponse.json(stale, { headers: CACHE_HEADERS });
    }

    return NextResponse.json(
      { error: 'Failed to fetch restaurants' },
      { status: 500 }
    );
  }
}
