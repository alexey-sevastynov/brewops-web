"use client";

import { useEffect, useMemo, useRef } from "react";
import {
    FieldErrors,
    FieldPath,
    FieldValues,
    UseFormHandleSubmit,
    UseFormSetFocus,
} from "react-hook-form";
import {
    getFirstErrorFieldName,
    hasValidationError,
} from "@/shared/ui/form/form-validation.funcs";
import { VoidFunc } from "@/shared/types/getter-setter-functions";

interface UseFocusFirstInvalidFieldParams<T extends FieldValues> {
    errors: FieldErrors<T>;
    setFocus: UseFormSetFocus<T>;
    submitCount: number;
}

export function useFocusFirstInvalidField<T extends FieldValues>({
    errors,
    setFocus,
    submitCount,
}: UseFocusFirstInvalidFieldParams<T>) {
    const formRef = useRef<HTMLFormElement>(null);
    const lastSubmitCountRef = useRef(0);
    const firstErrorFieldName = getFirstErrorFieldName(errors);

    useEffect(() => {
        if (submitCount === 0 || submitCount === lastSubmitCountRef.current) return;

        lastSubmitCountRef.current = submitCount;

        if (!firstErrorFieldName) return;

        setFocus(firstErrorFieldName as FieldPath<T>, { shouldSelect: true });

        const fieldElement = formRef.current?.querySelector<HTMLElement>(
            `[name="${firstErrorFieldName}"]`,
        );

        fieldElement?.focus();
        fieldElement?.scrollIntoView?.({ block: "center", behavior: "smooth" });
    }, [submitCount, firstErrorFieldName, setFocus]);

    return {
        formRef,
        hasValidationError: submitCount > 0 && hasValidationError(errors),
    };
}

interface UseValidatedFormParams<T extends FieldValues> {
    handleSubmit: UseFormHandleSubmit<T>;
    setFocus: UseFormSetFocus<T>;
    errors: FieldErrors<T>;
    submitCount: number;
    onValidationError?: VoidFunc<boolean>;
}

export function useValidatedForm<T extends FieldValues>({
    handleSubmit,
    setFocus,
    errors,
    submitCount,
    onValidationError,
}: UseValidatedFormParams<T>) {
    const { formRef, hasValidationError: isFormInvalid } = useFocusFirstInvalidField({
        errors,
        setFocus,
        submitCount,
    });

    useEffect(() => {
        onValidationError?.(isFormInvalid);
    }, [isFormInvalid, onValidationError]);

    const handleValidatedSubmit = useMemo(
        () => (onValid: VoidFunc<T>) => handleSubmit(onValid),
        [handleSubmit],
    );

    return {
        formRef,
        hasValidationError: isFormInvalid,
        handleValidatedSubmit,
    };
}
