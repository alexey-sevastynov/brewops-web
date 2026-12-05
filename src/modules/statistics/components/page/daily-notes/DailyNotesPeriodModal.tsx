"use client";

import { DailyReport } from "@/modules/daily-report/types/daily-report";
import { dailyReportLabels } from "@/modules/daily-report/constants/daily-report-labels";
import { getDailyNoteEmployeeName } from "@/modules/statistics/components/page/daily-notes/dailyNotes.funcs";
import { DateRange } from "@/shared/types/date-range/date-range-type";
import { VoidFunc } from "@/shared/types/getter-setter-functions";
import { Button } from "@/shared/ui/button/Button";
import { buttonVariantKeys } from "@/shared/ui/button/button-variant-keys";
import { formatDateRange } from "@/shared/ui/date-picker/rangeDatePicker.funcs";
import { Icon } from "@/shared/ui/icon/Icon";
import { iconNames } from "@/shared/ui/icon/icon-name";
import { ModalWindow } from "@/shared/ui/modal-window/ModalWindow";
import { formatUah } from "@/shared/utils/currency";
import { formatDateToLongDate, formatDateToShortDate } from "@/shared/utils/date";
import { iconColors } from "@/shared/ui/icon/icon-color";

interface DailyNotesPeriodModalProps {
    open: boolean;
    onOpenChange: VoidFunc<boolean>;
    dateRange: DateRange;
    reports: DailyReport[];
    selectedReport?: DailyReport;
    onSelectReport: VoidFunc<DailyReport | undefined>;
}

interface DailyNoteListItemProps {
    report: DailyReport;
    onSelect: VoidFunc<DailyReport>;
}

function getModalHeader(selectedReport: DailyReport | undefined, dateRange: DateRange) {
    if (!selectedReport) {
        return {
            title: "Нотатки за період",
            description: formatDateRange(dateRange),
        };
    }

    const dateLabel = formatDateToLongDate(selectedReport.date);
    const employeeName = getDailyNoteEmployeeName(selectedReport);

    return {
        title: dailyReportLabels.description,
        description: employeeName ? `${dateLabel} • ${employeeName}` : dateLabel,
    };
}

function DailyNoteListItem({ report, onSelect }: DailyNoteListItemProps) {
    const employeeName = getDailyNoteEmployeeName(report);

    return (
        <button
            type="button"
            onClick={() => onSelect(report)}
            className="border-border/80 bg-muted/10 hover:border-primary/50 hover:bg-muted/20 group w-full cursor-pointer rounded-xl border p-4 text-left transition-colors"
        >
            <div className="flex items-center justify-between gap-2 text-sm">
                <span className="text-foreground font-semibold">{formatDateToShortDate(report.date)}</span>
                {employeeName && <span className="text-muted-foreground truncate">{employeeName}</span>}
            </div>

            <p className="text-foreground/90 mt-2 line-clamp-3 text-sm leading-relaxed break-words whitespace-pre-wrap">
                {report.description}
            </p>

            <div className="mt-3 flex items-center justify-between gap-2 text-xs">
                <span className="text-muted-foreground">
                    {report.totalRevenue !== undefined ? `Виручка: ${formatUah(report.totalRevenue)}` : ""}
                </span>
                <span className="text-foreground group-hover:text-primary inline-flex items-center gap-1 font-medium transition-colors">
                    <span>Відкрити</span>
                    <Icon name={iconNames.chevronRight} className="h-3.5 w-3.5" />
                </span>
            </div>
        </button>
    );
}

export function DailyNotesPeriodModal({
    open,
    onOpenChange,
    dateRange,
    reports,
    selectedReport,
    onSelectReport,
}: DailyNotesPeriodModalProps) {
    const header = getModalHeader(selectedReport, dateRange);

    return (
        <ModalWindow
            open={open}
            onOpenChange={onOpenChange}
            title={header.title}
            description={header.description}
            size="md"
            footer={
                <>
                    {selectedReport && (
                        <Button
                            type="button"
                            variant={buttonVariantKeys.secondary}
                            iconColor={iconColors.primary}
                            iconName={iconNames.chevronLeft}
                            text="Назад"
                            onClick={() => onSelectReport(undefined)}
                        />
                    )}
                    <Button
                        type="button"
                        variant={buttonVariantKeys.secondary}
                        text="Закрити"
                        onClick={() => onOpenChange(false)}
                    />
                </>
            }
        >
            {selectedReport ? (
                <div className="bg-muted/20 border-border/60 text-foreground custom-scrollbar max-h-[60dvh] overflow-y-auto rounded-lg border p-4 text-sm leading-relaxed break-words whitespace-pre-wrap">
                    {selectedReport.description}
                </div>
            ) : (
                <div className="space-y-3">
                    {reports.map((report) => (
                        <DailyNoteListItem key={report._id} report={report} onSelect={onSelectReport} />
                    ))}
                </div>
            )}
        </ModalWindow>
    );
}
