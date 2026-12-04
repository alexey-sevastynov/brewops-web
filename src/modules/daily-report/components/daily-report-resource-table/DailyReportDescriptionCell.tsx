import { CellContext } from "@tanstack/react-table";
import { DailyReport } from "@/modules/daily-report/types/daily-report";
import { VoidFunc } from "@/shared/types/getter-setter-functions";
import { Icon } from "@/shared/ui/icon/Icon";
import { iconNames } from "@/shared/ui/icon/icon-name";

interface DailyReportDescriptionCellProps {
    cellInfo: CellContext<DailyReport, unknown>;
    onPreview?: VoidFunc<DailyReport>;
}

export function DailyReportDescriptionCell({ cellInfo, onPreview }: DailyReportDescriptionCellProps) {
    const value = cellInfo.getValue() as string | undefined;

    if (!value?.trim()) {
        return null;
    }

    const previewText = value.replace(/\s+/g, " ").trim();
    const report = cellInfo.row.original;

    return (
        <button
            type="button"
            title="Переглянути опис дня"
            onClick={(e) => {
                e.stopPropagation();
                onPreview?.(report);
            }}
            className="text-foreground hover:text-primary flex max-w-[200px] cursor-pointer items-center gap-1.5 text-left transition-colors"
        >
            <Icon name={iconNames.fileText} className="text-muted-foreground h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{previewText}</span>
        </button>
    );
}
