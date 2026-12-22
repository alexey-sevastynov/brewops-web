import { AxiosError } from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiClient } from "@/shared/lib/axios";
import { apiEndpointNames } from "@/shared/constants/api-endpoint-name";
import { createOne, deleteOne, getAll, updateOne } from "@/shared/services/crud-service";
import { convertToApiError } from "@/shared/lib/api-error";
import { shouldFetchList, trackListRequest } from "@/shared/lib/redux/request-cache";
import { pickDefined } from "@/shared/utils/pick-defined";
import { WithRejectValue } from "@/modules/auth/types/with-reject-value";
import { DailyReport } from "@/modules/daily-report/types/daily-report";
import { WithCoffeeShopId } from "@/shared/types/with-coffee-shop-id";
import type { RootState } from "@/store";

type CreateDailyReportDto = Pick<
    DailyReport,
    | "date"
    | "cashRevenue"
    | "terminalRevenue"
    | "employee"
    | "costOfGoods"
    | "productWriteOffs"
    | "employeeBonus"
    | "description"
>;

const dailyReportEditableFields = [
    "date",
    "cashRevenue",
    "terminalRevenue",
    "employee",
    "costOfGoods",
    "productWriteOffs",
    "employeeBonus",
    "description",
] as const satisfies readonly (keyof CreateDailyReportDto)[];

function toDailyReportPayload(dailyReport: DailyReport | CreateDailyReportDto): CreateDailyReportDto {
    return pickDefined(dailyReport, dailyReportEditableFields);
}

interface CreateDailyReportPayload extends WithCoffeeShopId {
    dailyReport: CreateDailyReportDto;
}

interface UpdateDailyReportPayload extends WithCoffeeShopId {
    dailyReport: DailyReport;
}

interface DeleteDailyReportPayload extends WithCoffeeShopId {
    id: string;
}

interface DailyReportKavappSyncData {
    cashRevenue: number;
    terminalRevenue: number;
    costOfGoods: number;
    productWriteOffs: number;
    totalChecks: number;
    averageCheck: number;
    totalItemsSold: number;
    itemsPerCheck: number;
}

interface FetchKavappSyncPayload extends WithCoffeeShopId {
    date: string;
}

export const getAllDailyReports = createAsyncThunk<
    DailyReport[],
    string,
    { rejectValue: AxiosError; state: Pick<RootState, "dailyReport"> }
>(
    "allDailyReports",
    async (coffeeShopId) => {
        const endpoint = apiEndpointNames.dailyReports(coffeeShopId);

        return trackListRequest(endpoint, () => getAll<DailyReport>(endpoint));
    },
    {
        condition: (coffeeShopId, { getState }) =>
            shouldFetchList({
                state: getState().dailyReport,
                key: apiEndpointNames.dailyReports(coffeeShopId),
                coffeeShopId,
            }),
    },
);

export const createDailyReport = createAsyncThunk<DailyReport, CreateDailyReportPayload, WithRejectValue>(
    "createDailyReport",
    async ({ coffeeShopId, dailyReport }, { rejectWithValue }) => {
        try {
            const response = await createOne<CreateDailyReportDto, DailyReport>(
                apiEndpointNames.dailyReports(coffeeShopId),
                toDailyReportPayload(dailyReport),
            );

            return response;
        } catch (error: unknown) {
            return rejectWithValue(convertToApiError(error));
        }
    },
);

export const updateDailyReport = createAsyncThunk<DailyReport, UpdateDailyReportPayload, WithRejectValue>(
    "updateDailyReport",
    async ({ coffeeShopId, dailyReport }, { rejectWithValue }) => {
        try {
            const response = await updateOne<CreateDailyReportDto, DailyReport>(
                apiEndpointNames.dailyReports(coffeeShopId),
                dailyReport._id,
                toDailyReportPayload(dailyReport),
            );

            return response;
        } catch (error: unknown) {
            return rejectWithValue(convertToApiError(error));
        }
    },
);

export const deleteDailyReport = createAsyncThunk<DailyReport, DeleteDailyReportPayload, WithRejectValue>(
    "deleteDailyReport",
    async ({ coffeeShopId, id }, { rejectWithValue }) => {
        try {
            const response = await deleteOne<DailyReport>(apiEndpointNames.dailyReports(coffeeShopId), id);
            return response;
        } catch (error: unknown) {
            return rejectWithValue(convertToApiError(error));
        }
    },
);

export const fetchDailyReportKavappSync = createAsyncThunk<
    DailyReportKavappSyncData,
    FetchKavappSyncPayload,
    WithRejectValue
>("fetchDailyReportKavappSync", async ({ coffeeShopId, date }, { rejectWithValue }) => {
    try {
        const { data } = await apiClient.get<DailyReportKavappSyncData>(
            apiEndpointNames.dailyReportsSyncKavapp(coffeeShopId, date),
        );

        return data;
    } catch (error: unknown) {
        return rejectWithValue(convertToApiError(error));
    }
});
