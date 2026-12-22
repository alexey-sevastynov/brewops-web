import { Control, Controller, FieldValues, FieldErrors } from "react-hook-form";
import { ResourceField } from "@/shared/types/resource-field";
import { DatePicker } from "@/shared/ui/date-picker/DatePicker";
import { formatDateToIsoDate } from "@/shared/utils/date";

interface ResourceDateFieldProps<T extends FieldValues> {
    field: ResourceField<T>;
    control: Control<T>;
    errors: FieldErrors<T>;
}

export function ResourceDateField<T extends FieldValues>({
    field,
    control,
    errors,
}: ResourceDateFieldProps<T>) {
    const errorMessage = errors[field.name]?.message as string;

    return (
        <Controller
            name={field.name}
            control={control}
            rules={{
                required: field.required ? `${field.label} обов'язкове поле` : undefined,
            }}
            render={(controllerFieldState) => (
                <div>
                    <DatePicker
                        label={field.label}
                        name={field.name}
                        value={controllerFieldState.field.value}
                        onChange={(date) => {
                            controllerFieldState.field.onChange(formatDateToIsoDate(date));
                        }}
                        fromYear={field.fromYear}
                        toYear={field.toYear}
                        highlightDates={field.highlightDates}
                        className={errorMessage ? "border-destructive" : undefined}
                    />
                    {errorMessage && <p className="text-destructive mt-1 text-sm">{errorMessage}</p>}
                </div>
            )}
        />
    );
}
