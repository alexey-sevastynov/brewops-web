import { createSlice } from "@reduxjs/toolkit";
import { ApiError } from "@/shared/types/api-error/api-error-type";
import { kavappPrimeCostExtraReducers } from "@/modules/kavapp-prime-cost/model/kavapp-prime-cost-extra-reducers";
import { KavappPrimeCostResponse } from "@/modules/kavapp-prime-cost/types/kavapp-prime-cost-response";

export interface KavappPrimeCostState {
    coffeeShopId: string | null;
    primeCost: KavappPrimeCostResponse | null;
    loading: boolean;
    syncing: boolean;
    error: ApiError | null;
}

const initialState: KavappPrimeCostState = {
    coffeeShopId: null,
    primeCost: null,
    loading: false,
    syncing: false,
    error: null,
};

const kavappPrimeCostSlice = createSlice({
    name: "kavappPrimeCost",
    initialState,
    reducers: {},
    extraReducers: kavappPrimeCostExtraReducers,
});

export default kavappPrimeCostSlice.reducer;
