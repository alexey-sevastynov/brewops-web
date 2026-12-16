import { ColumnDef } from "@tanstack/react-table";
import { resourceFieldTypes } from "@/shared/enums/resource-field-type";
import { createTableColumn } from "@/shared/lib/react-table/column/create-table-column";
import { KavappInventoryItem } from "@/modules/kavapp-inventory/types/kavapp-inventory-item";
import { kavappInventoryProps } from "@/modules/kavapp-inventory/constants/kavapp-inventory-props";
import { kavappInventoryLabels } from "@/modules/kavapp-inventory/constants/kavapp-inventory-labels";
import { kavappInventoryUnitLabels } from "@/modules/kavapp-inventory/constants/kavapp-inventory-unit-labels";
import { NumberCell } from "@/shared/ui/table/table-body/table-row/number-cell/NumberCell";
import { StockRunwayCell } from "@/modules/kavapp-inventory/components/stock-runway-cell/StockRunwayCell";

export const kavappInventoryStockColumns: ColumnDef<KavappInventoryItem>[] = [
    createTableColumn<KavappInventoryItem>({
        accessorKey: kavappInventoryProps.itemcount,
        header: () => <div className="w-full text-right">{kavappInventoryLabels.itemcount}</div>,
        cell: (cellInfo) => <NumberCell cellInfo={cellInfo} />,
        meta: {
            label: kavappInventoryLabels.itemcount,
            resourceFieldType: resourceFieldTypes.number,
            filterable: false,
        },
    }),
    createTableColumn<KavappInventoryItem>({
        accessorKey: kavappInventoryProps.units,
        header: kavappInventoryLabels.units,
        cell: (cellInfo) => kavappInventoryUnitLabels[cellInfo.getValue() as 1 | 2 | 4],
        meta: {
            label: kavappInventoryLabels.units,
            resourceFieldType: resourceFieldTypes.text,
            filterable: false,
        },
    }),
    createTableColumn<KavappInventoryItem>({
        accessorKey: kavappInventoryProps.daysLeft,
        header: () => <div className="w-full text-right">{kavappInventoryLabels.daysLeft}</div>,
        cell: (cellInfo) => <StockRunwayCell cellInfo={cellInfo} />,
        meta: {
            label: kavappInventoryLabels.daysLeft,
            resourceFieldType: resourceFieldTypes.number,
            filterable: false,
        },
    }),
];
