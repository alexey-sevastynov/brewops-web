import { createSlice } from "@reduxjs/toolkit";
import { ApiError } from "@/shared/types/api-error/api-error-type";
import { privat24ExtraReducers } from "@/modules/privat24/model/privat24-extra-reducers";
import {
    Privat24OverviewResponse,
    Privat24StatusResponse,
} from "@/modules/privat24/types/privat24";

export interface Privat24State {
    overview: Privat24OverviewResponse | null;
    status: Privat24StatusResponse | null;
    loading: boolean;
    error: ApiError | null;
}

const initialState: Privat24State = {
    overview: null,
    status: null,
    loading: false,
    error: null,
};

const privat24Slice = createSlice({
    name: "privat24",
    initialState,
    reducers: {},
    extraReducers: privat24ExtraReducers,
});

export default privat24Slice.reducer;
