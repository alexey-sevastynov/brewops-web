import { AxiosError } from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiEndpointNames } from "@/shared/constants/api-endpoint-name";
import { createOne, deleteOne, getAll, updateOne } from "@/shared/services/crud-service";
import { WithCoffeeShopId } from "@/shared/types/with-coffee-shop-id";
import { convertToApiError } from "@/shared/lib/api-error";
import { shouldFetchList, trackListRequest } from "@/shared/lib/redux/request-cache";
import { pickDefined } from "@/shared/utils/pick-defined";
import { WithRejectValue } from "@/modules/auth/types/with-reject-value";
import { OwnerWithdrawal } from "@/modules/owner-withdrawal/types/owner-withdrawal";
import type { RootState } from "@/store";

type CreateOwnerWithdrawalDto = Pick<OwnerWithdrawal, "withdrawalDate" | "amount" | "description">;

const ownerWithdrawalEditableFields = [
    "withdrawalDate",
    "amount",
    "description",
] as const satisfies readonly (keyof CreateOwnerWithdrawalDto)[];

function toOwnerWithdrawalPayload(
    withdrawal: OwnerWithdrawal | CreateOwnerWithdrawalDto,
): CreateOwnerWithdrawalDto {
    return pickDefined(withdrawal, ownerWithdrawalEditableFields);
}

interface CreateOwnerWithdrawalPayload extends WithCoffeeShopId {
    withdrawal: CreateOwnerWithdrawalDto;
}

interface UpdateOwnerWithdrawalPayload extends WithCoffeeShopId {
    withdrawal: OwnerWithdrawal;
}

interface DeleteOwnerWithdrawalPayload extends WithCoffeeShopId {
    id: string;
}

export const getAllOwnerWithdrawals = createAsyncThunk<
    OwnerWithdrawal[],
    string,
    { rejectValue: AxiosError; state: Pick<RootState, "ownerWithdrawal"> }
>(
    "allOwnerWithdrawals",
    async (coffeeShopId) => {
        const endpoint = apiEndpointNames.ownerWithdrawals(coffeeShopId);

        return trackListRequest(endpoint, () => getAll<OwnerWithdrawal>(endpoint));
    },
    {
        condition: (coffeeShopId, { getState }) =>
            shouldFetchList({
                state: getState().ownerWithdrawal,
                key: apiEndpointNames.ownerWithdrawals(coffeeShopId),
                coffeeShopId,
            }),
    },
);

export const createOwnerWithdrawal = createAsyncThunk<
    OwnerWithdrawal,
    CreateOwnerWithdrawalPayload,
    WithRejectValue
>("createOwnerWithdrawal", async ({ coffeeShopId, withdrawal }, { rejectWithValue }) => {
    try {
        const response = await createOne<CreateOwnerWithdrawalDto, OwnerWithdrawal>(
            apiEndpointNames.ownerWithdrawals(coffeeShopId),
            toOwnerWithdrawalPayload(withdrawal),
        );

        return response;
    } catch (error: unknown) {
        return rejectWithValue(convertToApiError(error));
    }
});

export const updateOwnerWithdrawal = createAsyncThunk<
    OwnerWithdrawal,
    UpdateOwnerWithdrawalPayload,
    WithRejectValue
>("updateOwnerWithdrawal", async ({ coffeeShopId, withdrawal }, { rejectWithValue }) => {
    try {
        const response = await updateOne<CreateOwnerWithdrawalDto, OwnerWithdrawal>(
            apiEndpointNames.ownerWithdrawals(coffeeShopId),
            withdrawal._id,
            toOwnerWithdrawalPayload(withdrawal),
        );

        return response;
    } catch (error: unknown) {
        return rejectWithValue(convertToApiError(error));
    }
});

export const deleteOwnerWithdrawal = createAsyncThunk<
    OwnerWithdrawal,
    DeleteOwnerWithdrawalPayload,
    WithRejectValue
>("deleteOwnerWithdrawal", async ({ coffeeShopId, id }, { rejectWithValue }) => {
    try {
        const response = await deleteOne<OwnerWithdrawal>(
            apiEndpointNames.ownerWithdrawals(coffeeShopId),
            id,
        );

        return response;
    } catch (error: unknown) {
        return rejectWithValue(convertToApiError(error));
    }
});
