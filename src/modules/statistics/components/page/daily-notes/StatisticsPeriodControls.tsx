"use client";

import { useMemo, useState } from "react";
import { DailyReport } from "@/modules/daily-report/types/daily-report";
import { DailyReportDescriptionModal } from "@/modules/daily-report/components/daily-report-description-modal/DailyReportDescriptionModal";
import { DailyNoteSingleDayCard } from "@/modules/statistics/components/page/daily-notes/DailyNoteSingleDayCard";
import { DailyNotesPeriodModal } from "@/modules/statistics/components/page/daily-notes/DailyNotesPeriodModal";
import {
    getDailyNotesInPeriod,
    isSingleDayPeriod,
} from "@/modules/statistics/components/page/daily-notes/dailyNotes.funcs";
import { DateRange } from "@/shared/types/date-range/date-range-type";
import { VoidFunc } from "@/shared/types/getter-setter-functions";
import { Button } from "@/shared/ui/button/Button";
import { buttonVariantKeys } from "@/shared/ui/button/button-variant-keys";
import { RangeDatePicker } from "@/shared/ui/date-picker/RangeDatePicker";
import { iconColors } from "@/shared/ui/icon/icon-color";
import { iconNames } from "@/shared/ui/icon/icon-name";
import { getYearWithOffset } from "@/shared/utils/date";

interface StatisticsPeriodControlsProps {
    dateRange: DateRange;
    onDateRangeChange: VoidFunc<DateRange>;
    highlightDates: Date[];
    dailyReports: DailyReport[];
    isNotesReady: boolean;
}

export function StatisticsPeriodControls({
    dateRange,
    onDateRangeChange,
    highlightDates,
    dailyReports,
    isNotesReady,
}: StatisticsPeriodControlsProps) {
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);
    const [previewReport, setPreviewReport] = useState<DailyReport | undefined>(undefined);
    const [isPeriodModalOpen, setIsPeriodModalOpen] = useState(false);
    const [selectedPeriodReport, setSelectedPeriodReport] = useState<DailyReport | undefined>(undefined);

    const notesInPeriod = useMemo(
        () => (isNotesReady ? getDailyNotesInPeriod(dailyReports, dateRange) : []),
        [isNotesReady, dailyReports, dateRange],
    );

    const isSingleDay = isSingleDayPeriod(dateRange);
    const singleDayNote = isSingleDay ? notesInPeriod[0] : undefined;
    const showPeriodButton = !isSingleDay && notesInPeriod.length > 0;

    const handleReadMore = (report: DailyReport) => {
        setPreviewReport(report);
        setIsPreviewOpen(true);
    };

    const handleOpenPeriodModal = () => {
        setSelectedPeriodReport(undefined);
        setIsPeriodModalOpen(true);
    };

    return (
        <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <RangeDatePicker
                    value={dateRange}
                    onChange={onDateRangeChange}
                    toYear={getYearWithOffset(1)}
                    highlightDates={highlightDates}
                    className="max-w-sm"
                />

                {showPeriodButton && (
                    <Button
                        type="button"
                        variant={buttonVariantKeys.outline}
                        iconName={iconNames.fileText}
                        iconColor={iconColors.primary}
                        text={`Нотатки за період (${notesInPeriod.length})`}
                        onClick={handleOpenPeriodModal}
                        className="w-full shrink-0 sm:w-auto"
                    />
                )}
            </div>

            {singleDayNote && <DailyNoteSingleDayCard report={singleDayNote} onReadMore={handleReadMore} />}

            <DailyReportDescriptionModal
                open={isPreviewOpen}
                onOpenChange={setIsPreviewOpen}
                report={previewReport}
            />

            <DailyNotesPeriodModal
                open={isPeriodModalOpen}
                onOpenChange={setIsPeriodModalOpen}
                dateRange={dateRange}
                reports={notesInPeriod}
                selectedReport={selectedPeriodReport}
                onSelectReport={setSelectedPeriodReport}
            />
        </div>
    );
}
