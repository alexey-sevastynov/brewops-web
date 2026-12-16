"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { routeKeys } from "@/shared/constants/route-keys";
import { Select } from "@/shared/ui/select/Select";
import { formatDateToDateTime } from "@/shared/utils/date";
import { Text } from "@/shared/ui/typography/text/Text";
import { navigateTo } from "@/shared/utils/navigation";
import { VoidFuncNoParam } from "@/shared/types/getter-setter-functions";

const headerActionValues = {
    syncInventory: "sync-inventory",
    syncPrices: "sync-prices",
    alertRules: "alert-rules",
} as const;

interface KavappInventoryHeaderProps {
    lastSyncDate: string | null;
    isSyncingInventory: boolean;
    isSyncingPrices: boolean;
    onSyncInventory: VoidFuncNoParam;
    onSyncPrices: VoidFuncNoParam;
    coffeeShopId: string;
}

export function KavappInventoryHeader({
    lastSyncDate,
    isSyncingInventory,
    isSyncingPrices,
    onSyncInventory,
    onSyncPrices,
    coffeeShopId,
}: KavappInventoryHeaderProps) {
    const router = useRouter();
    const [selectKey, setSelectKey] = useState(0);
    const isSyncing = isSyncingInventory || isSyncingPrices;

    const handleAction = (value: string) => {
        if (value === headerActionValues.syncInventory) onSyncInventory();
        else if (value === headerActionValues.syncPrices) onSyncPrices();
        else if (value === headerActionValues.alertRules) {
            navigateTo(router, routeKeys.kavappInventoryAlertRules(coffeeShopId));
        }

        setSelectKey((key) => key + 1);
    };

    return (
        <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
                {isSyncing ? (
                    <Text className="text-muted-foreground text-sm">Синхронізація…</Text>
                ) : (
                    lastSyncDate && (
                        <Text className="text-muted-foreground text-sm">
                            Остання синхронізація: {formatDateToDateTime(lastSyncDate)}
                        </Text>
                    )
                )}
            </div>
            <div className="flex items-center gap-2">
                <Select
                    key={selectKey}
                    options={[
                        {
                            value: headerActionValues.syncInventory,
                            label: "Синхронізувати залишки",
                            disabled: isSyncingInventory,
                        },
                        {
                            value: headerActionValues.syncPrices,
                            label: "Синхронізувати ціни",
                            disabled: isSyncingPrices,
                        },
                        { value: headerActionValues.alertRules, label: "Налаштування сповіщень" },
                    ]}
                    placeholder="•••"
                    onValueChange={handleAction}
                />
            </div>
        </div>
    );
}
