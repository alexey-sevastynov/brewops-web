import { FieldValues, Path } from "react-hook-form";
import { ResourceFieldType } from "@/shared/enums/resource-field-type";
import { Option } from "@/shared/types/ui/option";

export interface ResourceField<T extends FieldValues> {
    name: Path<T>;
    label: string;
    type: ResourceFieldType;
    required?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    placeholder?: string;
    options?: Option[];
    highlightDates?: Date[];
    fromYear?: number;
    toYear?: number;
    rows?: number;
    maxLength?: number;
    visibleIf?: (values: Partial<T>) => boolean;
}
