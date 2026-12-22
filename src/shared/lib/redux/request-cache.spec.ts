import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
    clearListCache,
    invalidateListCache,
    listCacheTtlMs,
    shouldFetchList,
    trackListRequest,
} from "@/shared/lib/redux/request-cache";

const shopId = "coffee-shop-1";
const cacheKey = "/coffee-shops/coffee-shop-1/employees";

function createState(overrides: { coffeeShopId?: string | null; loading?: boolean } = {}) {
    return {
        coffeeShopId: shopId,
        loading: false,
        ...overrides,
    };
}

beforeEach(() => {
    clearListCache();
});

afterEach(() => {
    vi.restoreAllMocks();
});

describe("request cache freshness", () => {
    it("fetches when the slice holds data of another coffee shop", () => {
        expect(
            shouldFetchList({
                state: createState({ coffeeShopId: "coffee-shop-2" }),
                key: cacheKey,
                coffeeShopId: shopId,
            }),
        ).toBe(true);
    });

    it("skips the request while the same list is loading", () => {
        expect(
            shouldFetchList({
                state: createState({ loading: true }),
                key: cacheKey,
                coffeeShopId: shopId,
            }),
        ).toBe(false);
    });

    it("skips fresh cache and refetches after the ttl expires", async () => {
        vi.spyOn(Date, "now").mockReturnValue(1_000);

        await trackListRequest(cacheKey, () => Promise.resolve(["employee"]));

        expect(
            shouldFetchList({
                state: createState(),
                key: cacheKey,
                coffeeShopId: shopId,
                now: 1_000 + listCacheTtlMs - 1,
            }),
        ).toBe(false);

        expect(
            shouldFetchList({
                state: createState(),
                key: cacheKey,
                coffeeShopId: shopId,
                now: 1_000 + listCacheTtlMs,
            }),
        ).toBe(true);
    });
});

describe("request cache deduplication and invalidation", () => {
    it("deduplicates an in-flight request with the same key", async () => {
        let resolveRequest: (value: string[]) => void = () => {};

        const pendingRequest = trackListRequest(
            cacheKey,
            () =>
                new Promise<string[]>((resolve) => {
                    resolveRequest = resolve;
                }),
        );

        expect(
            shouldFetchList({
                state: createState(),
                key: cacheKey,
                coffeeShopId: shopId,
            }),
        ).toBe(false);

        resolveRequest(["employee"]);
        await pendingRequest;
    });

    it("does not cache a failed request", async () => {
        await expect(
            trackListRequest(cacheKey, () => Promise.reject(new Error("request failed"))),
        ).rejects.toThrow("request failed");

        expect(
            shouldFetchList({
                state: createState(),
                key: cacheKey,
                coffeeShopId: shopId,
            }),
        ).toBe(true);
    });

    it("forces a refetch after invalidation", async () => {
        vi.spyOn(Date, "now").mockReturnValue(1_000);

        await trackListRequest(cacheKey, () => Promise.resolve(["employee"]));
        invalidateListCache(cacheKey);

        expect(
            shouldFetchList({
                state: createState(),
                key: cacheKey,
                coffeeShopId: shopId,
                now: 1_000,
            }),
        ).toBe(true);
    });

    it("does not cache a request that finishes after cache was cleared", async () => {
        let resolveRequest: (value: string[]) => void = () => {};

        const pendingRequest = trackListRequest(
            cacheKey,
            () =>
                new Promise<string[]>((resolve) => {
                    resolveRequest = resolve;
                }),
        );

        clearListCache();
        resolveRequest(["employee"]);
        await pendingRequest;

        expect(
            shouldFetchList({
                state: createState(),
                key: cacheKey,
                coffeeShopId: shopId,
            }),
        ).toBe(true);
    });
});
