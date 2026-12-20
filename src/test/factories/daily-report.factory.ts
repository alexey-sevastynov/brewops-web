import type { DailyReport } from "@/modules/daily-report/types/daily-report";

export function createDailyReport<TEmployee = string>(
    overrides: Partial<DailyReport<TEmployee>> = {},
): DailyReport<TEmployee> {
    return {
        _id: "daily-report-1",
        date: "2026-12-18T10:00:00.000Z",
        cashRevenue: 1000,
        terminalRevenue: 2000,
        employee: "employee-1" as unknown as TEmployee,
        costOfGoods: 800,
        productWriteOffs: 100,
        ...overrides,
    };
}
