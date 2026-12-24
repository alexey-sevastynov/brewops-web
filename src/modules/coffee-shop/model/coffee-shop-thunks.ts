import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiClient } from "@/shared/lib/axios";
import { apiEndpointNames } from "@/shared/constants/api-endpoint-name";
import { convertToApiError } from "@/shared/lib/api-error";
import { WithRejectValue } from "@/modules/auth/types/with-reject-value";
import { CoffeeShop } from "@/modules/coffee-shop/types/coffee-shop";
import { pickDefined } from "@/shared/utils/pick-defined";

type CoffeeShopInput = Pick<CoffeeShop, "name"> &
    Partial<
        Pick<
            CoffeeShop,
            | "address"
            | "description"
            | "isActive"
            | "workStartDate"
            | "workEndDate"
            | "telegramChatId"
            | "kavappEmail"
            | "kavappPassword"
            | "kavappPointId"
            | "privat24ClientId"
            | "privat24Token"
            | "privat24Iban"
        >
    >;

const coffeeShopEditableFields = [
    "name",
    "address",
    "description",
    "isActive",
    "workStartDate",
    "workEndDate",
    "telegramChatId",
    "kavappEmail",
    "kavappPassword",
    "kavappPointId",
    "privat24ClientId",
    "privat24Token",
    "privat24Iban",
] as const satisfies readonly (keyof CoffeeShopInput)[];

function toCoffeeShopPayload(coffeeShop: CoffeeShop | CoffeeShopInput) {
    const payload = pickDefined(coffeeShop, coffeeShopEditableFields);

    // Integration secrets are write-only: only a newly typed value is sent.
    // Empty strings mean "keep the stored secret" and are dropped so they
    // cannot overwrite encrypted credentials on the server.
    if (payload.kavappPassword !== undefined && !payload.kavappPassword.trim()) {
        delete payload.kavappPassword;
    }

    if (payload.privat24ClientId !== undefined && !payload.privat24ClientId.trim()) {
        delete payload.privat24ClientId;
    }

    if (payload.privat24Token !== undefined && !payload.privat24Token.trim()) {
        delete payload.privat24Token;
    }

    return payload;
}

export const getCoffeeShops = createAsyncThunk<CoffeeShop[], string, WithRejectValue>(
    "coffeeShop/getCoffeeShops",
    async (_, { rejectWithValue }) => {
        try {
            const { data } = await apiClient.get<CoffeeShop[]>(apiEndpointNames.coffeeShops);

            return data;
        } catch (error) {
            return rejectWithValue(convertToApiError(error));
        }
    },
);

export const createCoffeeShop = createAsyncThunk<
    CoffeeShop,
    { workspaceId: string; coffeeShop: CoffeeShopInput },
    WithRejectValue
>("coffeeShop/createCoffeeShop", async ({ coffeeShop }, { rejectWithValue }) => {
    try {
        const { data } = await apiClient.post<CoffeeShop>(
            apiEndpointNames.coffeeShops,
            toCoffeeShopPayload(coffeeShop),
        );

        return data;
    } catch (error) {
        return rejectWithValue(convertToApiError(error));
    }
});

export const updateCoffeeShop = createAsyncThunk<
    CoffeeShop,
    { workspaceId: string; coffeeShop: CoffeeShop },
    WithRejectValue
>("coffeeShop/updateCoffeeShop", async ({ coffeeShop }, { rejectWithValue }) => {
    try {
        const { data } = await apiClient.patch<CoffeeShop>(
            `${apiEndpointNames.coffeeShops}/${coffeeShop._id}`,
            toCoffeeShopPayload(coffeeShop),
        );

        return data;
    } catch (error) {
        return rejectWithValue(convertToApiError(error));
    }
});

export const deleteCoffeeShop = createAsyncThunk<{ success: boolean; id: string }, string, WithRejectValue>(
    "coffeeShop/deleteCoffeeShop",
    async (id, { rejectWithValue }) => {
        try {
            await apiClient.delete(`${apiEndpointNames.coffeeShops}/${id}`);

            return { success: true, id };
        } catch (error) {
            return rejectWithValue(convertToApiError(error));
        }
    },
);
