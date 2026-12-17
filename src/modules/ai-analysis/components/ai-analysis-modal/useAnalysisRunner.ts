import { useCallback, useState } from "react";
import { Table } from "@tanstack/react-table";
import { convertToApiError } from "@/shared/lib/api-error";
import type {
    TableAnalysisResult,
    TableAnalysisUsage,
} from "@/modules/ai-analysis/types/table-analysis";
import { analyzeTable } from "@/modules/ai-analysis/services/table-analysis-api";
import { buildTableAnalysisPayload } from "@/modules/ai-analysis/components/ai-analysis-modal/aiAnalysisModal.funcs";

export type AnalysisPhase = "idle" | "loading" | "answer";

export interface ActiveAnalysisRequest {
    label: string;
    presetId?: string;
}

interface AnalysisRunOptions {
    prompt?: string;
    presetId?: string;
}

export function useAnalysisRunner<TData>(
    reactTable: Table<TData>,
    coffeeShopId: string,
    onUsageChange: (usage: TableAnalysisUsage) => void,
    onLimitReached: () => void,
) {
    const [phase, setPhase] = useState<AnalysisPhase>("idle");
    const [activeRequest, setActiveRequest] = useState<ActiveAnalysisRequest | null>(null);
    const [result, setResult] = useState<TableAnalysisResult | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const run = useCallback(
        async (label: string, options: AnalysisRunOptions): Promise<boolean> => {
            setPhase("loading");
            setActiveRequest({ label, presetId: options.presetId });
            setErrorMessage(null);
            setResult(null);

            try {
                const payload = buildTableAnalysisPayload(reactTable, options);
                const analysisResult = await analyzeTable(coffeeShopId, payload);

                setResult(analysisResult);
                onUsageChange(analysisResult.usage);
                setPhase("answer");

                return true;
            } catch (error) {
                const apiError = convertToApiError(error);

                setErrorMessage(apiError.message);
                setPhase("idle");

                if (apiError.statusCode === 429) onLimitReached();

                return false;
            }
        },
        [coffeeShopId, onLimitReached, onUsageChange, reactTable],
    );

    const back = useCallback(() => {
        setPhase("idle");
        setResult(null);
        setActiveRequest(null);
        setErrorMessage(null);
    }, []);

    return { phase, activeRequest, result, errorMessage, run, back };
}
