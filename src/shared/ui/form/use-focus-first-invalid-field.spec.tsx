import { render, renderHook } from "@testing-library/react";
import type { FieldErrors, UseFormSetFocus } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";
import { MRInput } from "@/shared/ui/input/Input";
import { useFocusFirstInvalidField } from "@/shared/ui/form/use-focus-first-invalid-field";

interface FormValues {
    name: string;
    threshold: number;
    details: {
        comment: string;
    };
}

function createSetFocus() {
    return vi.fn() as unknown as UseFormSetFocus<FormValues>;
}

describe("useFocusFirstInvalidField", () => {
    it("does not focus before the first submit", () => {
        const setFocus = createSetFocus();

        renderHook(() =>
            useFocusFirstInvalidField({
                errors: { name: { type: "required", message: "Required" } },
                setFocus,
                submitCount: 0,
            }),
        );

        expect(setFocus).not.toHaveBeenCalled();
    });

    it("focuses the first invalid field once submit fails", () => {
        const setFocus = createSetFocus();
        const errors: FieldErrors<FormValues> = {
            name: { type: "required", message: "Required" },
            threshold: { type: "required", message: "Required" },
        };

        renderHook(() => useFocusFirstInvalidField({ errors, setFocus, submitCount: 1 }));

        expect(setFocus).toHaveBeenCalledTimes(1);
        expect(setFocus).toHaveBeenCalledWith("name", { shouldSelect: true });
    });

    it("focuses a nested invalid field", () => {
        const setFocus = createSetFocus();
        const errors: FieldErrors<FormValues> = {
            details: { comment: { type: "required", message: "Required" } },
        };

        renderHook(() => useFocusFirstInvalidField({ errors, setFocus, submitCount: 1 }));

        expect(setFocus).toHaveBeenCalledWith("details.comment", { shouldSelect: true });
    });

    it("focuses again when a new submit fails", () => {
        const setFocus = createSetFocus();
        const errors: FieldErrors<FormValues> = {
            name: { type: "required", message: "Required" },
        };

        const { rerender } = renderHook(
            ({ submitCount }) => useFocusFirstInvalidField({ errors, setFocus, submitCount }),
            { initialProps: { submitCount: 1 } },
        );

        rerender({ submitCount: 2 });

        expect(setFocus).toHaveBeenCalledTimes(2);
    });

    it("does not focus twice for the same submit", () => {
        const setFocus = createSetFocus();
        const errors: FieldErrors<FormValues> = {
            name: { type: "required", message: "Required" },
        };

        const { rerender } = renderHook(
            ({ currentErrors }) => useFocusFirstInvalidField({ errors: currentErrors, setFocus, submitCount: 1 }),
            { initialProps: { currentErrors: errors } },
        );

        rerender({ currentErrors: { ...errors } });

        expect(setFocus).toHaveBeenCalledTimes(1);
    });

});

describe("useFocusFirstInvalidField validation state", () => {
    it("reports validation error only after a failed submit", () => {
        const setFocus = createSetFocus();
        const errors: FieldErrors<FormValues> = {
            name: { type: "required", message: "Required" },
        };

        const { result, rerender } = renderHook(
            ({ submitCount }) => useFocusFirstInvalidField({ errors, setFocus, submitCount }),
            { initialProps: { submitCount: 0 } },
        );

        expect(result.current.hasValidationError).toBe(false);

        rerender({ submitCount: 1 });

        expect(result.current.hasValidationError).toBe(true);
    });

    it("focuses the DOM field when the Controller ref is not attached", () => {
        const setFocus = createSetFocus();
        const errors: FieldErrors<FormValues> = {
            details: { comment: { type: "required", message: "Required" } },
        };

        function TestForm() {
            const { formRef } = useFocusFirstInvalidField({ errors, setFocus, submitCount: 1 });

            return (
                <form ref={formRef}>
                    <MRInput label="Name" name="name" />
                    <MRInput label="Comment" name="details.comment" />
                </form>
            );
        }

        render(<TestForm />);

        expect(document.activeElement).toBe(document.querySelector('[name="details.comment"]'));
    });
});
