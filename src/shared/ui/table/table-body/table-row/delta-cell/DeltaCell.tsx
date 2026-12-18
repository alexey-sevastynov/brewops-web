import { cn } from "@/shared/lib/cn";
import { Icon } from "@/shared/ui/icon/Icon";
import { iconColors } from "@/shared/ui/icon/icon-color";
import { iconNames } from "@/shared/ui/icon/icon-name";
import { iconSizes } from "@/shared/ui/icon/icon-size";
import { iconStrokeWidths } from "@/shared/ui/icon/icon-stroke-width";
import { isNumber } from "@/shared/utils/guards";
import {
    DeltaCellUnit,
    deltaCellUnits,
} from "@/shared/ui/table/table-body/table-row/delta-cell/delta-cell-unit";
import { formatDeltaValue } from "@/shared/ui/table/table-body/table-row/delta-cell/deltaCell.funcs";

interface DeltaCellProps {
    value: number | null | undefined;
    unit: DeltaCellUnit;
    isGrowthGood?: boolean;
    secondaryValue?: number | null;
    secondaryUnit?: DeltaCellUnit;
}

export function DeltaCell({
    value,
    unit,
    isGrowthGood = true,
    secondaryValue,
    secondaryUnit = deltaCellUnits.percent,
}: DeltaCellProps) {
    if (!isNumber(value) || value === 0) {
        return <div className="text-muted-foreground w-full text-right">—</div>;
    }

    const isGrowth = value > 0;
    const isPositiveResult = isGrowth === isGrowthGood;
    const toneColor = isPositiveResult ? iconColors.success : iconColors.destructive;

    return (
        <div
            className={cn(
                "flex w-full items-center justify-end gap-1 text-sm font-medium whitespace-nowrap",
                toneColor,
            )}
        >
            <Icon
                name={isGrowth ? iconNames.trendingUp : iconNames.trendingDown}
                color={toneColor}
                size={iconSizes.small}
                strokeWidth={iconStrokeWidths.thick}
            />
            <span>{formatDeltaValue(value, unit)}</span>
            {isNumber(secondaryValue) && secondaryValue !== 0 && (
                <span className="opacity-70">({formatDeltaValue(secondaryValue, secondaryUnit)})</span>
            )}
        </div>
    );
}
