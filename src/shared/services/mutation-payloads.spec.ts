import { configureStore } from "@reduxjs/toolkit";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createCoffeeShop, updateCoffeeShop } from "@/modules/coffee-shop/model/coffee-shop-thunks";
import coffeeShopReducer from "@/modules/coffee-shop/model/coffee-shop-slice";
import { CoffeeShop } from "@/modules/coffee-shop/types/coffee-shop";
import { createEmployee, updateEmployee } from "@/modules/employee/model/employee-thunks";
import employeeReducer from "@/modules/employee/model/employee-slice";
import {
    createExpenseReport,
    updateExpenseReport,
} from "@/modules/expense-report/model/expense-report-thunks";
import expenseReportReducer from "@/modules/expense-report/model/expense-report-slice";
import {
    createFacilityExpense,
    updateFacilityExpense,
} from "@/modules/facility-expense/model/facility-expense-thunks";
import facilityExpenseReducer from "@/modules/facility-expense/model/facility-expense-slice";
import {
    createInventoryAudit,
    updateInventoryAudit,
} from "@/modules/inventory-audit/model/inventory-audit-thunks";
import inventoryAuditReducer from "@/modules/inventory-audit/model/inventory-audit-slice";
import {
    createOwnerWithdrawal,
    updateOwnerWithdrawal,
} from "@/modules/owner-withdrawal/model/owner-withdrawal-thunks";
import ownerWithdrawalReducer from "@/modules/owner-withdrawal/model/owner-withdrawal-slice";

const { getMock, postMock, patchMock, deleteMock } = vi.hoisted(() => ({
    getMock: vi.fn(),
    postMock: vi.fn(),
    patchMock: vi.fn(),
    deleteMock: vi.fn(),
}));

vi.mock("@/shared/lib/axios", () => ({
    apiClient: {
        get: getMock,
        post: postMock,
        patch: patchMock,
        delete: deleteMock,
    },
}));

function createStore() {
    return configureStore({
        reducer: {
            coffeeShop: coffeeShopReducer,
            employee: employeeReducer,
            expenseReport: expenseReportReducer,
            facilityExpense: facilityExpenseReducer,
            inventoryAudit: inventoryAuditReducer,
            ownerWithdrawal: ownerWithdrawalReducer,
        },
    });
}

const coffeeShopId = "coffee-shop-1";
const timestamps = { createdAt: "2026-01-01T00:00:00.000Z", updatedAt: "2026-01-02T00:00:00.000Z" };

beforeEach(() => {
    getMock.mockReset();
    postMock.mockReset();
    patchMock.mockReset();
    deleteMock.mockReset();
    postMock.mockResolvedValue({ data: {} });
    patchMock.mockResolvedValue({ data: {} });
});

describe("coffee shop mutation payloads", () => {
    it("strips server-managed coffee shop fields", async () => {
        const store = createStore();
        const coffeeShop = {
            _id: "shop-1",
            workspaceId: "workspace-1",
            name: "Кава",
            isActive: true,
            stats: { activeEmployeesCount: 2 },
            myAccess: { role: "owner", permissions: [], isOwner: true },
            workspace: { _id: "workspace-1", name: "WS" },
            ...timestamps,
        } as unknown as CoffeeShop;
        const expectedPayload = { name: "Кава", isActive: true };

        await store.dispatch(updateCoffeeShop({ workspaceId: "workspace-1", coffeeShop })).unwrap();
        await store.dispatch(createCoffeeShop({ workspaceId: "workspace-1", coffeeShop })).unwrap();

        expect(patchMock).toHaveBeenCalledWith("/coffee-shops/shop-1", expectedPayload);
        expect(postMock).toHaveBeenCalledWith("/coffee-shops", expectedPayload);
    });

    it("does not send an empty or whitespace Kavapp password", async () => {
        const store = createStore();
        const coffeeShop = {
            _id: "shop-1",
            workspaceId: "workspace-1",
            name: "Кава",
            isActive: true,
            kavappPassword: "   ",
        } as CoffeeShop;

        await store.dispatch(updateCoffeeShop({ workspaceId: "workspace-1", coffeeShop })).unwrap();

        expect(patchMock).toHaveBeenCalledWith("/coffee-shops/shop-1", { name: "Кава", isActive: true });
    });

    it("sends a new Kavapp password unchanged", async () => {
        const store = createStore();
        const coffeeShop = {
            _id: "shop-1",
            workspaceId: "workspace-1",
            name: "Кава",
            isActive: true,
            kavappPassword: "new-secret",
        } as CoffeeShop;

        await store.dispatch(updateCoffeeShop({ workspaceId: "workspace-1", coffeeShop })).unwrap();

        expect(patchMock).toHaveBeenCalledWith("/coffee-shops/shop-1", {
            name: "Кава",
            isActive: true,
            kavappPassword: "new-secret",
        });
    });
});

describe("coffee shop Privat24 mutation payloads", () => {
    it("does not send empty Privat24 secrets and strips hasPrivat24Integration flag", async () => {
        const store = createStore();
        const coffeeShop = {
            _id: "shop-1",
            workspaceId: "workspace-1",
            name: "Кава",
            isActive: true,
            privat24ClientId: "   ",
            privat24Token: "",
            privat24Iban: "UA213052990000026007233566001",
            hasPrivat24Integration: true,
        } as CoffeeShop;

        await store.dispatch(updateCoffeeShop({ workspaceId: "workspace-1", coffeeShop })).unwrap();

        expect(patchMock).toHaveBeenCalledWith("/coffee-shops/shop-1", {
            name: "Кава",
            isActive: true,
            privat24Iban: "UA213052990000026007233566001",
        });
    });

    it("sends newly typed Privat24 credentials on update", async () => {
        const store = createStore();
        const coffeeShop = {
            _id: "shop-1",
            workspaceId: "workspace-1",
            name: "Кава",
            isActive: true,
            privat24ClientId: "new-client-id",
            privat24Token: "new-token",
        } as CoffeeShop;

        await store.dispatch(updateCoffeeShop({ workspaceId: "workspace-1", coffeeShop })).unwrap();

        expect(patchMock).toHaveBeenCalledWith("/coffee-shops/shop-1", {
            name: "Кава",
            isActive: true,
            privat24ClientId: "new-client-id",
            privat24Token: "new-token",
        });
    });
});

