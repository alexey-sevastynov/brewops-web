import {
    KavappPrimeCostCategoryKey,
    kavappPrimeCostCategoryKeys,
} from "@/modules/kavapp-prime-cost/enums/kavapp-prime-cost-category-key";
import { KavappPrimeCostItem } from "@/modules/kavapp-prime-cost/types/kavapp-prime-cost-item";
import { KavappPrimeCostResponse } from "@/modules/kavapp-prime-cost/types/kavapp-prime-cost-response";

export function getKavappPrimeCostRows(
    primeCost: KavappPrimeCostResponse | null,
    category: KavappPrimeCostCategoryKey,
): KavappPrimeCostItem[] {
    if (!primeCost) return [];

    if (category === kavappPrimeCostCategoryKeys.all) {
        return [...primeCost.drinks, ...primeCost.produces, ...primeCost.product, ...primeCost.kitchen];
    }

    return primeCost[category] ?? [];
}
