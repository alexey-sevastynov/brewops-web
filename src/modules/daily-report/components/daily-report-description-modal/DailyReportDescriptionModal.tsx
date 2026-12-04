"use client";

import { DailyReport } from "@/modules/daily-report/types/daily-report";
import { dailyReportLabels } from "@/modules/daily-report/constants/daily-report-labels";
import { Employee } from "@/modules/employee/types/employee";
import { VoidFunc, VoidFuncNoParam } from "@/shared/types/getter-setter-functions";
import { formatDateToLongDate } from "@/shared/utils/date";
import { ModalWindow } from "@/shared/ui/modal-window/ModalWindow";
import { Button } from "@/shared/ui/button/Button";
import { buttonVariantKeys } from "@/shared/ui/button/button-variant-keys";
import { iconNames } from "@/shared/ui/icon/icon-name";

interface DailyReportDescriptionModalProps {
    report?: DailyReport;
    onClose: VoidFuncNoParam;
    onEdit?: VoidFunc<DailyReport>;
}

function getModalSubtitle(report?: DailyReport): string | undefined {
    if (!report) return undefined;

    const dateLabel = formatDateToLongDate(report.date);
    const employee = report.employee as unknown as Employee | undefined;

    return employee?.name ? `${dateLabel} • ${employee.name}` : dateLabel;
}

export function DailyReportDescriptionModal({ report, onClose, onEdit }: DailyReportDescriptionModalProps) {
    const handleEditClick = () => {
        if (!report || !onEdit) return;

        onClose();
        onEdit(report);
    };

    return (
        <ModalWindow
            open={Boolean(report)}
            onOpenChange={(isOpen) => {
                if (!isOpen) onClose();
            }}
            title={dailyReportLabels.description}
            description={getModalSubtitle(report)}
            size="md"
            footer={
                <>
                    <Button
                        type="button"
                        variant={buttonVariantKeys.secondary}
                        text="Закрити"
                        onClick={onClose}
                    />
                    {onEdit && report && (
                        <Button
                            type="button"
                            variant={buttonVariantKeys.primary}
                            iconName={iconNames.edit}
                            text="Редагувати"
                            onClick={handleEditClick}
                        />
                    )}
                </>
            }
        >
            <div className="bg-muted/20 border-border/60 text-foreground custom-scrollbar max-h-[60dvh] overflow-y-auto rounded-lg border p-4 text-sm leading-relaxed break-words whitespace-pre-wrap">
                {report?.description}
            </div>
        </ModalWindow>
    );
}
