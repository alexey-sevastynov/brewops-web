import type { UseFormSetValue } from "react-hook-form";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
    canSyncKavappSales,
    executeKavappSync,
    executeReportSubmit,
    getEmployeeSelectOptions,
    getInitialFormData,
    getModalTitle,
    getSubmitButtonLabel,
    hasKavappIntegration,
} from "@/modules/daily-report/components/daily-report-modal/DailyReportModal.funcs";
import { dailyReportProps } from "@/modules/daily-report/constants/daily-report-props";
import {
    createDailyReport as createDailyReportThunk,
    fetchDailyReportKavappSync,
    getAllDailyReports,
    updateDailyReport,
} from "@/modules/daily-report/model/daily-report-thunks";
import type { DailyReport } from "@/modules/daily-report/types/daily-report";
import { appToast } from "@/shared/lib/toast";
import type { AppDispatch } from "@/store";
import { createCoffeeShop } from "@/test/factories/coffee-shop.factory";
import { createDailyReport } from "@/test/factories/daily-report.factory";
import { createEmployee } from "@/test/factories/employee.factory";
import { createWorkspace } from "@/test/factories/workspace.factory";
import { workspacePlanKeys } from "@/modules/workspace/constants/workspace-plan-keys";

vi.mock("@/modules/daily-report/model/daily-report-thunks", () => ({
    createDailyReport: vi.fn((arg: unknown) => ({ type: "createDailyReport", arg })),
    updateDailyReport: vi.fn((arg: unknown) => ({ type: "updateDailyReport", arg })),
    getAllDailyReports: vi.fn((arg: unknown) => ({ type: "getAllDailyReports", arg })),
    fetchDailyReportKavappSync: vi.fn((arg: unknown) => ({ type: "fetchDailyReportKavappSync", arg })),
}));

vi.mock("@/shared/lib/redux/hooks/use-app-dispatch", () => ({
    useAppDispatch: vi.fn(),
}));

vi.mock("@/shared/lib/redux/hooks/use-app-selector", () => ({
    useAppSelector: vi.fn(),
}));

vi.mock("@/shared/lib/toast", () => ({
    appToast: {
        success: vi.fn(),
        error: vi.fn(),
        info: vi.fn(),
    },
}));

afterEach(() => {
    vi.clearAllMocks();
    vi.useRealTimers();
});

function createDispatch(unwrap: () => Promise<unknown> = () => Promise.resolve()) {
    return vi.fn(() => ({ unwrap })) as unknown as AppDispatch;
}

describe("hasKavappIntegration", () => {
    it("requires both email and point id", () => {
        expect(hasKavappIntegration(createCoffeeShop({ kavappEmail: "a@b.c", kavappPointId: "1" }))).toBe(true);
        expect(hasKavappIntegration(createCoffeeShop({ kavappEmail: "a@b.c" }))).toBe(false);
        expect(hasKavappIntegration(createCoffeeShop({ kavappPointId: "1" }))).toBe(false);
        expect(
            hasKavappIntegration(createCoffeeShop({ kavappEmail: "   ", kavappPointId: "1" })),
        ).toBe(false);
        expect(hasKavappIntegration(createCoffeeShop())).toBe(false);
    });
});

describe("canSyncKavappSales", () => {
    const integratedCoffeeShop = createCoffeeShop({ kavappEmail: "a@b.c", kavappPointId: "1" });

    it("requires kavapp integration", () => {
        expect(canSyncKavappSales(createCoffeeShop(), createWorkspace({ planKey: workspacePlanKeys.pro }))).toBe(
            false,
        );
        expect(canSyncKavappSales(undefined, createWorkspace({ planKey: workspacePlanKeys.pro }))).toBe(false);
    });

    it("blocks sync on free plan and allows it on paid plans", () => {
        expect(
            canSyncKavappSales(integratedCoffeeShop, createWorkspace({ planKey: workspacePlanKeys.free })),
        ).toBe(false);
        expect(
            canSyncKavappSales(integratedCoffeeShop, createWorkspace({ planKey: workspacePlanKeys.pro })),
        ).toBe(true);
        expect(
            canSyncKavappSales(integratedCoffeeShop, createWorkspace({ planKey: workspacePlanKeys.business })),
        ).toBe(true);
    });

    it("allows sync when workspace is not loaded", () => {
        expect(canSyncKavappSales(integratedCoffeeShop, undefined)).toBe(true);
    });
});

