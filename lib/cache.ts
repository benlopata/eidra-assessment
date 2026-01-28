interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

const cache = new Map<string, CacheEntry<unknown>>();
const DEFAULT_TTL = 5 * 60 * 1000; // 5 minutes

function formatAge(timestamp: number): string {
  const ageMs = Date.now() - timestamp;
  const ageSec = Math.floor(ageMs / 1000);
  return ageSec < 60 ? `${ageSec}s` : `${Math.floor(ageSec / 60)}m ${ageSec % 60}s`;
}

export function get<T>(key: string, ttl?: number): T | null {
  const entry = cache.get(key);
  if (!entry) {
    return null;
  }

  if (isExpired(entry, ttl)) {
    return null;
  }

  return entry.data as T;
}

export function getStale<T>(key: string): T | null {
  const entry = cache.get(key);
  if (!entry) {

    return null;
  }
  return entry.data as T;
}

export function set<T>(key: string, data: T): void {
  const existing = cache.get(key);
  const action = existing ? 'UPDATE' : 'SET';
  cache.set(key, {
    data,
    timestamp: Date.now(),
  });
}

function isExpired(entry: CacheEntry<unknown>, ttl: number = DEFAULT_TTL): boolean {
  return Date.now() - entry.timestamp > ttl;
}
