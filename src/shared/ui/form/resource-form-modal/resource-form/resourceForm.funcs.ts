import { FieldValues } from "react-hook-form";
import { ResourceField } from "@/shared/types/resource-field";

/**
 * Checks whether a resource field should be rendered for the current form values.
 */
export function isFieldVisible<T extends FieldValues>(field: ResourceField<T>, values: Partial<T>): boolean {
    if (!field.visibleIf) {
        return true;
    }

    return field.visibleIf(values);
}

/**
 * Filters resource fields to those visible for the current form values.
 */
export function getVisibleFields<T extends FieldValues>(
    fields: ResourceField<T>[],
    values: Partial<T>,
): ResourceField<T>[] {
    return fields.filter((field) => isFieldVisible(field, values));
}

/**
 * Clears values of fields hidden by `visibleIf` before submission so stale
 * or default values from another variant are not persisted. Write-only fields
 * are cleared when left empty so an omitted secret is never overwritten.
 */
export function sanitizeFormValues<T extends FieldValues>(data: T, fields: ResourceField<T>[]): T {
    const sanitized: Record<string, unknown> = { ...data };

    for (const field of fields) {
        if (!isFieldVisible(field, data) || (field.writeOnly && !sanitized[field.name])) {
            delete sanitized[field.name];
        }
    }

    return sanitized as T;
}