describe("modal labels", () => {
    it("returns title and submit label for create and edit", () => {
        expect(getModalTitle(false)).toBe("Створити щоденний звіт");
        expect(getModalTitle(true)).toBe("Редагувати щоденний звіт");
        expect(getSubmitButtonLabel(false)).toBe("Створити");
        expect(getSubmitButtonLabel(true)).toBe("Зберегти");
    });
});

describe("getEmployeeSelectOptions", () => {
    it("keeps active employees and selected inactive employee", () => {
        const activeEmployee = createEmployee({ _id: "employee-1", name: "Олена" });
        const inactiveEmployee = createEmployee({ _id: "employee-2", name: "Іван", isActive: false });
        const selectedInactiveEmployee = createEmployee({ _id: "employee-3", name: "Марія", isActive: false });

        expect(
            getEmployeeSelectOptions(
                [activeEmployee, inactiveEmployee, selectedInactiveEmployee],
                selectedInactiveEmployee._id,
            ),
        ).toEqual([
            { value: "employee-1", label: "Олена" },
            { value: "employee-3", label: "Марія" },
        ]);
    });
});

describe("getInitialFormData", () => {
    it("fills today date and empty description for new report", () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date(2026, 11, 20, 10));

        expect(getInitialFormData()).toEqual({ date: "2026-12-20", description: "" });
    });

    it("fills fields from report to edit", () => {
        const report = createDailyReport({
            date: new Date(2026, 11, 18, 12).toISOString(),
            employee: "employee-1",
            cashRevenue: 1500,
            terminalRevenue: 2500,
            costOfGoods: 900,
            productWriteOffs: 50,
            employeeBonus: 100,
            description: "Гарна зміна",
        });

        expect(getInitialFormData(report)).toEqual({
            date: "2026-12-18",
            employee: "employee-1",
            cashRevenue: 1500,
            terminalRevenue: 2500,
            costOfGoods: 900,
            productWriteOffs: 50,
            employeeBonus: 100,
            description: "Гарна зміна",
        });
    });

    it("keeps stored kavapp metrics from report to edit", () => {
        const report = createDailyReport({
            totalChecks: 120,
            averageCheck: 250.5,
            totalItemsSold: 340,
            itemsPerCheck: 2.83,
        });

        expect(getInitialFormData(report)).toEqual(
            expect.objectContaining({
                totalChecks: 120,
                averageCheck: 250.5,
                totalItemsSold: 340,
                itemsPerCheck: 2.83,
            }),
        );
    });
});

describe("executeReportSubmit creating", () => {
    const coffeeShopId = "coffee-shop-1";

    it("creates report with numeric fields and resets submitting state", async () => {
        const dispatch = createDispatch();
        const onSuccess = vi.fn();
        const setIsSubmitting = vi.fn();
        const values = {
            date: "2026-12-18",
            employee: "employee-1",
            cashRevenue: "1500",
            terminalRevenue: "2500",
            costOfGoods: "900",
            productWriteOffs: "50",
            employeeBonus: "",
            description: "Гарна зміна",
        } as unknown as DailyReport;

        await executeReportSubmit({
            dispatch,
            coffeeShopId,
            values,
            onSuccess,
            setIsSubmitting,
        });

        expect(createDailyReportThunk).toHaveBeenCalledWith({
            coffeeShopId,
            dailyReport: {
                ...values,
                cashRevenue: 1500,
                terminalRevenue: 2500,
                costOfGoods: 900,
                productWriteOffs: 50,
                employeeBonus: 0,
                description: "Гарна зміна",
            },
        });
        expect(getAllDailyReports).toHaveBeenCalledWith(coffeeShopId);
        expect(onSuccess).toHaveBeenCalledTimes(1);
        expect(setIsSubmitting.mock.calls).toEqual([[true], [false]]);
    });

    it("resets submitting state when request fails", async () => {
        const dispatch = createDispatch(() => Promise.reject(new Error("Network error")));
        const onSuccess = vi.fn();
        const setIsSubmitting = vi.fn();
        const values = createDailyReport() as unknown as DailyReport;

        await expect(
            executeReportSubmit({
                dispatch,
                coffeeShopId,
                values,
                onSuccess,
                setIsSubmitting,
            }),
        ).rejects.toThrow("Network error");

        expect(onSuccess).not.toHaveBeenCalled();
        expect(setIsSubmitting).toHaveBeenLastCalledWith(false);
    });
});

