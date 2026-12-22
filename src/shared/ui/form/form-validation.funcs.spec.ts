import { describe, expect, it } from "vitest";
import type { FieldErrors } from "react-hook-form";
import { getFirstErrorFieldName, hasValidationError } from "@/shared/ui/form/form-validation.funcs";

interface FormValues {
    name: string;
    threshold: number;
    details: {
        comment: string;
        count: number;
    };
    checks?: { value: string }[];
}

describe("getFirstErrorFieldName", () => {
    it("returns undefined when there are no errors", () => {
        expect(getFirstErrorFieldName({})).toBeUndefined();
    });

    it("returns the first top-level field error name", () => {
        const errors: FieldErrors<FormValues> = {
            name: { type: "required", message: "Name is required" },
            threshold: { type: "required", message: "Threshold is required" },
        };

        expect(getFirstErrorFieldName(errors)).toBe("name");
    });

    it("returns the nested field name for object errors", () => {
        const errors: FieldErrors<FormValues> = {
            details: {
                comment: { type: "required", message: "Comment is required" },
                count: { type: "required", message: "Count is required" },
            },
        };

        expect(getFirstErrorFieldName(errors)).toBe("details.comment");
    });

    it("returns the nested field name for array errors", () => {
        const errors: FieldErrors<FormValues> = {
            checks: {
                0: { value: { type: "required", message: "Value is required" } },
            },
        };

        expect(getFirstErrorFieldName(errors)).toBe("checks.0.value");
    });

    it("skips empty branches and finds the first real error", () => {
        const errors: FieldErrors<FormValues> = {
            details: {},
            threshold: { type: "required", message: "Threshold is required" },
        };

        expect(getFirstErrorFieldName(errors)).toBe("threshold");
    });
});

describe("hasValidationError", () => {
    it("is false without errors", () => {
        expect(hasValidationError({})).toBe(false);
    });

    it("is true when a field has an error message", () => {
        expect(hasValidationError({ name: { type: "required", message: "Required" } })).toBe(true);
    });

    it("uses the same detection as getFirstErrorFieldName", () => {
        const errors = {
            details: { comment: { type: "required", message: "Required" } },
        } as FieldErrors<FormValues>;

        expect(hasValidationError(errors)).toBe(Boolean(getFirstErrorFieldName(errors)));
    });
});
