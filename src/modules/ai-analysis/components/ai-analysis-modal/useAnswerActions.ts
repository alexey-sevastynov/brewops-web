import { useState } from "react";
import { appToast } from "@/shared/lib/toast";
import { convertToApiError } from "@/shared/lib/api-error";
import { aiAnalysisLabels } from "@/modules/ai-analysis/constants/ai-analysis-labels";
import type { TableAnalysisResult } from "@/modules/ai-analysis/types/table-analysis";
import { sendTableAnalysisToTelegram } from "@/modules/ai-analysis/services/table-analysis-api";
import { buildAnswerPlainText } from "@/modules/ai-analysis/components/ai-analysis-modal/aiAnalysisModal.funcs";

export function useAnswerActions(result: TableAnalysisResult | null, coffeeShopId: string) {
    const [sendingTelegram, setSendingTelegram] = useState(false);

    const handleCopy = async () => {
        if (!result) return;

        try {
            await navigator.clipboard.writeText(buildAnswerPlainText(result));
            appToast.success(aiAnalysisLabels.copied);
        } catch {
            appToast.error(aiAnalysisLabels.requestFailed);
        }
    };

    const handleTelegram = async () => {
        if (!result || sendingTelegram) return;

        setSendingTelegram(true);

        try {
            await sendTableAnalysisToTelegram(coffeeShopId, buildAnswerPlainText(result));
            appToast.success(aiAnalysisLabels.telegramSent);
        } catch (error) {
            appToast.error(convertToApiError(error).message);
        } finally {
            setSendingTelegram(false);
        }
    };

    return { sendingTelegram, handleCopy, handleTelegram };
}
