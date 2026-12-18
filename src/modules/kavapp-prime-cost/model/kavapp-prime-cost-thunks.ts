import { createAsyncThunk } from "@reduxjs/toolkit";
import { convertToApiError } from "@/shared/lib/api-error";
import { WithRejectValue } from "@/modules/auth/types/with-reject-value";
import { KavappPrimeCostResponse } from "@/modules/kavapp-prime-cost/types/kavapp-prime-cost-response";
import {
    fetchKavappPrimeCost as fetchKavappPrimeCostApi,
    syncKavappPrimeCost as syncKavappPrimeCostApi,
} from "@/modules/kavapp-prime-cost/services/kavapp-prime-cost-api";

export const getKavappPrimeCost = createAsyncThunk<
    KavappPrimeCostResponse,
    { coffeeShopId: string },
    WithRejectValue
>("kavappPrimeCost/get", async ({ coffeeShopId }, { rejectWithValue }) => {
    try {
        return await fetchKavappPrimeCostApi(coffeeShopId);
    } catch (error: unknown) {
        return rejectWithValue(convertToApiError(error));
    }
});

export const syncKavappPrimeCost = createAsyncThunk<
    KavappPrimeCostResponse,
    { coffeeShopId: string },
    WithRejectValue
>("kavappPrimeCost/sync", async ({ coffeeShopId }, { rejectWithValue }) => {
    try {
        return await syncKavappPrimeCostApi(coffeeShopId);
    } catch (error: unknown) {
        return rejectWithValue(convertToApiError(error));
    }
});
