"use client";

import { useEffect, useState } from "react";
import { ResourceTable } from "@/shared/ui/resource-table/ResourceTable";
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
import {
    fetchKavappCatalog,
    fetchKavappInventory,
    fetchKavappUsageSummary,
    fetchLatestKavappSnapshot,
} from "@/modules/kavapp-inventory/services/kavapp-inventory-api";
import { KavappCatalogItem } from "@/modules/kavapp-inventory/types/kavapp-catalog-item";
import { KavappInventoryResponse } from "@/modules/kavapp-inventory/types/kavapp-inventory-response";
import { KavappUsageSummaryItem } from "@/modules/kavapp-inventory/types/kavapp-usage";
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
    const [catalogItems, setCatalogItems] = useState<KavappCatalogItem[]>([]);
    const [usageItems, setUsageItems] = useState<KavappUsageSummaryItem[]>([]);
    const [inventory, setInventory] = useState<KavappInventoryResponse | null>(null);
    const [inventoryUpdatedAt, setInventoryUpdatedAt] = useState<string | null>(null);

    useEffect(() => {
        if (isRestricted) return;

        dispatch(getAllInventoryAlertRules(coffeeShopId));
        fetchKavappCatalog(coffeeShopId).then(setCatalogItems);
        fetchKavappUsageSummary(coffeeShopId)
            .then(setUsageItems)
            .catch(() => setUsageItems([]));
        fetchKavappInventory(coffeeShopId)
            .then((data) => {
                setInventory(data);
                setInventoryUpdatedAt(new Date().toISOString());
            })
            .catch(async () => {
                const snapshot = await fetchLatestKavappSnapshot(coffeeShopId).catch(() => null);

                if (snapshot) {
                    setInventory(snapshot);
                    setInventoryUpdatedAt(snapshot.syncDate);
                }
            });
    }, [dispatch, coffeeShopId, isRestricted]);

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
                canManageCoffeeShopResource(permissions)
                    ? (onDelete, onEdit) =>
                          createInventoryAlertRuleActionsColumn(onDelete, onEdit, {
                              canWrite: permissions.canWrite,
                              canDelete: permissions.canDelete,
                          })
                    : undefined
            }
            deleteConfirmDescription="Ви дійсно хочете видалити це правило?"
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
