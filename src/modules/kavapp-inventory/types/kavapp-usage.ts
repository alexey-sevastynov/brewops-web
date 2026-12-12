import { KavappInventoryCategoryKey } from "@/modules/kavapp-inventory/enums/kavapp-inventory-category-key";

export type KavappUsageItemType = Exclude<KavappInventoryCategoryKey, "all">;

export interface KavappUsedIngredientItem {
    itemType: KavappUsageItemType;
    rawItemType: string;
    article: string;
    manufacturer: string;
    name: string;
    value: number;
    totalPrice: number;
    units: string;
    unitsName: string;
}

export interface KavappUsageSummaryItem {
    itemType: KavappUsageItemType;
    name: string;
    units: string;
    unitsName: string;
    total30d: number;
    perDay: number;
    perWeek: number;
    presets: {
        days7: number;
        days14: number;
        days30: number;
    };
}
