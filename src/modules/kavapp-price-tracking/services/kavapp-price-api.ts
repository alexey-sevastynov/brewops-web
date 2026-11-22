import { apiClient } from "@/shared/lib/axios";
import { apiEndpointNames } from "@/shared/constants/api-endpoint-name";
import { KavappPriceResponse, KavappPriceSnapshot } from "@/modules/kavapp-price-tracking/types/kavapp-price";

export async function fetchKavappPrices(coffeeShopId: string) {
    const { data } = await apiClient.get<KavappPriceResponse>(apiEndpointNames.kavappPrices(coffeeShopId));
    return data;
}

export async function syncKavappPrices(coffeeShopId: string) {
    const { data } = await apiClient.post<{ snapshot: KavappPriceSnapshot; changedCount: number }>(
        apiEndpointNames.kavappPricesSync(coffeeShopId),
        null,
    );
    return data;
}

export async function fetchLatestKavappPriceSnapshot(coffeeShopId: string) {
    const { data } = await apiClient.get<KavappPriceSnapshot | null>(
        apiEndpointNames.kavappPriceSnapshotsLatest(coffeeShopId),
    );
    return data;
}
