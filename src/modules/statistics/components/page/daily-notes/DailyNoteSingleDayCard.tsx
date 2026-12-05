import { DailyReport } from "@/modules/daily-report/types/daily-report";
import { dailyReportLabels } from "@/modules/daily-report/constants/daily-report-labels";
import { getDailyNoteEmployeeName } from "@/modules/statistics/components/page/daily-notes/dailyNotes.funcs";
import { VoidFunc } from "@/shared/types/getter-setter-functions";
import { Icon } from "@/shared/ui/icon/Icon";
import { iconNames } from "@/shared/ui/icon/icon-name";

interface DailyNoteSingleDayCardProps {
    report: DailyReport;
    onReadMore: VoidFunc<DailyReport>;
}

export function DailyNoteSingleDayCard({ report, onReadMore }: DailyNoteSingleDayCardProps) {
    const employeeName = getDailyNoteEmployeeName(report);

    return (
        <div className="border-border/80 bg-muted/10 rounded-xl border p-4">
            <div className="flex items-center gap-2 text-sm">
                <Icon name={iconNames.fileText} className="text-muted-foreground h-4 w-4 shrink-0" />
                <span className="text-foreground font-semibold">{dailyReportLabels.description}</span>
                {employeeName && <span className="text-muted-foreground truncate">• {employeeName}</span>}
            </div>

            <p className="text-foreground/90 mt-2 line-clamp-3 text-sm leading-relaxed break-words whitespace-pre-wrap">
                {report.description}
            </p>

            <div className="mt-2 flex justify-end">
                <button
                    type="button"
                    onClick={() => onReadMore(report)}
                    className="text-foreground hover:text-primary inline-flex cursor-pointer items-center gap-1 text-sm font-medium transition-colors"
                >
                    <span>Читати повністю</span>
                    <Icon name={iconNames.chevronRight} className="h-4 w-4" />
                </button>
            </div>
        </div>
    );
}
