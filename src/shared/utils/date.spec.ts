import { afterEach, describe, expect, it, vi } from "vitest";
import {
    formatDateToDateTime,
    formatDateToIsoDate,
    formatDateToLongDate,
    formatDateToMonth,
    formatDateToShortDate,
    formatDateToShortDateTime,
    getCurrentYear,
    getTodayDate,
    getYearWithOffset,
    isDateInRange,
} from "@/shared/utils/date";

const decemberEvening = new Date(2026, 11, 18, 19, 30);

afterEach(() => {
    vi.useRealTimers();
});

describe("getTodayDate and getCurrentYear", () => {
    it("uses current date", () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date(2026, 11, 20, 10, 45));

        expect(getTodayDate()).toBe("2026-12-20");
        expect(getCurrentYear()).toBe(2026);
    });
});

describe("getYearWithOffset", () => {
    it("adds offset to numeric or date base", () => {
        expect(getYearWithOffset(1, 2026)).toBe(2027);
        expect(getYearWithOffset(-2, new Date(2026, 0, 1))).toBe(2024);
    });

    it("throws when offset or base is not integer", () => {
        expect(() => getYearWithOffset(1.5, 2026)).toThrow("invalid offset");
        expect(() => getYearWithOffset(1, 2026.5)).toThrow("invalid base");
    });
});

describe("isDateInRange", () => {
    const from = new Date(2026, 11, 1);
    const to = new Date(2026, 11, 10);

    it("accepts dates inside range including range boundaries", () => {
        expect(isDateInRange(new Date(2026, 11, 5, 12), { from, to })).toBe(true);
        expect(isDateInRange(new Date(2026, 11, 1, 0, 0), { from, to })).toBe(true);
        expect(isDateInRange(new Date(2026, 11, 10, 23, 59), { from, to })).toBe(true);
    });

    it("rejects dates outside range and invalid dates", () => {
        expect(isDateInRange(new Date(2026, 10, 30), { from, to })).toBe(false);
        expect(isDateInRange(new Date(2026, 11, 11), { from, to })).toBe(false);
        expect(isDateInRange(null, { from, to })).toBe(false);
        expect(isDateInRange(new Date("invalid"), { from, to })).toBe(false);
    });

    it("accepts any date when range has no boundaries", () => {
        expect(isDateInRange(null, {})).toBe(true);
    });
});

describe("formatDate helpers", () => {
    it("formats date in project formats", () => {
        expect(formatDateToIsoDate(decemberEvening)).toBe("2026-12-18");
        expect(formatDateToShortDate(decemberEvening)).toBe("18.12.2026");
        expect(formatDateToDateTime(decemberEvening)).toBe("18.12.2026 19:30");
        expect(formatDateToShortDateTime(decemberEvening)).toBe("18.12, 19:30");
        expect(formatDateToLongDate(decemberEvening)).toBe("18 грудня 2026");
        expect(formatDateToMonth(new Date(2026, 11, 1))).toBe("Грудень 2026");
        expect(formatDateToIsoDate("2026-12-18T12:00:00")).toBe("2026-12-18");
    });

    it("returns empty string for empty value", () => {
        expect(formatDateToIsoDate(undefined)).toBe("");
        expect(formatDateToShortDate(null)).toBe("");
    });

    it("throws for invalid date or type", () => {
        expect(() => formatDateToIsoDate("not-a-date")).toThrow("invalid date value");
        expect(() => formatDateToIsoDate(12345)).toThrow("invalid type");
    });
});
