import { ActionReducerMapBuilder } from "@reduxjs/toolkit";
import type { KavappPrimeCostState } from "@/modules/kavapp-prime-cost/model/kavapp-prime-cost-slice";
import {
    getKavappPrimeCost,
    syncKavappPrimeCost,
} from "@/modules/kavapp-prime-cost/model/kavapp-prime-cost-thunks";

export const kavappPrimeCostExtraReducers = (builder: ActionReducerMapBuilder<KavappPrimeCostState>) => {
    builder
        .addCase(getKavappPrimeCost.pending, (state, action) => {
            state.coffeeShopId = action.meta.arg.coffeeShopId;
            state.primeCost = null;
            state.loading = true;
            state.error = null;
        })
        .addCase(getKavappPrimeCost.fulfilled, (state, action) => {
            if (action.meta.arg.coffeeShopId !== state.coffeeShopId) return;

            if (state.primeCost === null && action.payload.syncedAt) {
                state.primeCost = action.payload;
            }

            state.loading = state.syncing && state.primeCost === null;
        })
        .addCase(getKavappPrimeCost.rejected, (state, action) => {
            if (action.meta.arg.coffeeShopId !== state.coffeeShopId) return;

            state.loading = state.syncing && state.primeCost === null;
            state.error = action.payload ?? null;
        })
        .addCase(syncKavappPrimeCost.pending, (state, action) => {
            state.coffeeShopId = action.meta.arg.coffeeShopId;
            state.syncing = true;
            state.loading = state.primeCost === null;
            state.error = null;
        })
        .addCase(syncKavappPrimeCost.fulfilled, (state, action) => {
            if (action.meta.arg.coffeeShopId !== state.coffeeShopId) return;

            state.primeCost = action.payload;
            state.syncing = false;
            state.loading = false;
            state.error = null;
        })
        .addCase(syncKavappPrimeCost.rejected, (state, action) => {
            if (action.meta.arg.coffeeShopId !== state.coffeeShopId) return;

            state.syncing = false;
            state.loading = false;
            state.error = action.payload ?? null;
        });
};
