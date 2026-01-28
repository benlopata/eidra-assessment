import { NextResponse } from 'next/server';
import { get, set, getStale } from '@/lib/cache';
import { fetchFilters } from '@/lib/api';
import { Filter } from '@/types';

const CACHE_KEY = 'filters';

export async function GET() {
  const cached = get<Filter[]>(CACHE_KEY);
  if (cached) {
    return NextResponse.json(cached);
  }

  try {
    const data = await fetchFilters();
    set(CACHE_KEY, data);
    return NextResponse.json(data);
  } catch (error) {
    const stale = getStale<Filter[]>(CACHE_KEY);
    if (stale) {
      return NextResponse.json(stale);
    }

    return NextResponse.json(
      { error: 'Failed to fetch filters' },
      { status: 500 }
    );
  }
}
