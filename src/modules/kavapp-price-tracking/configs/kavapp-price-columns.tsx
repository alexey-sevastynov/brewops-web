import { ColumnDef } from "@tanstack/react-table";
import { resourceFieldTypes } from "@/shared/enums/resource-field-type";
import { createTableColumn } from "@/shared/lib/react-table/column/create-table-column";
import { CurrencyCell } from "@/shared/ui/table/table-body/table-row/currency-cell/CurrencyCell";
import { NumberCell } from "@/shared/ui/table/table-body/table-row/number-cell/NumberCell";
import { KavappPriceItem } from "@/modules/kavapp-price-tracking/types/kavapp-price";
import { kavappPriceProps } from "@/modules/kavapp-price-tracking/constants/kavapp-price-props";
import { kavappPriceLabels } from "@/modules/kavapp-price-tracking/constants/kavapp-price-labels";

export const kavappPriceColumns: ColumnDef<KavappPriceItem>[] = [
    createTableColumn<KavappPriceItem>({
        accessorKey: kavappPriceProps.name,
        header: kavappPriceLabels.name,
        cell: ({ row }) => row.original.groupName ? `${row.original.name} / ${row.original.groupName}` : row.original.name,
        meta: { label: kavappPriceLabels.name, resourceFieldType: resourceFieldTypes.text, filterable: true },
    }),
    createTableColumn<KavappPriceItem>({
        accessorKey: kavappPriceProps.pack,
        header: () => <div className="w-full text-right">{kavappPriceLabels.pack}</div>,
        cell: (cellInfo) => <NumberCell cellInfo={cellInfo} />,
        meta: { label: kavappPriceLabels.pack, resourceFieldType: resourceFieldTypes.number, filterable: false },
    }),
    createTableColumn<KavappPriceItem>({
        accessorKey: kavappPriceProps.unitsName,
        header: kavappPriceLabels.unitsName,
        meta: { label: kavappPriceLabels.unitsName, resourceFieldType: resourceFieldTypes.text, filterable: false },
    }),
    createTableColumn<KavappPriceItem>({
        accessorKey: kavappPriceProps.packPrice,
        header: () => <div className="w-full text-right">{kavappPriceLabels.packPrice}</div>,
        cell: (cellInfo) => <CurrencyCell cellInfo={cellInfo} />,
        meta: { label: kavappPriceLabels.packPrice, resourceFieldType: resourceFieldTypes.number, filterable: false },
    }),
];
