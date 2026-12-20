import { describe, expect, it } from "vitest";
import kavappPrimeCostReducer, {
    type KavappPrimeCostState,
} from "@/modules/kavapp-prime-cost/model/kavapp-prime-cost-slice";
import {
    getKavappPrimeCost,
    syncKavappPrimeCost,
} from "@/modules/kavapp-prime-cost/model/kavapp-prime-cost-thunks";
import { createPrimeCostResponse } from "@/test/factories/kavapp-prime-cost.factory";

const firstShopId = "coffee-shop-1";
const secondShopId = "coffee-shop-2";

const apiError = {
    statusCode: 502,
    message: "Kavapp is unavailable",
};

function createState(overrides: Partial<KavappPrimeCostState> = {}): KavappPrimeCostState {
    return {
        coffeeShopId: null,
        primeCost: null,
        loading: false,
        syncing: false,
        error: null,
        ...overrides,
    };
}

describe("kavappPrimeCostReducer loading", () => {
    it("loads prime cost of the selected coffee shop", () => {
        const pendingState = kavappPrimeCostReducer(
            createState({ primeCost: createPrimeCostResponse() }),
            getKavappPrimeCost.pending("request-1", { coffeeShopId: firstShopId }),
        );

        expect(pendingState).toEqual(createState({ coffeeShopId: firstShopId, loading: true }));

        const primeCost = createPrimeCostResponse();
        const loadedState = kavappPrimeCostReducer(
            pendingState,
            getKavappPrimeCost.fulfilled(primeCost, "request-1", { coffeeShopId: firstShopId }),
        );

        expect(loadedState.primeCost).toEqual(primeCost);
        expect(loadedState.loading).toBe(false);
    });

    it("ignores loaded prime cost from another coffee shop", () => {
        const pendingState = kavappPrimeCostReducer(
            createState(),
            getKavappPrimeCost.pending("request-2", { coffeeShopId: secondShopId }),
        );

        const staleState = kavappPrimeCostReducer(
            pendingState,
            getKavappPrimeCost.fulfilled(createPrimeCostResponse(), "request-1", {
                coffeeShopId: firstShopId,
            }),
        );

        expect(staleState.primeCost).toBeNull();
        expect(staleState.loading).toBe(true);
    });

    it("keeps prime cost empty when response has no sync date", () => {
        const pendingState = kavappPrimeCostReducer(
            createState(),
            getKavappPrimeCost.pending("request-1", { coffeeShopId: firstShopId }),
        );

        const emptyState = kavappPrimeCostReducer(
            pendingState,
            getKavappPrimeCost.fulfilled(createPrimeCostResponse({ syncedAt: null }), "request-1", {
                coffeeShopId: firstShopId,
            }),
        );

        expect(emptyState.primeCost).toBeNull();
    });

    it("stores error when loading fails", () => {
        const pendingState = kavappPrimeCostReducer(
            createState(),
            getKavappPrimeCost.pending("request-1", { coffeeShopId: firstShopId }),
        );

        const rejectedState = kavappPrimeCostReducer(
            pendingState,
            getKavappPrimeCost.rejected(null, "request-1", { coffeeShopId: firstShopId }, apiError),
        );

        expect(rejectedState.loading).toBe(false);
        expect(rejectedState.error).toEqual(apiError);
    });

    it("ignores failed loading from another coffee shop", () => {
        const pendingState = kavappPrimeCostReducer(
            createState(),
            getKavappPrimeCost.pending("request-2", { coffeeShopId: secondShopId }),
        );

        const staleState = kavappPrimeCostReducer(
            pendingState,
            getKavappPrimeCost.rejected(null, "request-1", { coffeeShopId: firstShopId }, apiError),
        );

        expect(staleState.error).toBeNull();
        expect(staleState.loading).toBe(true);
    });
});

describe("kavappPrimeCostReducer syncing", () => {
    it("replaces prime cost after successful sync", () => {
        const previousPrimeCost = createPrimeCostResponse();
        const syncedPrimeCost = createPrimeCostResponse({ syncedAt: "2026-12-19T17:30:00.000Z" });

        const pendingState = kavappPrimeCostReducer(
            createState({ coffeeShopId: firstShopId, primeCost: previousPrimeCost }),
            syncKavappPrimeCost.pending("request-1", { coffeeShopId: firstShopId }),
        );

        expect(pendingState.syncing).toBe(true);
        expect(pendingState.loading).toBe(false);

        const syncedState = kavappPrimeCostReducer(
            pendingState,
            syncKavappPrimeCost.fulfilled(syncedPrimeCost, "request-1", { coffeeShopId: firstShopId }),
        );

        expect(syncedState.primeCost).toEqual(syncedPrimeCost);
        expect(syncedState.syncing).toBe(false);
        expect(syncedState.error).toBeNull();
    });

    it("keeps previous prime cost when sync fails", () => {
        const previousPrimeCost = createPrimeCostResponse();

        const pendingState = kavappPrimeCostReducer(
            createState({ coffeeShopId: firstShopId, primeCost: previousPrimeCost }),
            syncKavappPrimeCost.pending("request-1", { coffeeShopId: firstShopId }),
        );

        const rejectedState = kavappPrimeCostReducer(
            pendingState,
            syncKavappPrimeCost.rejected(null, "request-1", { coffeeShopId: firstShopId }, apiError),
        );

        expect(rejectedState.primeCost).toEqual(previousPrimeCost);
        expect(rejectedState.syncing).toBe(false);
        expect(rejectedState.error).toEqual(apiError);
    });
});
