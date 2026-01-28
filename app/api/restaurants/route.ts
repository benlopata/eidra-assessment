import { NextResponse } from 'next/server';
import { get, set, getStale } from '@/lib/cache';
import { fetchRestaurants } from '@/lib/api';
import { Restaurant } from '@/types';

const CACHE_KEY = 'restaurants';

export async function GET() {
  const cached = get<Restaurant[]>(CACHE_KEY);
  if (cached) {
    return NextResponse.json(cached);
  }

  try {
    const data = await fetchRestaurants();
    set(CACHE_KEY, data);
    return NextResponse.json(data);
  } catch (error) {
    const stale = getStale<Restaurant[]>(CACHE_KEY);
    if (stale) {
      return NextResponse.json(stale);
    }

    return NextResponse.json(
      { error: 'Failed to fetch restaurants' },
      { status: 500 }
    );
  }
}
