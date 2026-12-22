"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { WithCoffeeShopId } from "@/shared/types/with-coffee-shop-id";
import { useAppDispatch } from "@/shared/lib/redux/hooks/use-app-dispatch";
import { useAppSelector } from "@/shared/lib/redux/hooks/use-app-selector";
import { CreateActionsColumn, ResourceTable } from "@/shared/ui/resource-table/ResourceTable";
import { Button } from "@/shared/ui/button/Button";
import { iconNames } from "@/shared/ui/icon/icon-name";
import { DailyReport } from "@/modules/daily-report/types/daily-report";
import { createDailyReportColumns } from "@/modules/daily-report/configs/daily-report-columns";
import { createDailyReportActionsColumn } from "@/modules/daily-report/configs/daily-report-actions";
import { useCoffeeShopResourcePermissions } from "@/modules/coffee-shop/hooks/use-coffee-shop-resource-permissions";
import { resourceNames } from "@/shared/constants/resource-names";
import { deleteDailyReport, getAllDailyReports } from "@/modules/daily-report/model/daily-report-thunks";
import { routeLabels } from "@/shared/constants/route-labels";
import { canManageCoffeeShopResource } from "@/modules/coffee-shop/utils/coffee-shop-permissions";
import { DailyReportModal } from "@/modules/daily-report/components/daily-report-modal/DailyReportModal";
import { DailyReportDescriptionModal } from "@/modules/daily-report/components/daily-report-description-modal/DailyReportDescriptionModal";

function useDailyReportTableModals() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingReport, setEditingReport] = useState<DailyReport | undefined>(undefined);
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);
    const [previewingReport, setPreviewingReport] = useState<DailyReport | undefined>(undefined);

    const handleCreateClick = useCallback(() => {
        setEditingReport(undefined);
        setIsModalOpen(true);
    }, []);

    const handleEditClick = useCallback((report: DailyReport) => {
        setEditingReport(report);
        setIsModalOpen(true);
    }, []);

    const handlePreviewClick = useCallback((report: DailyReport) => {
        setPreviewingReport(report);
        setIsPreviewOpen(true);
    }, []);

    return {
        isModalOpen,
        setIsModalOpen,
        editingReport,
        isPreviewOpen,
        setIsPreviewOpen,
        previewingReport,
        handleCreateClick,
        handleEditClick,
        handlePreviewClick,
    };
}

export function DailyReportResourceTable({ coffeeShopId }: WithCoffeeShopId) {
    const dispatch = useAppDispatch();
    const reports = useAppSelector((state) => state.dailyReport.data);
    const isLoadingReports = useAppSelector((state) => state.dailyReport.loading);
    const coffeeShopResourcePermissions = useCoffeeShopResourcePermissions(
        coffeeShopId,
        resourceNames.dailyReports,
    );
    const modals = useDailyReportTableModals();

    const columns = useMemo(
        () => createDailyReportColumns(modals.handlePreviewClick),
        [modals.handlePreviewClick],
    );

    const createActionsColumn = useCallback<CreateActionsColumn<DailyReport>>(
        (onDelete) =>
            createDailyReportActionsColumn(onDelete, modals.handleEditClick, {
                canWrite: coffeeShopResourcePermissions.canWrite,
                canDelete: coffeeShopResourcePermissions.canDelete,
            }),
        [coffeeShopResourcePermissions, modals.handleEditClick],
    );

    useEffect(() => {
        dispatch(getAllDailyReports(coffeeShopId));
    }, [dispatch, coffeeShopId]);

    const highlightDates = useMemo(() => reports.map((report) => new Date(report.date)), [reports]);

    return (
        <>
            <ResourceTable<DailyReport>
                title={routeLabels.dailyReports}
                data={reports}
                isLoading={isLoadingReports}
                columns={columns}
                createActionsColumn={
                    canManageCoffeeShopResource(coffeeShopResourcePermissions)
                        ? createActionsColumn
                        : undefined
                }
                onDelete={
                    coffeeShopResourcePermissions.canDelete
                        ? async (id) => {
                              await dispatch(deleteDailyReport({ coffeeShopId, id })).unwrap();
                          }
                        : undefined
                }
                deleteConfirmDescription="Ви дійсно хочете видалити цей щоденний звіт?"
                exportConfig={{
                    fileName: "daily-reports",
                    sheetName: routeLabels.dailyReports,
                }}
                coffeeShopId={coffeeShopId}
                stickyHeader={true}
            >
                {coffeeShopResourcePermissions.canWrite && (
                    <Button iconName={iconNames.plus} text="Додати звіт" onClick={modals.handleCreateClick} />
                )}
            </ResourceTable>

            <DailyReportModal
                open={modals.isModalOpen}
                onOpenChange={modals.setIsModalOpen}
                coffeeShopId={coffeeShopId}
                reportToEdit={modals.editingReport}
                highlightDates={highlightDates}
            />

            <DailyReportDescriptionModal
                open={modals.isPreviewOpen}
                onOpenChange={modals.setIsPreviewOpen}
                report={modals.previewingReport}
                onEdit={coffeeShopResourcePermissions.canWrite ? modals.handleEditClick : undefined}
            />
        </>
    );
}
