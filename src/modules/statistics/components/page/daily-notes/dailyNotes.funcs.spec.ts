import { describe, expect, it } from "vitest";
import {
    getDailyNoteEmployeeName,
    getDailyNotesInPeriod,
    isSingleDayPeriod,
} from "@/modules/statistics/components/page/daily-notes/dailyNotes.funcs";
import type { DailyReport } from "@/modules/daily-report/types/daily-report";
import type { Employee } from "@/modules/employee/types/employee";
import { createDailyReport } from "@/test/factories/daily-report.factory";
import { createEmployee } from "@/test/factories/employee.factory";

function toIsoDate(day: number, hour = 12) {
    return new Date(2026, 11, day, hour).toISOString();
}

describe("isSingleDayPeriod", () => {
    it("returns true for same day with different time", () => {
        expect(
            isSingleDayPeriod({
                from: new Date(2026, 11, 18, 8),
                to: new Date(2026, 11, 18, 22),
            }),
        ).toBe(true);
    });

    it("returns false for different days or missing boundary", () => {
        expect(
            isSingleDayPeriod({
                from: new Date(2026, 11, 18),
                to: new Date(2026, 11, 19),
            }),
        ).toBe(false);
        expect(isSingleDayPeriod({ from: new Date(2026, 11, 18) })).toBe(false);
        expect(isSingleDayPeriod({})).toBe(false);
    });
});

describe("getDailyNoteEmployeeName", () => {
    it("returns employee name only for populated employee", () => {
        const reportWithEmployee = createDailyReport<Employee>({ employee: createEmployee({ name: "Олена" }) });

        expect(getDailyNoteEmployeeName(reportWithEmployee)).toBe("Олена");
        expect(getDailyNoteEmployeeName(createDailyReport())).toBeUndefined();
    });
});

describe("getDailyNotesInPeriod", () => {
    const dateRange = {
        from: new Date(2026, 11, 1),
        to: new Date(2026, 11, 10),
    };

    it("returns described reports inside period sorted newest first", () => {
        const reports: DailyReport[] = [
            createDailyReport({ _id: "report-1", date: toIsoDate(2), description: "Перша нотатка" }),
            createDailyReport({ _id: "report-2", date: toIsoDate(9), description: "Друга нотатка" }),
            createDailyReport({ _id: "report-3", date: toIsoDate(9), description: "   " }),
            createDailyReport({ _id: "report-4", date: toIsoDate(5) }),
            createDailyReport({ _id: "report-5", date: toIsoDate(11), description: "Поза періодом" }),
            createDailyReport({ _id: "report-6", date: "invalid", description: "Некоректна дата" }),
        ];

        expect(getDailyNotesInPeriod(reports, dateRange).map((report) => report._id)).toEqual([
            "report-2",
            "report-1",
        ]);
    });

    it("returns empty list without full period", () => {
        expect(getDailyNotesInPeriod([createDailyReport({ description: "Нотатка" })], {})).toEqual([]);
    });
});
