import { createSlice } from "@reduxjs/toolkit";
import {
    getKavappPrices,
    getLatestKavappPriceSnapshot,
    syncKavappPrices,
} from "@/modules/kavapp-price-tracking/model/kavapp-price-thunks";
import { KavappPriceResponse, KavappPriceSnapshot } from "@/modules/kavapp-price-tracking/types/kavapp-price";

interface KavappPriceState {
    prices: KavappPriceResponse | null;
    latestSnapshot: KavappPriceSnapshot | null;
    loading: boolean;
    syncing: boolean;
}

const initialState: KavappPriceState = { prices: null, latestSnapshot: null, loading: false, syncing: false };

const kavappPriceSlice = createSlice({
    name: "kavappPrices",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getKavappPrices.pending, (state) => { state.loading = true; })
            .addCase(getKavappPrices.fulfilled, (state, action) => { state.prices = action.payload; state.loading = false; })
            .addCase(getKavappPrices.rejected, (state) => { state.loading = false; })
            .addCase(getLatestKavappPriceSnapshot.fulfilled, (state, action) => { state.latestSnapshot = action.payload; })
            .addCase(syncKavappPrices.pending, (state) => { state.syncing = true; })
            .addCase(syncKavappPrices.fulfilled, (state, action) => {
                state.latestSnapshot = action.payload.snapshot;
                state.prices = action.payload.snapshot.prices;
                state.syncing = false;
            })
            .addCase(syncKavappPrices.rejected, (state) => { state.syncing = false; });
    },
});

export default kavappPriceSlice.reducer;
