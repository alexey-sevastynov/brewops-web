import { FormMode, formModes } from "@/shared/ui/form/form-mode";
import { VoidFuncNoParam } from "@/shared/types/getter-setter-functions";
import { DefaultValues, FieldValues } from "react-hook-form";
import { ResourceField } from "@/shared/types/resource-field";
import { sanitizeFormValues } from "@/shared/ui/form/resource-form-modal/resource-form/resourceForm.funcs";

export async function executeFormSubmit<T extends FieldValues>(
    data: T,
    formMode: FormMode,
    onSubmit: (data: T, mode: FormMode) => Promise<void>,
    closeModal: VoidFuncNoParam,
    defaultValues?: DefaultValues<T>,
    fields?: ResourceField<T>[],
) {
    const submitData = getSubmitData(formMode, data, defaultValues, fields);
    await onSubmit(submitData, formMode);

    closeModal();
}

export function executeModalClose(
    mode: FormMode,
    setInternalOpen: (value: boolean) => void,
    onClose?: VoidFuncNoParam,
) {
    if (!isEditMode(mode)) {
        setInternalOpen(false);
    }

    onClose?.();
}

export function isEditMode(mode: FormMode) {
    return mode === formModes.edit;
}

export function getSubmitData<T extends FieldValues>(
    mode: FormMode,
    data: T,
    defaultValues?: DefaultValues<T>,
    fields?: ResourceField<T>[],
): T {
    const defaults = getEditableDefaultValues(defaultValues, fields);
    const base = isEditMode(mode) && defaults ? ({ ...defaults, ...data } as T) : data;

    if (!fields) {
        return base;
    }

    return sanitizeFormValues(base, fields);
}

/**
 * Write-only fields are never prefilled from stored data: the form always
 * shows them empty, so a stored secret cannot be echoed back to the server.
 */
export function getEditableDefaultValues<T extends FieldValues>(
    defaultValues?: DefaultValues<T>,
    fields?: ResourceField<T>[],
): DefaultValues<T> | undefined {
    if (!defaultValues || !fields) {
        return defaultValues;
    }

    const writeOnlyNames = fields.filter((field) => field.writeOnly).map((field) => field.name);

    if (!writeOnlyNames.length) {
        return defaultValues;
    }

    const result = { ...(defaultValues as Record<string, unknown>) };

    for (const name of writeOnlyNames) {
        delete result[name as string];
    }

    return result as DefaultValues<T>;
}
