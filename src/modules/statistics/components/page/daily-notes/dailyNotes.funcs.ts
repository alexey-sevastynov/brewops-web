import { isSameDay } from "date-fns";
import { DailyReport } from "@/modules/daily-report/types/daily-report";
import { Employee } from "@/modules/employee/types/employee";
import { DateRange } from "@/shared/types/date-range/date-range-type";
import { isDateInRange } from "@/shared/utils/date";

export function isSingleDayPeriod(dateRange: DateRange): boolean {
    if (!dateRange.from || !dateRange.to) return false;

    return isSameDay(dateRange.from, dateRange.to);
}

export function getDailyNoteEmployeeName(report: DailyReport<Employee | string>): string | undefined {
    if (!report.employee || typeof report.employee !== "object") {
        return undefined;
    }

    return (report.employee as Employee).name;
}

export function getDailyNotesInPeriod(dailyReports: DailyReport[], dateRange: DateRange): DailyReport[] {
    if (!dateRange.from || !dateRange.to) return [];

    return dailyReports
        .filter((report) => {
            if (!report.description?.trim()) return false;

            const reportDate = new Date(report.date);

            if (Number.isNaN(reportDate.getTime())) return false;

            return isDateInRange(reportDate, dateRange);
        })
        .sort((first, second) => new Date(second.date).getTime() - new Date(first.date).getTime());
}
