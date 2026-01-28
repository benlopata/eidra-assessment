import { NextRequest, NextResponse } from 'next/server';
import { get, set, getStale } from '@/lib/cache';
import { fetchOpenStatuses } from '@/lib/api';

const CACHE_KEY = 'open-statuses';
const OPEN_STATUS_TTL = 60 * 1000; // 1 minute
const CACHE_HEADERS = { 'Cache-Control': 'public, max-age=60, stale-while-revalidate=30' };

export async function GET(request: NextRequest) {
  const idsParam = request.nextUrl.searchParams.get('ids');
  if (!idsParam) {
    return NextResponse.json({ error: 'Missing ids parameter' }, { status: 400 });
  }

  const ids = idsParam.split(',').filter(Boolean);

  const cached = get<Record<string, boolean>>(CACHE_KEY, OPEN_STATUS_TTL);
  if (cached) {
    return NextResponse.json(cached, { headers: CACHE_HEADERS });
  }

  try {
    const data = await fetchOpenStatuses(ids);
    set(CACHE_KEY, data);
    return NextResponse.json(data, { headers: CACHE_HEADERS });
  } catch (error) {
    const stale = getStale<Record<string, boolean>>(CACHE_KEY);
    if (stale) {
      return NextResponse.json(stale, { headers: CACHE_HEADERS });
    }

    return NextResponse.json(
      { error: 'Failed to fetch open statuses' },
      { status: 500 }
    );
  }
}
