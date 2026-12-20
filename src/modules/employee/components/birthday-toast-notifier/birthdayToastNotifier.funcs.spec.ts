import { describe, expect, it } from "vitest";
import {
    getBirthdayDescription,
    isBirthdayOnDate,
} from "@/modules/employee/components/birthday-toast-notifier/birthdayToastNotifier.funcs";
import { createEmployee } from "@/test/factories/employee.factory";

const birthdayEmployee = createEmployee({ name: "Олена", birthDate: "1990-12-20" });
const today = new Date(2026, 11, 20, 10);

describe("isBirthdayOnDate", () => {
    it("matches birthday by day and month regardless of year", () => {
        expect(isBirthdayOnDate(birthdayEmployee, today)).toBe(true);
    });

    it("returns false for another day", () => {
        expect(isBirthdayOnDate(birthdayEmployee, new Date(2026, 11, 21))).toBe(false);
    });

    it("returns false for missing or invalid birth date", () => {
        expect(isBirthdayOnDate(createEmployee(), today)).toBe(false);
        expect(isBirthdayOnDate(createEmployee({ birthDate: "invalid" }), today)).toBe(false);
    });
});

describe("getBirthdayDescription", () => {
    it("adds age to employee name", () => {
        expect(getBirthdayDescription(birthdayEmployee, today)).toBe("Олена (36)");
    });

    it("returns only name without valid birth date", () => {
        expect(getBirthdayDescription(createEmployee({ name: "Іван" }), today)).toBe("Іван");
        expect(getBirthdayDescription(createEmployee({ name: "Іван", birthDate: "invalid" }), today)).toBe("Іван");
    });
});
