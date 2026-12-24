import { ActionReducerMapBuilder } from "@reduxjs/toolkit";
import { Privat24State } from "@/modules/privat24/model/privat24-slice";
import { getPrivat24Overview, getPrivat24Status } from "@/modules/privat24/model/privat24-thunks";

export function privat24ExtraReducers(builder: ActionReducerMapBuilder<Privat24State>) {
    builder
        .addCase(getPrivat24Overview.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(getPrivat24Overview.fulfilled, (state, action) => {
            state.loading = false;
            state.overview = action.payload;
        })
        .addCase(getPrivat24Overview.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload ?? null;
        })
        .addCase(getPrivat24Status.fulfilled, (state, action) => {
            state.status = action.payload;
        });
}
