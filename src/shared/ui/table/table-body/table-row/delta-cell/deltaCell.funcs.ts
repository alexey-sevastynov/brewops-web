import { formatUah } from "@/shared/utils/currency";
import { formatNumber } from "@/shared/utils/number";
import {
    DeltaCellUnit,
    deltaCellUnits,
} from "@/shared/ui/table/table-body/table-row/delta-cell/delta-cell-unit";

const percentagePointUnit = "в.п.";

export function formatDeltaValue(value: number, unit: DeltaCellUnit) {
    const absoluteValue = Math.abs(value);
    const sign = value > 0 ? "+" : "−";

    if (unit === deltaCellUnits.currency) return `${sign}${formatUah(absoluteValue)}`;

    if (unit === deltaCellUnits.percent) return `${sign}${formatNumber(absoluteValue, 2)}%`;

    return `${sign}${formatNumber(absoluteValue, 2)} ${percentagePointUnit}`;
}
