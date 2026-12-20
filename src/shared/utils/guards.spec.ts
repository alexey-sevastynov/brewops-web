import { describe, expect, it } from "vitest";
import { isNotNullish, isNullish } from "@/shared/utils/guards";

describe("isNullish", () => {
    it("returns true for null and undefined", () => {
        expect(isNullish(null)).toBe(true);
        expect(isNullish(undefined)).toBe(true);
    });

    it("returns false for other values", () => {
        expect(isNullish("")).toBe(false);
        expect(isNullish(0)).toBe(false);
        expect(isNullish(false)).toBe(false);
        expect(isNullish([])).toBe(false);
    });
});

describe("isNotNullish", () => {
    it("returns false for null and undefined", () => {
        expect(isNotNullish(null)).toBe(false);
        expect(isNotNullish(undefined)).toBe(false);
    });

    it("returns true for other values", () => {
        expect(isNotNullish("")).toBe(true);
        expect(isNotNullish(0)).toBe(true);
        expect(isNotNullish(false)).toBe(true);
    });
});
