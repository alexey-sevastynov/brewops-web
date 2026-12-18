import { ColumnDef } from "@tanstack/react-table";
import { resourceFieldTypes } from "@/shared/enums/resource-field-type";
import { createTableColumn } from "@/shared/lib/react-table/column/create-table-column";
import { DeltaCell } from "@/shared/ui/table/table-body/table-row/delta-cell/DeltaCell";
import { deltaCellUnits } from "@/shared/ui/table/table-body/table-row/delta-cell/delta-cell-unit";
import { KavappPrimeCostItem } from "@/modules/kavapp-prime-cost/types/kavapp-prime-cost-item";
import { kavappPrimeCostProps } from "@/modules/kavapp-prime-cost/constants/kavapp-prime-cost-props";
import {
    kavappPrimeCostLabels,
    kavappPrimeCostMessages,
} from "@/modules/kavapp-prime-cost/constants/kavapp-prime-cost-labels";

export const kavappPrimeCostDeltaColumns: ColumnDef<KavappPrimeCostItem>[] = [
    createTableColumn<KavappPrimeCostItem>({
        id: kavappPrimeCostProps.costDelta,
        accessorFn: (row) => row.costDelta ?? undefined,
        header: () => (
            <div className="w-full text-right" title={kavappPrimeCostMessages.deltaHint}>
                {kavappPrimeCostLabels.costDelta}
            </div>
        ),
        cell: (cellInfo) => (
            <DeltaCell
                value={cellInfo.getValue<number | null | undefined>()}
                unit={deltaCellUnits.currency}
                isGrowthGood={false}
                secondaryValue={cellInfo.row.original.costDeltaPercent}
                secondaryUnit={deltaCellUnits.percent}
            />
        ),
        meta: {
            label: kavappPrimeCostLabels.costDelta,
            resourceFieldType: resourceFieldTypes.number,
            filterable: false,
        },
    }),
    createTableColumn<KavappPrimeCostItem>({
        id: kavappPrimeCostProps.marginDelta,
        accessorFn: (row) => row.marginDelta ?? undefined,
        header: () => (
            <div className="w-full text-right" title={kavappPrimeCostMessages.deltaHint}>
                {kavappPrimeCostLabels.marginDelta}
            </div>
        ),
        cell: (cellInfo) => (
            <DeltaCell
                value={cellInfo.getValue<number | null | undefined>()}
                unit={deltaCellUnits.percentagePoint}
                isGrowthGood
            />
        ),
        meta: {
            label: kavappPrimeCostLabels.marginDelta,
            resourceFieldType: resourceFieldTypes.number,
            filterable: false,
        },
    }),
];
