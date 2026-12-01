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
    const base = isEditMode(mode) && defaultValues ? ({ ...defaultValues, ...data } as T) : data;

    if (!fields) {
        return base;
    }

    return sanitizeFormValues(base, fields);
}
