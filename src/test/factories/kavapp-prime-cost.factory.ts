import type { KavappPrimeCostItem } from "@/modules/kavapp-prime-cost/types/kavapp-prime-cost-item";
import type { KavappPrimeCostResponse } from "@/modules/kavapp-prime-cost/types/kavapp-prime-cost-response";

export function createPrimeCostItem(overrides: Partial<KavappPrimeCostItem> = {}): KavappPrimeCostItem {
    return {
        article: "article-1",
        manufacturer: "Виробник",
        name: "Чай",
        price: 50,
        cost: 5.57,
        diff: 44.43,
        profit: 44.43,
        profitPercent: 88.86,
        costDelta: null,
        costDeltaPercent: null,
        marginDelta: null,
        ...overrides,
    };
}

export function createPrimeCostResponse(
    overrides: Partial<KavappPrimeCostResponse> = {},
): KavappPrimeCostResponse {
    return {
        drinks: [],
        produces: [],
        product: [],
        kitchen: [],
        syncedAt: "2026-12-18T17:30:00.000Z",
        previousSyncedAt: "2026-12-17T18:06:00.000Z",
        ...overrides,
    };
}
