import { apiClient } from "@/shared/lib/axios";
import { apiEndpointNames } from "@/shared/constants/api-endpoint-name";
import type {
    TableAnalysisPayload,
    TableAnalysisResult,
    TableAnalysisStatus,
} from "@/modules/ai-analysis/types/table-analysis";

export async function fetchTableAnalysisStatus(coffeeShopId: string, profileKey?: string) {
    const { data } = await apiClient.get<TableAnalysisStatus>(
        apiEndpointNames.aiTableAnalysisStatus(coffeeShopId),
        profileKey ? { params: { profileKey } } : undefined,
    );

    return data;
}

export async function analyzeTable(coffeeShopId: string, payload: TableAnalysisPayload) {
    const { data } = await apiClient.post<TableAnalysisResult>(
        apiEndpointNames.aiTableAnalysis(coffeeShopId),
        payload,
    );

    return data;
}

export async function sendTableAnalysisToTelegram(coffeeShopId: string, text: string) {
    const { data } = await apiClient.post<{ sent: number }>(
        apiEndpointNames.aiTableAnalysisTelegram(coffeeShopId),
        { text },
    );

    return data;
}
