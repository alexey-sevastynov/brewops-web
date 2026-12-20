import { describe, expect, it } from "vitest";
import { employeeStatProps } from "@/modules/statistics/components/page/statistics-dashboard/sections/team-statistics-section/cosntants";
import {
    checkIsTopPerformer,
    getSortedEmployees,
    hasMultipleEmployees,
} from "@/modules/statistics/components/page/statistics-dashboard/sections/team-statistics-section/TeamStatisticsSection.funcs";
import type { EmployeeStat } from "@/modules/statistics/types/employee-stats";

function createEmployeeStat(overrides: Partial<EmployeeStat> = {}): EmployeeStat {
    return {
        name: "Олена",
        shifts: 10,
        basicSalary: 5000,
        bonuses: 500,
        totalSalary: 5500,
        averageRevenuePerShift: 3000,
        averageCashRevenuePercent: 40,
        averageTerminalRevenuePercent: 60,
        averageNetProfit: 1000,
        averageCostPercent: 30,
        averageWriteOffPercent: 2,
        averageSalaryPercent: 20,
        ...overrides,
    };
}

const firstEmployee = createEmployeeStat({
    name: "Олена",
    averageNetProfit: 1200,
    averageCostPercent: 32,
});
const secondEmployee = createEmployeeStat({
    name: "Іван",
    averageNetProfit: 900,
    averageCostPercent: 28,
});
const employees = [firstEmployee, secondEmployee];

describe("getSortedEmployees", () => {
    it("returns copy in original order for default metric", () => {
        const sorted = getSortedEmployees(employees, "default");

        expect(sorted).toEqual(employees);
        expect(sorted).not.toBe(employees);
    });

    it("sorts profit metrics descending", () => {
        const sorted = getSortedEmployees(employees, employeeStatProps.averageNetProfit);

        expect(sorted.map((employee) => employee.name)).toEqual(["Олена", "Іван"]);
    });

    it("sorts percent metrics ascending", () => {
        const sorted = getSortedEmployees(employees, employeeStatProps.averageCostPercent);

        expect(sorted.map((employee) => employee.name)).toEqual(["Іван", "Олена"]);
    });

    it("treats missing numeric metric as zero", () => {
        const withCheck = createEmployeeStat({ name: "Олена", averageCheck: 100 });
        const withoutCheck = createEmployeeStat({ name: "Іван", averageCheck: undefined });

        const sorted = getSortedEmployees([withoutCheck, withCheck], employeeStatProps.averageCheck);

        expect(sorted.map((employee) => employee.name)).toEqual(["Олена", "Іван"]);
    });
});

describe("checkIsTopPerformer", () => {
    it("highlights only first card with active sorting", () => {
        expect(checkIsTopPerformer(0, employeeStatProps.averageNetProfit)).toBe(true);
        expect(checkIsTopPerformer(0, "default")).toBe(false);
        expect(checkIsTopPerformer(1, employeeStatProps.averageNetProfit)).toBe(false);
    });
});

describe("hasMultipleEmployees", () => {
    it("returns true only for more than one employee", () => {
        expect(hasMultipleEmployees([])).toBe(false);
        expect(hasMultipleEmployees([firstEmployee])).toBe(false);
        expect(hasMultipleEmployees(employees)).toBe(true);
    });
});
