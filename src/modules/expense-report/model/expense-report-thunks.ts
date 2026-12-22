import { AxiosError } from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiEndpointNames } from "@/shared/constants/api-endpoint-name";
import { createOne, deleteOne, getAll, updateOne } from "@/shared/services/crud-service";
import { convertToApiError } from "@/shared/lib/api-error";
import { shouldFetchList, trackListRequest } from "@/shared/lib/redux/request-cache";
import { pickDefined } from "@/shared/utils/pick-defined";
import { WithRejectValue } from "@/modules/auth/types/with-reject-value";
import { ExpenseReport } from "@/modules/expense-report/types/expense-report";
import type { RootState } from "@/store";

type CreateExpenseReportDto = Pick<
    ExpenseReport,
    "title" | "amount" | "type" | "date" | "validFrom" | "validTo" | "description" | "receiptUrl"
>;

const expenseReportEditableFields = [
    "title",
    "amount",
    "type",
    "date",
    "validFrom",
    "validTo",
    "description",
    "receiptUrl",
] as const satisfies readonly (keyof CreateExpenseReportDto)[];

function toExpenseReportPayload(
    expenseReport: ExpenseReport | CreateExpenseReportDto,
): CreateExpenseReportDto {
    return pickDefined(expenseReport, expenseReportEditableFields);
}

interface CreateExpenseReportPayload {
    coffeeShopId: string;
    expenseReport: CreateExpenseReportDto;
}
interface UpdateExpenseReportPayload {
    coffeeShopId: string;
    expenseReport: ExpenseReport;
}
interface DeleteExpenseReportPayload {
    coffeeShopId: string;
    id: string;
}

export const getAllExpenseReports = createAsyncThunk<
    ExpenseReport[],
    string,
    { rejectValue: AxiosError; state: Pick<RootState, "expenseReport"> }
>(
    "allExpenseReport",
    async (coffeeShopId) => {
        const endpoint = apiEndpointNames.expenseReports(coffeeShopId);

        return trackListRequest(endpoint, () => getAll<ExpenseReport>(endpoint));
    },
    {
        condition: (coffeeShopId, { getState }) =>
            shouldFetchList({
                state: getState().expenseReport,
                key: apiEndpointNames.expenseReports(coffeeShopId),
                coffeeShopId,
            }),
    },
);

export const createExpenseReport = createAsyncThunk<
    ExpenseReport,
    CreateExpenseReportPayload,
    WithRejectValue
>("createExpenseReport", async ({ coffeeShopId, expenseReport }, { rejectWithValue }) => {
    try {
        const response = await createOne<CreateExpenseReportDto, ExpenseReport>(
            apiEndpointNames.expenseReports(coffeeShopId),
            toExpenseReportPayload(expenseReport),
        );

        return response;
    } catch (error: unknown) {
        return rejectWithValue(convertToApiError(error));
    }
});

export const deleteExpenseReport = createAsyncThunk<
    ExpenseReport,
    DeleteExpenseReportPayload,
    WithRejectValue
>("deleteExpenseReport", async ({ coffeeShopId, id }, { rejectWithValue }) => {
    try {
        const response = await deleteOne<ExpenseReport>(apiEndpointNames.expenseReports(coffeeShopId), id);

        return response;
    } catch (error: unknown) {
        return rejectWithValue(convertToApiError(error));
    }
});

export const updateExpenseReport = createAsyncThunk<
    ExpenseReport,
    UpdateExpenseReportPayload,
    WithRejectValue
>("updateExpenseReport", async ({ coffeeShopId, expenseReport }, { rejectWithValue }) => {
    try {
        const response = await updateOne<CreateExpenseReportDto, ExpenseReport>(
            apiEndpointNames.expenseReports(coffeeShopId),
            expenseReport._id,
            toExpenseReportPayload(expenseReport),
        );

        return response;
    } catch (error: unknown) {
        return rejectWithValue(convertToApiError(error));
    }
});
