import { ColumnDef } from "@tanstack/react-table";
import { resourceFieldTypes } from "@/shared/enums/resource-field-type";
import { createTableColumn } from "@/shared/lib/react-table/column/create-table-column";
import { KavappInventoryItem } from "@/modules/kavapp-inventory/types/kavapp-inventory-item";
import { kavappInventoryProps } from "@/modules/kavapp-inventory/constants/kavapp-inventory-props";
import { kavappInventoryLabels } from "@/modules/kavapp-inventory/constants/kavapp-inventory-labels";
import { CurrencyCell } from "@/shared/ui/table/table-body/table-row/currency-cell/CurrencyCell";
import { NumberCell } from "@/shared/ui/table/table-body/table-row/number-cell/NumberCell";
import { CurrencyFooterCell } from "@/shared/ui/table/table-footer/currency-footer-cell/CurrencyFooterCell";

export const kavappInventoryPriceColumns: ColumnDef<KavappInventoryItem>[] = [
    createTableColumn<KavappInventoryItem>({
        accessorKey: kavappInventoryProps.itemPrice,
        header: () => <div className="w-full text-right">{kavappInventoryLabels.itemPrice}</div>,
        cell: (cellInfo) => <CurrencyCell cellInfo={cellInfo} />,
        footer: (props) => <CurrencyFooterCell {...props} />,
        meta: {
            label: kavappInventoryLabels.itemPrice,
            resourceFieldType: resourceFieldTypes.number,
            filterable: false,
        },
    }),
    createTableColumn<KavappInventoryItem>({
        accessorKey: kavappInventoryProps.itemsCost,
        header: () => <div className="w-full text-right">{kavappInventoryLabels.itemsCost}</div>,
        cell: (cellInfo) => <CurrencyCell cellInfo={cellInfo} />,
        footer: (props) => <CurrencyFooterCell {...props} />,
        meta: {
            label: kavappInventoryLabels.itemsCost,
            resourceFieldType: resourceFieldTypes.number,
            filterable: false,
        },
    }),
    createTableColumn<KavappInventoryItem>({
        accessorKey: kavappInventoryProps.salePrice,
        header: () => <div className="w-full text-right">{kavappInventoryLabels.salePrice}</div>,
        cell: (cellInfo) => <CurrencyCell cellInfo={cellInfo} />,
        footer: (props) => <CurrencyFooterCell {...props} />,
        meta: {
            label: kavappInventoryLabels.salePrice,
            resourceFieldType: resourceFieldTypes.number,
            filterable: false,
        },
    }),
    createTableColumn<KavappInventoryItem>({
        accessorKey: kavappInventoryProps.saleCost,
        header: () => <div className="w-full text-right">{kavappInventoryLabels.saleCost}</div>,
        cell: (cellInfo) => <CurrencyCell cellInfo={cellInfo} />,
        footer: (props) => <CurrencyFooterCell {...props} />,
        meta: {
            label: kavappInventoryLabels.saleCost,
            resourceFieldType: resourceFieldTypes.number,
            filterable: false,
        },
    }),
    createTableColumn<KavappInventoryItem>({
        accessorKey: kavappInventoryProps.pack,
        header: () => <div className="w-full text-right">{kavappInventoryLabels.pack}</div>,
        cell: (cellInfo) => <NumberCell cellInfo={cellInfo} />,
        meta: {
            label: kavappInventoryLabels.pack,
            resourceFieldType: resourceFieldTypes.number,
            filterable: false,
        },
    }),
    createTableColumn<KavappInventoryItem>({
        accessorKey: kavappInventoryProps.packPrice,
        header: () => <div className="w-full text-right">{kavappInventoryLabels.packPrice}</div>,
        cell: (cellInfo) => <CurrencyCell cellInfo={cellInfo} />,
        meta: {
            label: kavappInventoryLabels.packPrice,
            resourceFieldType: resourceFieldTypes.number,
            filterable: false,
        },
    }),
];
