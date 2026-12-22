import { FieldErrors } from "react-hook-form";

interface ErrorRecord {
    type?: unknown;
    message?: unknown;
    [key: string]: unknown;
}

function isErrorRecord(value: unknown): value is ErrorRecord {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function getFirstErrorFieldName(errors: FieldErrors, parentName?: string): string | undefined {
    for (const [key, value] of Object.entries(errors)) {
        if (!isErrorRecord(value)) continue;

        const fieldName = parentName ? `${parentName}.${key}` : key;

        if (typeof value.message === "string") {
            return fieldName;
        }

        const nestedFieldName = getFirstErrorFieldName(value as FieldErrors, fieldName);

        if (nestedFieldName) {
            return nestedFieldName;
        }
    }

    return undefined;
}

export function hasValidationError<T extends FieldErrors>(errors: T): boolean {
    return Boolean(getFirstErrorFieldName(errors));
}
