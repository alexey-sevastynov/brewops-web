import { ResourceFieldType } from "@/shared/enums/resource-field-type";
import "@tanstack/react-table";

declare module "@tanstack/react-table" {
    interface ColumnMeta<TData extends RowData, TValue> {
        label: string;
        resourceFieldType: ResourceFieldType;
        filterable: boolean;
        exportFormatter?: (value: unknown) => unknown;
    }

    interface TableMeta<TData extends RowData> {
        exportFileName: string;
        exportSheetName: string;
        tableTitle?: string;
        aiAnalysisProfile?: string;
        coffeeShopId?: string;
    }
}
