import { describe, expect, it } from "vitest";
import { kavappInventoryCategoryKeys } from "@/modules/kavapp-inventory/enums/kavapp-inventory-category-key";
import type { KavappInventoryItem } from "@/modules/kavapp-inventory/types/kavapp-inventory-item";
import type { KavappInventoryResponse } from "@/modules/kavapp-inventory/types/kavapp-inventory-response";
import type { KavappUsageSummaryItem } from "@/modules/kavapp-inventory/types/kavapp-usage";
import { buildUsageSummaryItems } from "@/modules/kavapp-inventory/utils/kavapp-usage-summary";

function createUsage(name: string): KavappUsageSummaryItem {
    return {
        itemType: kavappInventoryCategoryKeys.ingredient,
        name,
        units: "kg",
        unitsName: "кілограм",
        total30d: 10,
        perDay: 0.33,
        perWeek: 2.33,
        presets: { days7: 2, days14: 5, days30: 10 },
    };
}

function createItem(overrides: Partial<KavappInventoryItem> = {}): KavappInventoryItem {
    return {
        article: "article-1",
        manufacturer: "Виробник",
        name: "Товар",
        type: "type",
        itemcount: 1,
        units: "pcs",
        itemPrice: 10,
        itemsCost: 10,
        ...overrides,
    };
}

describe("buildUsageSummaryItems", () => {
    it("returns empty list when inventory is missing", () => {
        expect(buildUsageSummaryItems(null)).toEqual([]);
    });

    it("collects usage in fixed category order and skips items without usage", () => {
        const cupUsage = createUsage("Стакан");
        const milkUsage = createUsage("Молоко");
        const cookieUsage = createUsage("Печиво");
        const sauceUsage = createUsage("Соус");
        const inventory: KavappInventoryResponse = {
            cup: [createItem({ name: "Стакан", usage: cupUsage }), createItem({ name: "Без витрат", usage: null })],
            ingredient: [createItem({ name: "Молоко", usage: milkUsage })],
            product: [createItem({ name: "Печиво", usage: cookieUsage })],
            kitchen: [createItem({ name: "Соус", usage: sauceUsage })],
        };

        expect(buildUsageSummaryItems(inventory)).toEqual([cupUsage, milkUsage, cookieUsage, sauceUsage]);
    });

    it("returns empty list for inventory without usage", () => {
        const inventory: KavappInventoryResponse = {
            cup: [],
            ingredient: [createItem()],
            product: [],
            kitchen: [],
        };

        expect(buildUsageSummaryItems(inventory)).toEqual([]);
    });
});
