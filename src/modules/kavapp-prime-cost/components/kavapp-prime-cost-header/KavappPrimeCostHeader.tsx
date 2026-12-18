"use client";

import { useState } from "react";
import { Select } from "@/shared/ui/select/Select";
import { Text } from "@/shared/ui/typography/text/Text";
import { formatDateToDateTime } from "@/shared/utils/date";
import { VoidFuncNoParam } from "@/shared/types/getter-setter-functions";
import { kavappPrimeCostMessages } from "@/modules/kavapp-prime-cost/constants/kavapp-prime-cost-labels";

const headerActionValues = {
    syncPrimeCost: "sync-prime-cost",
} as const;

interface KavappPrimeCostHeaderProps {
    lastSyncDate: string | null;
    previousSyncDate: string | null;
    isSyncing: boolean;
    onSyncPrimeCost: VoidFuncNoParam;
}

export function KavappPrimeCostHeader({
    lastSyncDate,
    previousSyncDate,
    isSyncing,
    onSyncPrimeCost,
}: KavappPrimeCostHeaderProps) {
    const [selectKey, setSelectKey] = useState(0);

    const handleAction = (value: string) => {
        if (value === headerActionValues.syncPrimeCost) onSyncPrimeCost();

        setSelectKey((key) => key + 1);
    };

    return (
        <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
                {isSyncing ? (
                    <Text className="text-muted-foreground text-sm">{kavappPrimeCostMessages.syncing}</Text>
                ) : lastSyncDate ? (
                    <Text className="text-muted-foreground text-sm">
                        {getLastSyncText(lastSyncDate, previousSyncDate)}
                    </Text>
                ) : (
                    <Text className="text-muted-foreground text-sm">{kavappPrimeCostMessages.notSynced}</Text>
                )}
            </div>
            <div className="flex items-center gap-2">
                <Select
                    key={selectKey}
                    options={[
                        {
                            value: headerActionValues.syncPrimeCost,
                            label: kavappPrimeCostMessages.syncAction,
                            disabled: isSyncing,
                        },
                    ]}
                    placeholder="•••"
                    onValueChange={handleAction}
                />
            </div>
        </div>
    );
}

function getLastSyncText(lastSyncDate: string, previousSyncDate: string | null) {
    const lastSyncText = kavappPrimeCostMessages.lastSync(formatDateToDateTime(lastSyncDate));

    if (!previousSyncDate) return lastSyncText;

    return `${lastSyncText} (${kavappPrimeCostMessages.comparedTo(formatDateToDateTime(previousSyncDate))})`;
}
