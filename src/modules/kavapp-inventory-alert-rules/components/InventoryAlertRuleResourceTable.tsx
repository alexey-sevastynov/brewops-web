"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { CreateActionsColumn, ResourceTable } from "@/shared/ui/resource-table/ResourceTable";
import { useAppDispatch } from "@/shared/lib/redux/hooks/use-app-dispatch";
import { useAppSelector } from "@/shared/lib/redux/hooks/use-app-selector";
import { resourceNames } from "@/shared/constants/resource-names";
import { routeLabels } from "@/shared/constants/route-labels";
import { WithCoffeeShopId } from "@/shared/types/with-coffee-shop-id";
import { isFreePlan } from "@/modules/workspace/utils/guards";
import { selectWorkspaceByCoffeeShopId } from "@/modules/workspace/model/workspace-selectors";
import { useCoffeeShopResourcePermissions } from "@/modules/coffee-shop/hooks/use-coffee-shop-resource-permissions";
import { canManageCoffeeShopResource } from "@/modules/coffee-shop/utils/coffee-shop-permissions";
import { KavappPlanRestrictedNotice } from "@/modules/kavapp-inventory/components/KavappPlanRestrictedNotice";
import { fetchKavappCatalog } from "@/modules/kavapp-inventory/services/kavapp-inventory-api";
import { getAllKavappInventory } from "@/modules/kavapp-inventory/model/kavapp-inventory-thunks";
import { buildUsageSummaryItems } from "@/modules/kavapp-inventory/utils/kavapp-usage-summary";
import { KavappCatalogItem } from "@/modules/kavapp-inventory/types/kavapp-catalog-item";
import { createInventoryAlertRuleActionsColumn } from "@/modules/kavapp-inventory-alert-rules/configs/inventory-alert-rule-actions";
import { inventoryAlertRuleColumns } from "@/modules/kavapp-inventory-alert-rules/configs/inventory-alert-rule-columns";
import { InventoryAlertRule } from "@/modules/kavapp-inventory-alert-rules/types/inventory-alert-rule";
import { InventoryAlertRuleFormModal } from "@/modules/kavapp-inventory-alert-rules/components/InventoryAlertRuleFormModal";
import {
    createInventoryAlertRule,
    deleteInventoryAlertRule,
    getAllInventoryAlertRules,
    updateInventoryAlertRule,
} from "@/modules/kavapp-inventory-alert-rules/model/inventory-alert-rule-thunks";
import { prepareRulePayload } from "@/modules/kavapp-inventory-alert-rules/components/inventoryAlertRuleResourceTable.funcs";

function useAlertRuleModalContext(coffeeShopId: string, isRestricted: boolean) {
    const dispatch = useAppDispatch();
    const inventory = useAppSelector((state) => state.kavappInventory.inventory);
    const [catalogItems, setCatalogItems] = useState<KavappCatalogItem[]>([]);

    useEffect(() => {
        if (isRestricted) return;

        dispatch(getAllInventoryAlertRules(coffeeShopId));
        dispatch(getAllKavappInventory({ coffeeShopId }));
        fetchKavappCatalog(coffeeShopId).then(setCatalogItems);
    }, [dispatch, coffeeShopId, isRestricted]);

    const usageItems = useMemo(() => buildUsageSummaryItems(inventory), [inventory]);
    const inventoryUpdatedAt = inventory?.syncedAt ?? null;

    return { catalogItems, usageItems, inventory, inventoryUpdatedAt };
}

export function InventoryAlertRuleResourceTable({ coffeeShopId }: WithCoffeeShopId) {
    const dispatch = useAppDispatch();
    const workspace = useAppSelector((state) => selectWorkspaceByCoffeeShopId(state, coffeeShopId));
    const inventoryAlertRules = useAppSelector((state) => state.inventoryAlertRules.data);
    const isLoading = useAppSelector((state) => state.inventoryAlertRules.loading);
    const isRestricted = Boolean(workspace?.planKey && isFreePlan(workspace.planKey));

    const { catalogItems, usageItems, inventory, inventoryUpdatedAt } = useAlertRuleModalContext(
        coffeeShopId,
        isRestricted,
    );

    const permissions = useCoffeeShopResourcePermissions(coffeeShopId, resourceNames.kavapp);

    const createActionsColumn = useCallback<CreateActionsColumn<InventoryAlertRule>>(
        (onDelete, onEdit) =>
            createInventoryAlertRuleActionsColumn(onDelete, onEdit, {
                canWrite: permissions.canWrite,
                canDelete: permissions.canDelete,
            }),
        [permissions],
    );

    if (isRestricted) return <KavappPlanRestrictedNotice />;

    const handleCreate = async (values: InventoryAlertRule) => {
        await dispatch(
            createInventoryAlertRule({ coffeeShopId, payload: prepareRulePayload(values, catalogItems) }),
        ).unwrap();
    };

    const handleUpdate = async (values: InventoryAlertRule) => {
        await dispatch(
            updateInventoryAlertRule({
                coffeeShopId,
                id: values._id,
                payload: prepareRulePayload(values, catalogItems),
            }),
        ).unwrap();
    };

    const handleDelete = async (id: string) => {
        await dispatch(deleteInventoryAlertRule({ coffeeShopId, id })).unwrap();
    };

    return (
        <ResourceTable<InventoryAlertRule>
            title={routeLabels.kavappInventoryAlertRules}
            data={inventoryAlertRules}
            isLoading={isLoading}
            columns={inventoryAlertRuleColumns}
            defaultValues={{ threshold: 0, isIgnored: false }}
            renderFormModal={(modalProps) => (
                <InventoryAlertRuleFormModal
                    {...modalProps}
                    catalogItems={catalogItems}
                    existingRules={inventoryAlertRules}
                    usageItems={usageItems}
                    inventory={inventory}
                    inventoryUpdatedAt={inventoryUpdatedAt}
                />
            )}
            createActionsColumn={
                canManageCoffeeShopResource(permissions) ? createActionsColumn : undefined
            }
            deleteConfirmDescription="Ви дійсно хочете видалити це правило?"
            coffeeShopId={coffeeShopId}
            stickyHeader={true}
            onCreate={permissions.canWrite ? handleCreate : undefined}
            onUpdate={permissions.canWrite ? handleUpdate : undefined}
            onDelete={permissions.canDelete ? handleDelete : undefined}
            exportConfig={{
                fileName: "inventory-alert-rules",
                sheetName: routeLabels.kavappInventoryAlertRules,
            }}
        />
    );
}
