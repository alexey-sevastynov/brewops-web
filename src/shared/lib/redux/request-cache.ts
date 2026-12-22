export const listCacheTtlMs = 30_000;

export interface CachedListState {
    coffeeShopId: string | null;
    loading: boolean;
}

const loadedAtByKey = new Map<string, number>();
const inFlightKeys = new Set<string>();
let cacheGeneration = 0;

interface ShouldFetchListParams {
    state: CachedListState;
    key: string;
    coffeeShopId: string;
    now?: number;
}

export function shouldFetchList({
    state,
    key,
    coffeeShopId,
    now = Date.now(),
}: ShouldFetchListParams) {
    if (state.coffeeShopId !== coffeeShopId) return true;

    if (state.loading || inFlightKeys.has(key)) return false;

    const loadedAt = loadedAtByKey.get(key);

    if (loadedAt === undefined) return true;

    return now - loadedAt >= listCacheTtlMs;
}

export async function trackListRequest<T>(key: string, request: () => Promise<T>): Promise<T> {
    const generation = cacheGeneration;

    inFlightKeys.add(key);

    try {
        const data = await request();

        if (generation === cacheGeneration) {
            loadedAtByKey.set(key, Date.now());
        }

        return data;
    } finally {
        inFlightKeys.delete(key);
    }
}

export function invalidateListCache(key: string) {
    loadedAtByKey.delete(key);
}

export function clearListCache() {
    cacheGeneration += 1;
    loadedAtByKey.clear();
    inFlightKeys.clear();
}
