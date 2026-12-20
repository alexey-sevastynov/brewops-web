import { describe, expect, it } from "vitest";
import { capitalizeFirstLetter, pluralizeUk } from "@/shared/utils/string";

describe("capitalizeFirstLetter", () => {
    it("capitalizes first letter and keeps other letters", () => {
        expect(capitalizeFirstLetter("чай")).toBe("Чай");
        expect(capitalizeFirstLetter("Чай")).toBe("Чай");
        expect(capitalizeFirstLetter("")).toBe("");
    });
});

describe("pluralizeUk", () => {
    const dayForms: [string, string, string] = ["день", "дні", "днів"];

    it("uses singular form for one", () => {
        expect(pluralizeUk(1, dayForms)).toBe("день");
        expect(pluralizeUk(21, dayForms)).toBe("день");
        expect(pluralizeUk(101, dayForms)).toBe("день");
        expect(pluralizeUk(-1, dayForms)).toBe("день");
    });

    it("uses plural form for two to four", () => {
        expect(pluralizeUk(2, dayForms)).toBe("дні");
        expect(pluralizeUk(4, dayForms)).toBe("дні");
        expect(pluralizeUk(22, dayForms)).toBe("дні");
        expect(pluralizeUk(-3, dayForms)).toBe("дні");
    });

    it("uses many form for five and more", () => {
        expect(pluralizeUk(0, dayForms)).toBe("днів");
        expect(pluralizeUk(5, dayForms)).toBe("днів");
        expect(pluralizeUk(25, dayForms)).toBe("днів");
    });

    it("uses many form for eleven to nineteen", () => {
        expect(pluralizeUk(11, dayForms)).toBe("днів");
        expect(pluralizeUk(12, dayForms)).toBe("днів");
        expect(pluralizeUk(14, dayForms)).toBe("днів");
        expect(pluralizeUk(111, dayForms)).toBe("днів");
    });
});