describe("employee and expense report mutation payloads", () => {
    it("strips timestamps from employee payloads", async () => {
        const store = createStore();
        const employee = {
            _id: "employee-1",
            name: "Олена",
            position: "barista" as const,
            fixedSalary: 1000,
            ...timestamps,
        };

        await store.dispatch(updateEmployee({ coffeeShopId, employee })).unwrap();
        await store
            .dispatch(
                createEmployee({
                    coffeeShopId,
                    employee: { name: "Олена", position: "barista", fixedSalary: 1000 },
                }),
            )
            .unwrap();

        const expectedPayload = { name: "Олена", position: "barista", fixedSalary: 1000 };
        expect(patchMock).toHaveBeenCalledWith(
            `/coffee-shops/${coffeeShopId}/employees/employee-1`,
            expectedPayload,
        );
        expect(postMock).toHaveBeenCalledWith(`/coffee-shops/${coffeeShopId}/employees`, expectedPayload);
    });

    it("strips unknown keys from expense report payloads", async () => {
        const store = createStore();
        const expenseReport = {
            _id: "report-1",
            title: "Оренда",
            amount: 500,
            type: "monthly" as const,
            description: "Опис",
            category: "rent",
            ...timestamps,
        };

        await store.dispatch(updateExpenseReport({ coffeeShopId, expenseReport })).unwrap();

        expect(patchMock).toHaveBeenCalledWith(`/coffee-shops/${coffeeShopId}/expense-reports/report-1`, {
            title: "Оренда",
            amount: 500,
            type: "monthly",
            description: "Опис",
        });
    });
});

describe("facility expense, inventory audit and withdrawal mutation payloads", () => {
    it("strips timestamps from facility expense payloads", async () => {
        const store = createStore();
        const expense = {
            _id: "expense-1",
            title: "Ремонт",
            amount: 300,
            date: "2026-01-01",
            period: "2026-01",
            ...timestamps,
        };
        const expectedPayload = { title: "Ремонт", amount: 300, date: "2026-01-01", period: "2026-01" };
        const endpoint = `/coffee-shops/${coffeeShopId}/facility-expenses`;

        await store.dispatch(updateFacilityExpense({ coffeeShopId, expense })).unwrap();
        await store.dispatch(createFacilityExpense({ coffeeShopId, expense })).unwrap();

        expect(patchMock).toHaveBeenCalledWith(`${endpoint}/expense-1`, expectedPayload);
        expect(postMock).toHaveBeenCalledWith(endpoint, expectedPayload);
    });

    it("strips timestamps from inventory audit payloads", async () => {
        const store = createStore();
        const inventoryAudit = {
            _id: "audit-1",
            title: "Інвентаризація",
            shortageAmount: 1,
            surplusAmount: 2,
            validFrom: "2026-01-01",
            validTo: "2026-01-31",
            ...timestamps,
        };
        const expectedPayload = {
            title: "Інвентаризація",
            shortageAmount: 1,
            surplusAmount: 2,
            validFrom: "2026-01-01",
            validTo: "2026-01-31",
        };
        const endpoint = `/coffee-shops/${coffeeShopId}/inventory-audits`;

        await store.dispatch(updateInventoryAudit({ coffeeShopId, inventoryAudit })).unwrap();
        await store.dispatch(createInventoryAudit({ coffeeShopId, inventoryAudit })).unwrap();

        expect(patchMock).toHaveBeenCalledWith(`${endpoint}/audit-1`, expectedPayload);
        expect(postMock).toHaveBeenCalledWith(endpoint, expectedPayload);
    });

    it("strips timestamps from owner withdrawal payloads", async () => {
        const store = createStore();
        const withdrawal = {
            _id: "withdrawal-1",
            withdrawalDate: "2026-01-01",
            amount: 100,
            ...timestamps,
        };
        const expectedPayload = { withdrawalDate: "2026-01-01", amount: 100 };
        const endpoint = `/coffee-shops/${coffeeShopId}/owner-withdrawals`;

        await store.dispatch(updateOwnerWithdrawal({ coffeeShopId, withdrawal })).unwrap();
        await store.dispatch(createOwnerWithdrawal({ coffeeShopId, withdrawal })).unwrap();

        expect(patchMock).toHaveBeenCalledWith(`${endpoint}/withdrawal-1`, expectedPayload);
        expect(postMock).toHaveBeenCalledWith(endpoint, expectedPayload);
    });

    it("sends only editable fields when creating an expense report", async () => {
        const store = createStore();

        await store
            .dispatch(
                createExpenseReport({
                    coffeeShopId,
                    expenseReport: { title: "Оренда", amount: 500, type: "monthly" },
                }),
            )
            .unwrap();

        expect(postMock).toHaveBeenCalledWith(`/coffee-shops/${coffeeShopId}/expense-reports`, {
            title: "Оренда",
            amount: 500,
            type: "monthly",
        });
    });
});
