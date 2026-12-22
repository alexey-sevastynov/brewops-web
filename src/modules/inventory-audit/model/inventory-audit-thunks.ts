import { AxiosError } from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

import { apiEndpointNames } from "@/shared/constants/api-endpoint-name";
import { createOne, deleteOne, getAll, updateOne } from "@/shared/services/crud-service";
import { convertToApiError } from "@/shared/lib/api-error";
import { shouldFetchList, trackListRequest } from "@/shared/lib/redux/request-cache";
import { pickDefined } from "@/shared/utils/pick-defined";
import { WithRejectValue } from "@/modules/auth/types/with-reject-value";
import { InventoryAudit } from "@/modules/inventory-audit/types/inventory-audit";
import { WithCoffeeShopId } from "@/shared/types/with-coffee-shop-id";
import type { RootState } from "@/store";

type CreateInventoryAuditDto = Pick<
    InventoryAudit,
    "title" | "shortageAmount" | "surplusAmount" | "validFrom" | "validTo" | "description" | "receiptUrl"
>;

const inventoryAuditEditableFields = [
    "title",
    "shortageAmount",
    "surplusAmount",
    "validFrom",
    "validTo",
    "description",
    "receiptUrl",
] as const satisfies readonly (keyof CreateInventoryAuditDto)[];

function toInventoryAuditPayload(
    inventoryAudit: InventoryAudit | CreateInventoryAuditDto,
): CreateInventoryAuditDto {
    return pickDefined(inventoryAudit, inventoryAuditEditableFields);
}

interface CreateInventoryAuditPayload extends WithCoffeeShopId {
    inventoryAudit: CreateInventoryAuditDto;
}

interface UpdateInventoryAuditPayload extends WithCoffeeShopId {
    inventoryAudit: InventoryAudit;
}

interface DeleteInventoryAuditPayload extends WithCoffeeShopId {
    id: string;
}

export const getAllInventoryAudits = createAsyncThunk<
    InventoryAudit[],
    string,
    { rejectValue: AxiosError; state: Pick<RootState, "inventoryAudit"> }
>(
    "allInventoryAudits",
    async (coffeeShopId) => {
        const endpoint = apiEndpointNames.inventoryAudits(coffeeShopId);

        return trackListRequest(endpoint, () => getAll<InventoryAudit>(endpoint));
    },
    {
        condition: (coffeeShopId, { getState }) =>
            shouldFetchList({
                state: getState().inventoryAudit,
                key: apiEndpointNames.inventoryAudits(coffeeShopId),
                coffeeShopId,
            }),
    },
);

export const createInventoryAudit = createAsyncThunk<
    InventoryAudit,
    CreateInventoryAuditPayload,
    WithRejectValue
>("createInventoryAudit", async ({ coffeeShopId, inventoryAudit }, { rejectWithValue }) => {
    try {
        const response = await createOne<CreateInventoryAuditDto, InventoryAudit>(
            apiEndpointNames.inventoryAudits(coffeeShopId),
            toInventoryAuditPayload(inventoryAudit),
        );

        return response;
    } catch (error: unknown) {
        return rejectWithValue(convertToApiError(error));
    }
});

export const updateInventoryAudit = createAsyncThunk<
    InventoryAudit,
    UpdateInventoryAuditPayload,
    WithRejectValue
>("updateInventoryAudit", async ({ coffeeShopId, inventoryAudit }, { rejectWithValue }) => {
    try {
        const response = await updateOne<CreateInventoryAuditDto, InventoryAudit>(
            apiEndpointNames.inventoryAudits(coffeeShopId),
            inventoryAudit._id,
            toInventoryAuditPayload(inventoryAudit),
        );

        return response;
    } catch (error: unknown) {
        return rejectWithValue(convertToApiError(error));
    }
});

export const deleteInventoryAudit = createAsyncThunk<
    InventoryAudit,
    DeleteInventoryAuditPayload,
    WithRejectValue
>("deleteInventoryAudit", async ({ coffeeShopId, id }, { rejectWithValue }) => {
    try {
        const response = await deleteOne<InventoryAudit>(apiEndpointNames.inventoryAudits(coffeeShopId), id);

        return response;
    } catch (error: unknown) {
        return rejectWithValue(convertToApiError(error));
    }
});
