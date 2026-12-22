"use client";

import { useCallback, useEffect } from "react";
import { useAppDispatch } from "@/shared/lib/redux/hooks/use-app-dispatch";
import { CreateActionsColumn, ResourceTable } from "@/shared/ui/resource-table/ResourceTable";
import { resourceNames } from "@/shared/constants/resource-names";
import { useAppSelector } from "@/shared/lib/redux/hooks/use-app-selector";
import { WithCoffeeShopId } from "@/shared/types/with-coffee-shop-id";
import { routeLabels } from "@/shared/constants/route-labels";
import { useCoffeeShopResourcePermissions } from "@/modules/coffee-shop/hooks/use-coffee-shop-resource-permissions";
import { ExpenseReport } from "@/modules/expense-report/types/expense-report";
import { canManageCoffeeShopResource } from "@/modules/coffee-shop/utils/coffee-shop-permissions";
import { expenseReportColumns } from "@/modules/expense-report/configs/expense-report-columns";
import { expenseReportFormFields } from "@/modules/expense-report/configs/expense-report-form-fields";
import { createExpenseReportActionsColumn } from "@/modules/expense-report/configs/expense-report-actions";
import { expenseReportTypes } from "@/modules/expense-report/enums/expense-report-type";
import {
    createExpenseReport,
    deleteExpenseReport,
    getAllExpenseReports,
    updateExpenseReport,
} from "@/modules/expense-report/model/expense-report-thunks";

export function ExpenseReportResourceTable({ coffeeShopId }: WithCoffeeShopId) {
    const dispatch = useAppDispatch();
    const reports = useAppSelector((state) => state.expenseReport.data);
    const isLoadingReports = useAppSelector((state) => state.expenseReport.loading);
    const coffeeShopResourcePermissions = useCoffeeShopResourcePermissions(
        coffeeShopId,
        resourceNames.expenseReports,
    );

    useEffect(() => {
        dispatch(getAllExpenseReports(coffeeShopId));
    }, [dispatch, coffeeShopId]);

    const createActionsColumn = useCallback<CreateActionsColumn<ExpenseReport>>(
        (onDelete, onEdit) =>
            createExpenseReportActionsColumn(onDelete, onEdit, {
                canWrite: coffeeShopResourcePermissions.canWrite,
                canDelete: coffeeShopResourcePermissions.canDelete,
            }),
        [coffeeShopResourcePermissions],
    );

    return (
        <ResourceTable<ExpenseReport>
            title={routeLabels.expenseReports}
            data={reports}
            isLoading={isLoadingReports}
            columns={expenseReportColumns}
            formFields={expenseReportFormFields}
            defaultValues={{ type: expenseReportTypes.daily }}
            createActionsColumn={
                canManageCoffeeShopResource(coffeeShopResourcePermissions)
                    ? createActionsColumn
                    : undefined
            }
            addButtonLabel={coffeeShopResourcePermissions.canWrite ? "Додати звіт" : undefined}
            createTitle="Створити звіт про витрати"
            editTitle="Редагувати звіт про витрати"
            deleteConfirmDescription="Ви дійсно хочете видалити цей звіт про витрати?"
            onCreate={
                coffeeShopResourcePermissions.canWrite
                    ? async (expenseReport) => {
                          await dispatch(createExpenseReport({ coffeeShopId, expenseReport })).unwrap();
                          await dispatch(getAllExpenseReports(coffeeShopId));
                      }
                    : undefined
            }
            onUpdate={
                coffeeShopResourcePermissions.canWrite
                    ? async (expenseReport) => {
                          await dispatch(updateExpenseReport({ coffeeShopId, expenseReport })).unwrap();
                          await dispatch(getAllExpenseReports(coffeeShopId));
                      }
                    : undefined
            }
            onDelete={
                coffeeShopResourcePermissions.canDelete
                    ? async (id) => {
                          await dispatch(deleteExpenseReport({ coffeeShopId, id })).unwrap();
                      }
                    : undefined
            }
            exportConfig={{
                fileName: "expense-reports",
                sheetName: routeLabels.expenseReports,
            }}
            coffeeShopId={coffeeShopId}
            stickyHeader={true}
        />
    );
}
