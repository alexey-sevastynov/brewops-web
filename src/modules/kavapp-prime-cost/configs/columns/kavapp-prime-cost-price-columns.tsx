import { ColumnDef } from "@tanstack/react-table";
import { resourceFieldTypes } from "@/shared/enums/resource-field-type";
import { createTableColumn } from "@/shared/lib/react-table/column/create-table-column";
import { KavappPrimeCostItem } from "@/modules/kavapp-prime-cost/types/kavapp-prime-cost-item";
import { kavappPrimeCostProps } from "@/modules/kavapp-prime-cost/constants/kavapp-prime-cost-props";
import { kavappPrimeCostLabels } from "@/modules/kavapp-prime-cost/constants/kavapp-prime-cost-labels";
import { CurrencyCell } from "@/shared/ui/table/table-body/table-row/currency-cell/CurrencyCell";
import { PercentCell } from "@/shared/ui/table/table-body/table-row/percent-cell/PercentCell";

export const kavappPrimeCostPriceColumns: ColumnDef<KavappPrimeCostItem>[] = [
    createTableColumn<KavappPrimeCostItem>({
        accessorKey: kavappPrimeCostProps.price,
        header: () => <div className="w-full text-right">{kavappPrimeCostLabels.price}</div>,
        cell: (cellInfo) => <CurrencyCell cellInfo={cellInfo} />,
        meta: {
            label: kavappPrimeCostLabels.price,
            resourceFieldType: resourceFieldTypes.number,
            filterable: false,
        },
    }),
    createTableColumn<KavappPrimeCostItem>({
        accessorKey: kavappPrimeCostProps.cost,
        header: () => <div className="w-full text-right">{kavappPrimeCostLabels.cost}</div>,
        cell: (cellInfo) => <CurrencyCell cellInfo={cellInfo} />,
        meta: {
            label: kavappPrimeCostLabels.cost,
            resourceFieldType: resourceFieldTypes.number,
            filterable: false,
        },
    }),
    createTableColumn<KavappPrimeCostItem>({
        accessorKey: kavappPrimeCostProps.profit,
        header: () => <div className="w-full text-right">{kavappPrimeCostLabels.profit}</div>,
        cell: (cellInfo) => <CurrencyCell cellInfo={cellInfo} />,
        meta: {
            label: kavappPrimeCostLabels.profit,
            resourceFieldType: resourceFieldTypes.number,
            filterable: false,
        },
    }),
    createTableColumn<KavappPrimeCostItem>({
        accessorKey: kavappPrimeCostProps.profitPercent,
        header: () => <div className="w-full text-right">{kavappPrimeCostLabels.profitPercent}</div>,
        cell: (cellInfo) => <PercentCell cellInfo={cellInfo} />,
        meta: {
            label: kavappPrimeCostLabels.profitPercent,
            resourceFieldType: resourceFieldTypes.number,
            filterable: false,
        },
    }),
];
