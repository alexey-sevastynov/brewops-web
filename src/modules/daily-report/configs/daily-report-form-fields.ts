import { DailyReport } from "@/modules/daily-report/types/daily-report";
import { ResourceField } from "@/shared/types/resource-field";
import { resourceFieldTypes } from "@/shared/enums/resource-field-type";
import { dailyReportLabels } from "@/modules/daily-report/constants/daily-report-labels";
import { dailyReportProps } from "@/modules/daily-report/constants/daily-report-props";
import {
    dailyReportDescriptionMaxLength,
    dailyReportDescriptionPlaceholder,
} from "@/modules/daily-report/constants/daily-report";

export const dailyReportFormFields: ResourceField<DailyReport>[] = [
    {
        name: dailyReportProps.date as keyof DailyReport,
        required: true,
        label: dailyReportLabels.date,
        type: resourceFieldTypes.date,
    },
    {
        name: dailyReportProps.employee as keyof DailyReport,
        label: dailyReportLabels.employee,
        type: resourceFieldTypes.select,
    },
    {
        name: dailyReportProps.cashRevenue as keyof DailyReport,
        required: true,
        label: dailyReportLabels.cashRevenue,
        type: resourceFieldTypes.number,
    },
    {
        name: dailyReportProps.terminalRevenue as keyof DailyReport,
        required: true,
        label: dailyReportLabels.terminalRevenue,
        type: resourceFieldTypes.number,
    },
    {
        name: dailyReportProps.costOfGoods as keyof DailyReport,
        required: true,
        label: dailyReportLabels.costOfGoods,
        type: resourceFieldTypes.number,
    },
    {
        name: dailyReportProps.productWriteOffs as keyof DailyReport,
        required: true,
        label: dailyReportLabels.productWriteOffs,
        type: resourceFieldTypes.number,
    },
    {
        name: dailyReportProps.employeeBonus as keyof DailyReport,
        label: dailyReportLabels.employeeBonus,
        type: resourceFieldTypes.number,
    },
    {
        name: dailyReportProps.description as keyof DailyReport,
        label: dailyReportLabels.description,
        type: resourceFieldTypes.textarea,
        maxLength: dailyReportDescriptionMaxLength,
        placeholder: dailyReportDescriptionPlaceholder,
    },
    {
        name: dailyReportProps.totalChecks as keyof DailyReport,
        label: dailyReportLabels.totalChecks,
        type: resourceFieldTypes.number,
        disabled: true,
    },
    {
        name: dailyReportProps.averageCheck as keyof DailyReport,
        label: dailyReportLabels.averageCheck,
        type: resourceFieldTypes.number,
        disabled: true,
    },
    {
        name: dailyReportProps.totalItemsSold as keyof DailyReport,
        label: dailyReportLabels.totalItemsSold,
        type: resourceFieldTypes.number,
        disabled: true,
    },
    {
        name: dailyReportProps.itemsPerCheck as keyof DailyReport,
        label: dailyReportLabels.itemsPerCheck,
        type: resourceFieldTypes.number,
        disabled: true,
    },
];
