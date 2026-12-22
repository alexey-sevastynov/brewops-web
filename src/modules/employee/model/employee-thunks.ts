import { AxiosError } from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiEndpointNames } from "@/shared/constants/api-endpoint-name";
import { createOne, deleteOne, getAll, updateOne } from "@/shared/services/crud-service";
import { convertToApiError } from "@/shared/lib/api-error";
import { shouldFetchList, trackListRequest } from "@/shared/lib/redux/request-cache";
import { pickDefined } from "@/shared/utils/pick-defined";
import { WithCoffeeShopId } from "@/shared/types/with-coffee-shop-id";
import { WithRejectValue } from "@/modules/auth/types/with-reject-value";
import { Employee } from "@/modules/employee/types/employee";
import type { RootState } from "@/store";

type CreateEmployeeDto = Pick<
    Employee,
    | "name"
    | "position"
    | "fixedSalary"
    | "isActive"
    | "phone"
    | "birthDate"
    | "employmentStartDate"
    | "employmentEndDate"
>;

const employeeEditableFields = [
    "name",
    "position",
    "fixedSalary",
    "isActive",
    "phone",
    "birthDate",
    "employmentStartDate",
    "employmentEndDate",
] as const satisfies readonly (keyof CreateEmployeeDto)[];

function toEmployeePayload(employee: Employee | CreateEmployeeDto): CreateEmployeeDto {
    return pickDefined(employee, employeeEditableFields);
}

interface CreateEmployeePayload extends WithCoffeeShopId {
    employee: CreateEmployeeDto;
}

interface UpdateEmployeePayload extends WithCoffeeShopId {
    employee: Employee;
}

interface DeleteEmployeePayload extends WithCoffeeShopId {
    id: string;
}

export const getAllEmployees = createAsyncThunk<
    Employee[],
    string,
    { rejectValue: AxiosError; state: Pick<RootState, "employee"> }
>(
    "allEmployees",
    async (coffeeShopId) => {
        const endpoint = apiEndpointNames.employees(coffeeShopId);

        return trackListRequest(endpoint, () => getAll<Employee>(endpoint));
    },
    {
        condition: (coffeeShopId, { getState }) =>
            shouldFetchList({
                state: getState().employee,
                key: apiEndpointNames.employees(coffeeShopId),
                coffeeShopId,
            }),
    },
);

export const createEmployee = createAsyncThunk<Employee, CreateEmployeePayload, WithRejectValue>(
    "createEmployee",
    async ({ coffeeShopId, employee }, { rejectWithValue }) => {
        try {
            const response = await createOne<CreateEmployeeDto, Employee>(
                apiEndpointNames.employees(coffeeShopId),
                toEmployeePayload(employee),
            );

            return response;
        } catch (error: unknown) {
            return rejectWithValue(convertToApiError(error));
        }
    },
);

export const updateEmployee = createAsyncThunk<Employee, UpdateEmployeePayload, WithRejectValue>(
    "updateEmployee",
    async ({ coffeeShopId, employee }, { rejectWithValue }) => {
        try {
            const response = await updateOne<CreateEmployeeDto, Employee>(
                apiEndpointNames.employees(coffeeShopId),
                employee._id,
                toEmployeePayload(employee),
            );

            return response;
        } catch (error: unknown) {
            return rejectWithValue(convertToApiError(error));
        }
    },
);

export const deleteEmployee = createAsyncThunk<Employee, DeleteEmployeePayload, WithRejectValue>(
    "deleteEmployee",
    async ({ coffeeShopId, id }, { rejectWithValue }) => {
        try {
            const response = await deleteOne<Employee>(apiEndpointNames.employees(coffeeShopId), id);

            return response;
        } catch (error: unknown) {
            return rejectWithValue(convertToApiError(error));
        }
    },
);
