import { apiClient } from "@/shared/lib/axios";
import { apiEndpointNames } from "@/shared/constants/api-endpoint-name";
import {
    Privat24OverviewResponse,
    Privat24StatusResponse,
} from "@/modules/privat24/types/privat24";

export interface FetchPrivat24OverviewParams {
    startDate?: string;
    endDate?: string;
    iban?: string;
}

export async function fetchPrivat24Overview(
    coffeeShopId: string,
    params?: FetchPrivat24OverviewParams,
) {
    const { data } = await apiClient.get<Privat24OverviewResponse>(
        apiEndpointNames.privat24Overview(coffeeShopId),
        params ? { params } : undefined,
    );

    return data;
}

export async function fetchPrivat24Status(coffeeShopId: string) {
    const { data } = await apiClient.get<Privat24StatusResponse>(
        apiEndpointNames.privat24Status(coffeeShopId),
    );

    return data;
}

export async function deletePrivat24Credentials(coffeeShopId: string) {
    const { data } = await apiClient.delete<{ success: boolean; hasPrivat24Integration: boolean }>(
        apiEndpointNames.privat24Credentials(coffeeShopId),
    );

    return data;
}
