import { ColumnDef } from "@tanstack/react-table";
import { resourceFieldTypes } from "@/shared/enums/resource-field-type";
import { createTableColumn } from "@/shared/lib/react-table/column/create-table-column";
import { KavappPrimeCostItem } from "@/modules/kavapp-prime-cost/types/kavapp-prime-cost-item";
import { kavappPrimeCostProps } from "@/modules/kavapp-prime-cost/constants/kavapp-prime-cost-props";
import { kavappPrimeCostLabels } from "@/modules/kavapp-prime-cost/constants/kavapp-prime-cost-labels";

export const kavappPrimeCostIdentityColumns: ColumnDef<KavappPrimeCostItem>[] = [
    createTableColumn<KavappPrimeCostItem>({
        accessorKey: kavappPrimeCostProps.name,
        header: kavappPrimeCostLabels.name,
        meta: {
            label: kavappPrimeCostLabels.name,
            resourceFieldType: resourceFieldTypes.text,
            filterable: true,
        },
    }),
    createTableColumn<KavappPrimeCostItem>({
        accessorKey: kavappPrimeCostProps.article,
        header: kavappPrimeCostLabels.article,
        meta: {
            label: kavappPrimeCostLabels.article,
            resourceFieldType: resourceFieldTypes.text,
            filterable: true,
        },
    }),
    createTableColumn<KavappPrimeCostItem>({
        accessorKey: kavappPrimeCostProps.manufacturer,
        header: kavappPrimeCostLabels.manufacturer,
        meta: {
            label: kavappPrimeCostLabels.manufacturer,
            resourceFieldType: resourceFieldTypes.text,
            filterable: true,
        },
    }),
];