describe("executeReportSubmit updating", () => {
    const coffeeShopId = "coffee-shop-1";

    it("updates report and clears empty description in edit mode", async () => {
        const dispatch = createDispatch();
        const reportToEdit = createDailyReport({ _id: "report-1", description: "Старий опис" });
        const values = {
            ...reportToEdit,
            cashRevenue: "1600",
            description: "   ",
        } as unknown as DailyReport;

        await executeReportSubmit({
            dispatch,
            coffeeShopId,
            values,
            reportToEdit,
            onSuccess: vi.fn(),
            setIsSubmitting: vi.fn(),
        });

        expect(updateDailyReport).toHaveBeenCalledWith({
            coffeeShopId,
            dailyReport: {
                ...reportToEdit,
                cashRevenue: 1600,
                terminalRevenue: 2000,
                costOfGoods: 800,
                productWriteOffs: 100,
                employeeBonus: 0,
                description: "",
            },
        });
        expect(createDailyReportThunk).not.toHaveBeenCalled();
    });
});

describe("executeKavappSync", () => {
    const coffeeShopId = "coffee-shop-1";

    it("fills revenue, cost and check fields from Kavapp response", async () => {
        const dispatch = createDispatch(() =>
            Promise.resolve({
                cashRevenue: 100,
                terminalRevenue: 200,
                costOfGoods: 30,
                productWriteOffs: 5,
                totalChecks: 12,
                averageCheck: 25,
                totalItemsSold: 36,
                itemsPerCheck: 3,
            }),
        );
        const setValue = vi.fn() as unknown as UseFormSetValue<DailyReport>;
        const setIsSyncing = vi.fn();

        await executeKavappSync({
            dispatch,
            coffeeShopId,
            date: "2026-12-18T00:00:00.000Z",
            setValue,
            setIsSyncing,
        });

        expect(fetchDailyReportKavappSync).toHaveBeenCalledWith({
            coffeeShopId,
            date: "2026-12-18",
        });
        expect(setValue).toHaveBeenCalledWith(dailyReportProps.cashRevenue, 100, {
            shouldValidate: true,
            shouldDirty: true,
        });
        expect(setValue).toHaveBeenCalledWith(dailyReportProps.terminalRevenue, 200, {
            shouldValidate: true,
            shouldDirty: true,
        });
        expect(setValue).toHaveBeenCalledWith(dailyReportProps.costOfGoods, 30, {
            shouldValidate: true,
            shouldDirty: true,
        });
        expect(setValue).toHaveBeenCalledWith(dailyReportProps.productWriteOffs, 5, {
            shouldValidate: true,
            shouldDirty: true,
        });
        expect(setValue).toHaveBeenCalledWith(dailyReportProps.totalChecks, 12, {
            shouldValidate: true,
            shouldDirty: true,
        });
        expect(setValue).toHaveBeenCalledWith(dailyReportProps.averageCheck, 25, {
            shouldValidate: true,
            shouldDirty: true,
        });
        expect(setValue).toHaveBeenCalledWith(dailyReportProps.totalItemsSold, 36, {
            shouldValidate: true,
            shouldDirty: true,
        });
        expect(setValue).toHaveBeenCalledWith(dailyReportProps.itemsPerCheck, 3, {
            shouldValidate: true,
            shouldDirty: true,
        });
        expect(appToast.success).toHaveBeenCalledWith("Дані з Kavapp успішно завантажено");
        expect(setIsSyncing.mock.calls).toEqual([[true], [false]]);
    });

    it("shows error toast and resets syncing state when request fails", async () => {
        const dispatch = createDispatch(() => Promise.reject(new Error("Kavapp is unavailable")));
        const setValue = vi.fn();
        const setIsSyncing = vi.fn();

        await executeKavappSync({
            dispatch,
            coffeeShopId,
            date: "",
            setValue: setValue as unknown as UseFormSetValue<DailyReport>,
            setIsSyncing,
        });

        expect(setValue).not.toHaveBeenCalled();
        expect(appToast.error).toHaveBeenCalledWith("Не вдалося завантажити дані з Kavapp");
        expect(setIsSyncing.mock.calls).toEqual([[true], [false]]);
    });
});
