import { AxiosError } from "axios";
import { apiEndpointNames } from "@/shared/constants/api-endpoint-name";
import { createOne, deleteOne, getAll, updateOne } from "@/shared/services/crud-service";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { convertToApiError } from "@/shared/lib/api-error";
import { shouldFetchList, trackListRequest } from "@/shared/lib/redux/request-cache";
import { pickDefined } from "@/shared/utils/pick-defined";
import { WithRejectValue } from "@/modules/auth/types/with-reject-value";
import { FacilityExpense } from "@/modules/facility-expense/types/facility-expense";
import type { RootState } from "@/store";

type CreateFacilityExpenseDto = Pick<
    FacilityExpense,
    "title" | "amount" | "date" | "period" | "description" | "receiptUrl"
>;

const facilityExpenseEditableFields = [
    "title",
    "amount",
    "date",
    "period",
    "description",
    "receiptUrl",
] as const satisfies readonly (keyof CreateFacilityExpenseDto)[];

function toFacilityExpensePayload(
    expense: FacilityExpense | CreateFacilityExpenseDto,
): CreateFacilityExpenseDto {
    return pickDefined(expense, facilityExpenseEditableFields);
}

interface CreateFacilityExpensePayload {
    coffeeShopId: string;
    expense: CreateFacilityExpenseDto;
}

interface UpdateFacilityExpensePayload {
    coffeeShopId: string;
    expense: FacilityExpense;
}

interface DeleteFacilityExpensePayload {
    coffeeShopId: string;
    id: string;
}

export const getAllFacilityExpenses = createAsyncThunk<
    FacilityExpense[],
    string,
    { rejectValue: AxiosError; state: Pick<RootState, "facilityExpense"> }
>(
    "allFacilityExpenses",
    async (coffeeShopId) => {
        const endpoint = apiEndpointNames.facilityExpenses(coffeeShopId);

        return trackListRequest(endpoint, () => getAll<FacilityExpense>(endpoint));
    },
    {
        condition: (coffeeShopId, { getState }) =>
            shouldFetchList({
                state: getState().facilityExpense,
                key: apiEndpointNames.facilityExpenses(coffeeShopId),
                coffeeShopId,
            }),
    },
);

export const createFacilityExpense = createAsyncThunk<
    FacilityExpense,
    CreateFacilityExpensePayload,
    WithRejectValue
>("createFacilityExpense", async ({ coffeeShopId, expense }, { rejectWithValue }) => {
    try {
        const response = await createOne<CreateFacilityExpenseDto, FacilityExpense>(
            apiEndpointNames.facilityExpenses(coffeeShopId),
            toFacilityExpensePayload(expense),
        );

        return response;
    } catch (error: unknown) {
        return rejectWithValue(convertToApiError(error));
    }
});

export const deleteFacilityExpense = createAsyncThunk<
    FacilityExpense,
    DeleteFacilityExpensePayload,
    WithRejectValue
>("deleteFacilityExpense", async ({ coffeeShopId, id }, { rejectWithValue }) => {
    try {
        const response = await deleteOne<FacilityExpense>(
            apiEndpointNames.facilityExpenses(coffeeShopId),
            id,
        );

        return response;
    } catch (error: unknown) {
        return rejectWithValue(convertToApiError(error));
    }
});

export const updateFacilityExpense = createAsyncThunk<
    FacilityExpense,
    UpdateFacilityExpensePayload,
    WithRejectValue
>("updateFacilityExpense", async ({ coffeeShopId, expense }, { rejectWithValue }) => {
    try {
        const response = await updateOne<CreateFacilityExpenseDto, FacilityExpense>(
            apiEndpointNames.facilityExpenses(coffeeShopId),
            expense._id,
            toFacilityExpensePayload(expense),
        );

        return response;
    } catch (error: unknown) {
        return rejectWithValue(convertToApiError(error));
    }
});
