import { ColumnDef } from "@tanstack/react-table";
import { resourceFieldTypes } from "@/shared/enums/resource-field-type";
import { createTableColumn } from "@/shared/lib/react-table/column/create-table-column";
import { KavappInventoryItem } from "@/modules/kavapp-inventory/types/kavapp-inventory-item";
import { kavappInventoryUsageLabels } from "@/modules/kavapp-inventory/constants/kavapp-inventory-labels";
import { NumberCell } from "@/shared/ui/table/table-body/table-row/number-cell/NumberCell";

export const kavappInventoryUsageColumns: ColumnDef<KavappInventoryItem>[] = [
    createTableColumn<KavappInventoryItem>({
        id: "used7d",
        accessorFn: (row) => row.usage?.presets.days7 ?? null,
        header: () => <div className="w-full text-right">{kavappInventoryUsageLabels.used7d}</div>,
        cell: (cellInfo) => <NumberCell cellInfo={cellInfo} />,
        meta: {
            label: kavappInventoryUsageLabels.used7d,
            resourceFieldType: resourceFieldTypes.number,
            filterable: false,
        },
    }),
    createTableColumn<KavappInventoryItem>({
        id: "used14d",
        accessorFn: (row) => row.usage?.presets.days14 ?? null,
        header: () => <div className="w-full text-right">{kavappInventoryUsageLabels.used14d}</div>,
        cell: (cellInfo) => <NumberCell cellInfo={cellInfo} />,
        meta: {
            label: kavappInventoryUsageLabels.used14d,
            resourceFieldType: resourceFieldTypes.number,
            filterable: false,
        },
    }),
    createTableColumn<KavappInventoryItem>({
        id: "used30d",
        accessorFn: (row) => row.usage?.presets.days30 ?? null,
        header: () => <div className="w-full text-right">{kavappInventoryUsageLabels.used30d}</div>,
        cell: (cellInfo) => <NumberCell cellInfo={cellInfo} />,
        meta: {
            label: kavappInventoryUsageLabels.used30d,
            resourceFieldType: resourceFieldTypes.number,
            filterable: false,
        },
    }),
];
