import { NextRequest, NextResponse } from 'next/server';
import { get, set, getStale } from '@/lib/cache';
import { fetchPriceRangesById } from '@/lib/api';

const CACHE_KEY = 'price-ranges';
const CACHE_HEADERS = { 'Cache-Control': 'public, max-age=300, stale-while-revalidate=60' };

export async function GET(request: NextRequest) {
  const idsParam = request.nextUrl.searchParams.get('ids');
  if (!idsParam) {
    return NextResponse.json({ error: 'Missing ids parameter' }, { status: 400 });
  }

  const ids = idsParam.split(',').filter(Boolean);

  const cached = get<Record<string, string>>(CACHE_KEY);
  if (cached) {
    return NextResponse.json(cached, { headers: CACHE_HEADERS });
  }

  try {
    const data = await fetchPriceRangesById(ids);
    set(CACHE_KEY, data);
    return NextResponse.json(data, { headers: CACHE_HEADERS });
  } catch (error) {
    const stale = getStale<Record<string, string>>(CACHE_KEY);
    if (stale) {
      return NextResponse.json(stale, { headers: CACHE_HEADERS });
    }

    return NextResponse.json(
      { error: 'Failed to fetch price ranges' },
      { status: 500 }
    );
  }
}
