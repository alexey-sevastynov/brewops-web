import { useEffect, useState } from "react";
import type { TableAnalysisStatus, TableAnalysisUsage } from "@/modules/ai-analysis/types/table-analysis";
import { fetchTableAnalysisStatus } from "@/modules/ai-analysis/services/table-analysis-api";

export function useAnalysisStatus(coffeeShopId: string, profileKey?: string) {
    const [status, setStatus] = useState<TableAnalysisStatus | null>(null);
    const [usage, setUsage] = useState<TableAnalysisUsage | null>(null);

    useEffect(() => {
        let isActive = true;

        fetchTableAnalysisStatus(coffeeShopId, profileKey)
            .then((statusData) => {
                if (!isActive) return;

                setStatus(statusData);
                setUsage(statusData.usage);
            })
            .catch(() => undefined);

        return () => {
            isActive = false;
        };
    }, [coffeeShopId, profileKey]);

    return { status, usage, setUsage };
}
