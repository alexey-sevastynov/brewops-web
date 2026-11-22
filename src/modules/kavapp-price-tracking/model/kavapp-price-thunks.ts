import { AxiosError } from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { convertToApiError } from "@/shared/lib/api-error";
import { WithRejectValue } from "@/modules/auth/types/with-reject-value";
import { KavappPriceResponse, KavappPriceSnapshot } from "@/modules/kavapp-price-tracking/types/kavapp-price";
import {
    fetchKavappPrices,
    fetchLatestKavappPriceSnapshot,
    syncKavappPrices as syncKavappPricesApi,
} from "@/modules/kavapp-price-tracking/services/kavapp-price-api";

export const getKavappPrices = createAsyncThunk<KavappPriceResponse, { coffeeShopId: string }, { rejectValue: AxiosError }>(
    "kavappPrices/getCurrent",
    async ({ coffeeShopId }) => fetchKavappPrices(coffeeShopId),
);

export const getLatestKavappPriceSnapshot = createAsyncThunk<
    KavappPriceSnapshot | null,
    { coffeeShopId: string },
    { rejectValue: AxiosError }
>("kavappPrices/getLatestSnapshot", async ({ coffeeShopId }) => fetchLatestKavappPriceSnapshot(coffeeShopId));

export const syncKavappPrices = createAsyncThunk<
    { snapshot: KavappPriceSnapshot; changedCount: number },
    { coffeeShopId: string },
    WithRejectValue
>("kavappPrices/sync", async ({ coffeeShopId }, { rejectWithValue }) => {
    try {
        return await syncKavappPricesApi(coffeeShopId);
    } catch (error: unknown) {
        return rejectWithValue(convertToApiError(error));
    }
});
