import { createAsyncThunk } from "@reduxjs/toolkit";
import { convertToApiError } from "@/shared/lib/api-error";
import { WithRejectValue } from "@/modules/auth/types/with-reject-value";
import {
    Privat24OverviewResponse,
    Privat24StatusResponse,
} from "@/modules/privat24/types/privat24";
import {
    FetchPrivat24OverviewParams,
    fetchPrivat24Overview,
    fetchPrivat24Status,
} from "@/modules/privat24/services/privat24-api";

export const getPrivat24Overview = createAsyncThunk<
    Privat24OverviewResponse,
    { coffeeShopId: string } & FetchPrivat24OverviewParams,
    WithRejectValue
>("privat24/getOverview", async ({ coffeeShopId, startDate, endDate, iban }, { rejectWithValue }) => {
    try {
        return await fetchPrivat24Overview(coffeeShopId, { startDate, endDate, iban });
    } catch (error: unknown) {
        return rejectWithValue(convertToApiError(error));
    }
});

export const getPrivat24Status = createAsyncThunk<
    Privat24StatusResponse,
    { coffeeShopId: string },
    WithRejectValue
>("privat24/getStatus", async ({ coffeeShopId }, { rejectWithValue }) => {
    try {
        return await fetchPrivat24Status(coffeeShopId);
    } catch (error: unknown) {
        return rejectWithValue(convertToApiError(error));
    }
});
