import { kavappInventoryCategoryKeys } from "@/modules/kavapp-inventory/enums/kavapp-inventory-category-key";
import { KavappInventoryResponse } from "@/modules/kavapp-inventory/types/kavapp-inventory-response";
import { KavappUsageSummaryItem } from "@/modules/kavapp-inventory/types/kavapp-usage";

const usageCategoryKeys = [
    kavappInventoryCategoryKeys.cup,
    kavappInventoryCategoryKeys.ingredient,
    kavappInventoryCategoryKeys.product,
    kavappInventoryCategoryKeys.kitchen,
] as const;

export function buildUsageSummaryItems(
    inventory: KavappInventoryResponse | null,
): KavappUsageSummaryItem[] {
    if (!inventory) return [];

    return usageCategoryKeys.flatMap((category) =>
        (inventory[category] ?? []).flatMap((item) => (item.usage ? [item.usage] : [])),
    );
}
