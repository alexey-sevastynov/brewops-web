import { configureStore } from "@reduxjs/toolkit";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { clearListCache, listCacheTtlMs } from "@/shared/lib/redux/request-cache";
import employeeReducer from "@/modules/employee/model/employee-slice";
import { deleteEmployee, getAllEmployees } from "@/modules/employee/model/employee-thunks";
import { Employee } from "@/modules/employee/types/employee";

type ApiGetMock = (url: string) => Promise<{ data: unknown }>;

const { getAllMock, deleteMock } = vi.hoisted(() => ({
    getAllMock: vi.fn<ApiGetMock>(),
    deleteMock: vi.fn<ApiGetMock>(),
}));

vi.mock("@/shared/lib/axios", () => ({
    apiClient: {
        get: getAllMock,
        post: vi.fn(),
        patch: vi.fn(),
        delete: deleteMock,
    },
}));

const firstShopId = "coffee-shop-1";
const secondShopId = "coffee-shop-2";
const employeesEndpoint = `/coffee-shops/${firstShopId}/employees`;

const firstShopEmployees = [{ _id: "employee-1", name: "Олена" }] as Employee[];
const secondShopEmployees = [{ _id: "employee-2", name: "Іван" }] as Employee[];

function createStore() {
    return configureStore({
        reducer: {
            employee: employeeReducer,
        },
    });
}

beforeEach(() => {
    clearListCache();
    getAllMock.mockReset();
    deleteMock.mockReset();
});

afterEach(() => {
    vi.restoreAllMocks();
});

describe("getAllEmployees request cache", () => {
    it("loads employees once for concurrent dispatches and skips fresh cache", async () => {
        const store = createStore();
        let resolveGet: (value: { data: unknown }) => void = () => {};

        getAllMock.mockImplementation(
            () =>
                new Promise((resolve) => {
                    resolveGet = resolve;
                }),
        );

        const firstRequest = store.dispatch(getAllEmployees(firstShopId));
        const secondRequest = store.dispatch(getAllEmployees(firstShopId));

        expect(getAllMock).toHaveBeenCalledTimes(1);
        expect(store.getState().employee.loading).toBe(true);

        resolveGet({ data: firstShopEmployees });
        await Promise.all([firstRequest, secondRequest]);

        expect(store.getState().employee.data).toEqual(firstShopEmployees);
        expect(store.getState().employee.loading).toBe(false);

        await store.dispatch(getAllEmployees(firstShopId));

        expect(getAllMock).toHaveBeenCalledTimes(1);
        expect(store.getState().employee.data).toEqual(firstShopEmployees);
    });

    it("refetches when the cache ttl expires", async () => {
        const store = createStore();
        const nowSpy = vi.spyOn(Date, "now").mockReturnValue(1_000);

        getAllMock.mockResolvedValue({ data: firstShopEmployees });

        await store.dispatch(getAllEmployees(firstShopId));
        expect(getAllMock).toHaveBeenCalledTimes(1);

        nowSpy.mockReturnValue(1_000 + listCacheTtlMs);
        await store.dispatch(getAllEmployees(firstShopId));

        expect(getAllMock).toHaveBeenCalledTimes(2);
    });
});

describe("getAllEmployees cache invalidation and races", () => {
    it("refetches after a mutation invalidates the cache", async () => {
        const store = createStore();

        getAllMock.mockResolvedValue({ data: firstShopEmployees });
        deleteMock.mockResolvedValue({ data: firstShopEmployees[0] });

        await store.dispatch(getAllEmployees(firstShopId));
        expect(getAllMock).toHaveBeenCalledTimes(1);

        await store.dispatch(deleteEmployee({ coffeeShopId: firstShopId, id: "employee-1" })).unwrap();
        await store.dispatch(getAllEmployees(firstShopId));

        expect(getAllMock).toHaveBeenCalledTimes(2);
    });

    it("ignores a stale response from a previously selected coffee shop", async () => {
        const store = createStore();
        const resolvers: ((value: { data: unknown }) => void)[] = [];

        getAllMock.mockImplementation(
            () =>
                new Promise((resolve) => {
                    resolvers.push(resolve);
                }),
        );

        const firstShopRequest = store.dispatch(getAllEmployees(firstShopId));
        const secondShopRequest = store.dispatch(getAllEmployees(secondShopId));

        expect(getAllMock).toHaveBeenCalledTimes(2);
        expect(getAllMock).toHaveBeenNthCalledWith(1, employeesEndpoint);
        expect(getAllMock).toHaveBeenNthCalledWith(2, `/coffee-shops/${secondShopId}/employees`);

        resolvers[0]({ data: firstShopEmployees });
        await firstShopRequest;

        expect(store.getState().employee.data).toEqual([]);
        expect(store.getState().employee.loading).toBe(true);

        resolvers[1]({ data: secondShopEmployees });
        await secondShopRequest;

        expect(store.getState().employee.data).toEqual(secondShopEmployees);
        expect(store.getState().employee.loading).toBe(false);
        expect(store.getState().employee.coffeeShopId).toBe(secondShopId);
    });
});
