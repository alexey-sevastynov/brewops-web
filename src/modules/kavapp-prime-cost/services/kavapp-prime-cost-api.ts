import { apiClient } from "@/shared/lib/axios";
import { apiEndpointNames } from "@/shared/constants/api-endpoint-name";
import { KavappPrimeCostResponse } from "@/modules/kavapp-prime-cost/types/kavapp-prime-cost-response";

export async function fetchKavappPrimeCost(coffeeShopId: string) {
    const { data } = await apiClient.get<KavappPrimeCostResponse>(
        apiEndpointNames.kavappPrimeCost(coffeeShopId),
    );

    return data;
}

export async function syncKavappPrimeCost(coffeeShopId: string) {
    const { data } = await apiClient.post<KavappPrimeCostResponse>(
        apiEndpointNames.kavappPrimeCostSync(coffeeShopId),
        null,
    );

    return data;
}
