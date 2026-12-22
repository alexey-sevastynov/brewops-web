import { Control, Controller, FieldErrors, FieldValues } from "react-hook-form";
import { ResourceField } from "@/shared/types/resource-field";
import { MRTextarea } from "@/shared/ui/textarea/Textarea";
import { inputVariantKeys } from "@/shared/ui/input/input-variant-key";

interface ResourceTextareaFieldProps<T extends FieldValues> {
    field: ResourceField<T>;
    control: Control<T>;
    errors: FieldErrors<T>;
}

export function ResourceTextareaField<T extends FieldValues>({
    field,
    control,
    errors,
}: ResourceTextareaFieldProps<T>) {
    const errorMessage = errors[field.name]?.message as string;

    return (
        <Controller
            name={field.name}
            control={control}
            rules={{
                required: field.required ? `${field.label} обов'язкове поле` : undefined,
                maxLength: field.maxLength
                    ? {
                          value: field.maxLength,
                          message: `Максимум ${field.maxLength} символів`,
                      }
                    : undefined,
            }}
            render={(controllerFieldState) => (
                <div>
                    <MRTextarea
                        label={field.label}
                        name={field.name}
                        placeholder={field.placeholder}
                        disabled={field.disabled}
                        readOnly={field.readonly}
                        rows={field.rows}
                        maxLength={field.maxLength}
                        variant={errorMessage ? inputVariantKeys.error : inputVariantKeys.primary}
                        value={(controllerFieldState.field.value as string | undefined) ?? ""}
                        onChange={(e) => controllerFieldState.field.onChange(e.target.value)}
                    />
                    {errorMessage && <p className="text-destructive mt-1 text-sm">{errorMessage}</p>}
                </div>
            )}
        />
    );
}
