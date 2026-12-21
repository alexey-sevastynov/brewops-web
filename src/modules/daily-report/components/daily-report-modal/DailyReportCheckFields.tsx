import { Control, FieldErrors } from "react-hook-form";
import { ResourceInputField } from "@/shared/ui/form/resource-form-modal/resource-form/resource-input-field/ResourceInputField";
import { resourceFieldTypes } from "@/shared/enums/resource-field-type";
import { dailyReportLabels } from "@/modules/daily-report/constants/daily-report-labels";
import { dailyReportProps } from "@/modules/daily-report/constants/daily-report-props";
import { DailyReport } from "@/modules/daily-report/types/daily-report";

interface DailyReportCheckFieldsProps {
    control: Control<DailyReport>;
    errors: FieldErrors<DailyReport>;
}

export function DailyReportCheckFields({ control, errors }: DailyReportCheckFieldsProps) {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <ResourceInputField
                field={{
                    name: dailyReportProps.totalChecks as keyof DailyReport,
                    label: dailyReportLabels.totalChecks,
                    type: resourceFieldTypes.number,
                    disabled: true,
                }}
                control={control}
                errors={errors}
            />
            <ResourceInputField
                field={{
                    name: dailyReportProps.averageCheck as keyof DailyReport,
                    label: dailyReportLabels.averageCheck,
                    type: resourceFieldTypes.number,
                    disabled: true,
                }}
                control={control}
                errors={errors}
            />
            <ResourceInputField
                field={{
                    name: dailyReportProps.totalItemsSold as keyof DailyReport,
                    label: dailyReportLabels.totalItemsSold,
                    type: resourceFieldTypes.number,
                    disabled: true,
                }}
                control={control}
                errors={errors}
            />
            <ResourceInputField
                field={{
                    name: dailyReportProps.itemsPerCheck as keyof DailyReport,
                    label: dailyReportLabels.itemsPerCheck,
                    type: resourceFieldTypes.number,
                    disabled: true,
                }}
                control={control}
                errors={errors}
            />
        </div>
    );
}
