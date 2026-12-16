import { CellContext } from "@tanstack/react-table";
import { formatNumber } from "@/shared/utils/number";

interface StockRunwayCellProps<TData> {
    cellInfo: CellContext<TData, unknown>;
}

export function StockRunwayCell<TData>({ cellInfo }: StockRunwayCellProps<TData>) {
    const daysLeft = cellInfo.getValue<number | null | undefined>();

    if (typeof daysLeft !== "number") {
        return <div className="text-muted-foreground w-full text-right">—</div>;
    }

    return <div className="w-full text-right">≈ {formatNumber(daysLeft)}</div>;
}
