import { KavappCatalogItem } from "@/modules/kavapp-inventory/types/kavapp-catalog-item";
import {
    InventoryAlertRule,
    InventoryAlertRulePayload,
} from "@/modules/kavapp-inventory-alert-rules/types/inventory-alert-rule";
import { kavappInventoryCategoryLabels } from "@/modules/kavapp-inventory/constants/kavapp-inventory-category";
import { Option } from "@/shared/types/ui/option";
import { kavappInventoryUnitLabels } from "@/modules/kavapp-inventory/constants/kavapp-inventory-unit-labels";

function getEditingRuleKey(editingRule?: Partial<InventoryAlertRule>): string | undefined {
    if (!editingRule?.itemType || !editingRule?.kavappItemId) return undefined;

    return `${editingRule.itemType}:${editingRule.kavappItemId}`;
}

function createEditingRuleFallbackOption(
    currentRuleKey: string,
    editingRule: Partial<InventoryAlertRule>,
): Option {
    const unitName = editingRule.unit
        ? (kavappInventoryUnitLabels[editingRule.unit as 1 | 2 | 4] ?? editingRule.unit)
        : "";
    const unitLabel = unitName ? ` (${unitName})` : "";

    return {
        value: currentRuleKey,
        label: `${kavappInventoryCategoryLabels[editingRule.itemType!]} — ${editingRule.name}${unitLabel}`,
    };
}

export function createInventoryAlertRuleCatalogOptions(
    kavappCatalogItems: KavappCatalogItem[],
    inventoryAlertRules: InventoryAlertRule[],
    editingRule?: Partial<InventoryAlertRule>,
) {
    const currentRuleKey = getEditingRuleKey(editingRule);
    const createdRuleKeys = new Set(
        inventoryAlertRules.map((rule) => `${rule.itemType}:${rule.kavappItemId}`),
    );

    const options: Option[] = kavappCatalogItems.map((item) => {
        const value = `${item.type}:${item.id}`;
        const unitLabel = ` (${kavappInventoryUnitLabels[item.units as 1 | 2 | 4]})`;

        return {
            value,
            label: `${kavappInventoryCategoryLabels[item.type]} — ${item.name}${unitLabel}`,
            disabled: value !== currentRuleKey && createdRuleKeys.has(value),
        };
    });

    if (currentRuleKey && editingRule?.name && !options.some((opt) => opt.value === currentRuleKey)) {
        options.unshift(createEditingRuleFallbackOption(currentRuleKey, editingRule));
    }

    return options;
}

export function prepareRulePayload(
    inventoryAlertRule: InventoryAlertRule,
    kavappCatalogItems: KavappCatalogItem[],
) {
    const kavappCatalogItem = findKavappCatalogItem(inventoryAlertRule, kavappCatalogItems);

    return createInventoryAlertRulePayload(inventoryAlertRule, kavappCatalogItem);
}

export function getInventoryAlertRuleUnit(inventoryItem: string, kavappCatalogItems: KavappCatalogItem[]) {
    const item = kavappCatalogItems.find(
        (catalogItem) => `${catalogItem.type}:${catalogItem.id}` === inventoryItem,
    );

    return item?.unitsName ?? item?.units ?? "";
}

export function findKavappCatalogItem(
    inventoryAlertRule: InventoryAlertRule,
    kavappCatalogItems: KavappCatalogItem[],
) {
    return kavappCatalogItems.find(
        (kavappCatalogItem) =>
            `${kavappCatalogItem.type}:${kavappCatalogItem.id}` === inventoryAlertRule.name,
    );
}

function createInventoryAlertRulePayload(
    inventoryAlertRule: InventoryAlertRule,
    kavappCatalogItem?: KavappCatalogItem,
): InventoryAlertRulePayload {
    if (kavappCatalogItem) {
        return {
            itemType: kavappCatalogItem.type,
            kavappItemId: kavappCatalogItem.id,
            name: kavappCatalogItem.name,
            unit: kavappCatalogItem.units,
            threshold: inventoryAlertRule.threshold,
            isIgnored: inventoryAlertRule.isIgnored,
            description: inventoryAlertRule.description,
        };
    }

    return {
        itemType: inventoryAlertRule.itemType,
        kavappItemId: inventoryAlertRule.kavappItemId,
        name: inventoryAlertRule.name,
        unit: inventoryAlertRule.unit,
        threshold: inventoryAlertRule.threshold,
        isIgnored: inventoryAlertRule.isIgnored,
        description: inventoryAlertRule.description,
    };
}
