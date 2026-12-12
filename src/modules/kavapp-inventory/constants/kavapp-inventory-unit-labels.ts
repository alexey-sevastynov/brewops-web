import { kavappInventoryUnitKeys } from "@/modules/kavapp-inventory/enums/kavapp-inventory-unit-keys";

export const kavappInventoryUnitLabels = {
    [kavappInventoryUnitKeys.piece]: "штук",
    [kavappInventoryUnitKeys.gram]: "грам",
    [kavappInventoryUnitKeys.milliliter]: "мілілітрів",
} as const;

export const kavappInventoryShortUnitLabels: Record<string, string> = {
    [String(kavappInventoryUnitKeys.piece)]: "шт",
    [String(kavappInventoryUnitKeys.gram)]: "г",
    [String(kavappInventoryUnitKeys.milliliter)]: "мл",
    pcs: "шт",
    g: "г",
    ml: "мл",
};

export function getKavappShortUnitLabel(unit?: string | number, unitsName?: string): string {
    const unitKey = unit !== undefined && unit !== null ? String(unit) : "";

    if (unitKey && kavappInventoryShortUnitLabels[unitKey]) {
        return kavappInventoryShortUnitLabels[unitKey];
    }

    const nameKey = unitsName?.trim().toLowerCase() ?? "";

    if (nameKey && kavappInventoryShortUnitLabels[nameKey]) {
        return kavappInventoryShortUnitLabels[nameKey];
    }

    return unitsName || unitKey;
}

export type KavappInventoryUnit = (typeof kavappInventoryUnitKeys)[keyof typeof kavappInventoryUnitKeys];
