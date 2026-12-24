"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table";
import { format } from "date-fns";
import { useAppDispatch } from "@/shared/lib/redux/hooks/use-app-dispatch";
import { useAppSelector } from "@/shared/lib/redux/hooks/use-app-selector";
import { useResourceTable } from "@/shared/lib/react-table/use-resource-table";
import {
    useTableStatePersistence,
    useTableStateStorageKey,
} from "@/shared/lib/react-table/use-table-state-persistence";
import { getTableStateColumnDescriptors } from "@/shared/lib/react-table/table-state-persistence";
import { createTableConfig } from "@/shared/lib/react-table/table-config";
import { defaultTablePageSize } from "@/shared/lib/react-table/constants";
import { DateRange } from "@/shared/types/date-range/date-range-type";
import { WithCoffeeShopId } from "@/shared/types/with-coffee-shop-id";
import { routeLabels } from "@/shared/constants/route-labels";
import { Title } from "@/shared/ui/typography/title/Title";
import { textPositions } from "@/shared/ui/typography/text-position";
import { Table } from "@/shared/ui/table/Table";
import { TableToolbox } from "@/shared/ui/table-toolbox/TableToolbox";
import { TablePager } from "@/shared/ui/table-pager/TablePager";
import { Privat24Balance, Privat24Transaction } from "@/modules/privat24/types/privat24";
import { Privat24TabKey, privat24TabKeys } from "@/modules/privat24/enums/privat24-tab-key";
import {
    privat24BalancesTableKey,
    privat24TransactionsTableKey,
} from "@/modules/privat24/constants/privat24-labels";
import { privat24TabLabels } from "@/modules/privat24/constants/privat24-tab-labels";
import { privat24TransactionColumns } from "@/modules/privat24/configs/privat24-transaction-columns";
import { privat24BalanceColumns } from "@/modules/privat24/configs/privat24-balance-columns";
import { getPrivat24Overview } from "@/modules/privat24/model/privat24-thunks";
import { Privat24Header } from "@/modules/privat24/components/privat24-header/Privat24Header";
import { Privat24Tabs } from "@/modules/privat24/components/privat24-tabs/Privat24Tabs";
import { Privat24SummaryCards } from "@/modules/privat24/components/privat24-summary-cards/Privat24SummaryCards";

function toIsoDate(date: Date) {
    return format(date, "yyyy-MM-dd");
}

function getDefaultDateRange(): DateRange {
    const today = new Date();

    return {
        from: today,
        to: today,
    };
}

export function Privat24Table({ coffeeShopId }: WithCoffeeShopId) {
    const dispatch = useAppDispatch();
    const { overview, loading, error } = useAppSelector((state) => state.privat24);
    const [activeTab, setActiveTab] = useState<Privat24TabKey>(privat24TabKeys.all);
    const [dateRange, setDateRange] = useState<DateRange>(getDefaultDateRange);

    const loadOverview = useCallback(() => {
        if (!dateRange.from || !dateRange.to) return;

        dispatch(
            getPrivat24Overview({
                coffeeShopId,
                startDate: toIsoDate(dateRange.from),
                endDate: toIsoDate(dateRange.to),
            }),
        );
    }, [dispatch, coffeeShopId, dateRange.from, dateRange.to]);

    useEffect(() => {
        loadOverview();
    }, [loadOverview]);

    const filteredTransactions = useMemo<Privat24Transaction[]>(() => {
        const items = overview?.transactions ?? [];

        if (activeTab === privat24TabKeys.incoming) {
            return items.filter((tx) => tx.direction === "incoming");
        }

        if (activeTab === privat24TabKeys.outgoing) {
            return items.filter((tx) => tx.direction === "outgoing");
        }

        return items;
    }, [overview?.transactions, activeTab]);

    const balances = useMemo<Privat24Balance[]>(() => overview?.balances ?? [], [overview?.balances]);

    const isBalancesTab = activeTab === privat24TabKeys.balances;

    return (
        <div className="w-full">
            <Title textPosition={textPositions.left}>{routeLabels.privat24}</Title>
            <div className="mb-4 flex flex-col gap-4">
                <Privat24Header
                    dateRange={dateRange}
                    onDateRangeChange={setDateRange}
                    onRefresh={loadOverview}
                    isLoading={loading}
                    iban={overview?.iban}
                />

                {overview?.summary && <Privat24SummaryCards summary={overview.summary} />}

                <Privat24Tabs activeTab={activeTab} onTabChange={setActiveTab} />

                {error && (
                    <div className="border-destructive/30 bg-destructive/10 text-destructive rounded-xl border p-3 text-sm">
                        {error.message}
                    </div>
                )}

                {overview?.truncated && (
                    <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-700 dark:text-amber-300">
                        За обраний період знайдено занадто багато записів — показано першу частину виписки.
                        Звузьте період для повної вигрузки.
                    </div>
                )}
            </div>

            {isBalancesTab ? (
                <Privat24BalancesDataTable coffeeShopId={coffeeShopId} data={balances} isLoading={loading} />
            ) : (
                <Privat24TransactionsDataTable
                    coffeeShopId={coffeeShopId}
                    data={filteredTransactions}
                    isLoading={loading}
                    sheetName={privat24TabLabels[activeTab]}
                />
            )}
        </div>
    );
}

function Privat24TransactionsDataTable({
    coffeeShopId,
    data,
    isLoading,
    sheetName,
}: {
    coffeeShopId: string;
    data: Privat24Transaction[];
    isLoading: boolean;
    sheetName: string;
}) {
    const resourceTable = useResourceTable<Privat24Transaction>();
    const persistableColumns = useMemo(() => getTableStateColumnDescriptors(privat24TransactionColumns), []);
    const storageKey = useTableStateStorageKey(coffeeShopId, privat24TransactionsTableKey);

    useTableStatePersistence({
        storageKey,
        columns: persistableColumns,
        tableState: resourceTable.tableViewState,
        onHydrate: resourceTable.setTableViewState,
    });

    const reactTable = useReactTable({
        data,
        columns: privat24TransactionColumns,
        state: resourceTable.tableState,
        onSortingChange: resourceTable.setSorting,
        onColumnFiltersChange: resourceTable.setColumnFilters,
        onColumnVisibilityChange: resourceTable.setColumnVisibility,
        onPaginationChange: resourceTable.setPagination,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        enableSorting: true,
        enableColumnResizing: true,
        columnResizeMode: "onChange",
        meta: {
            exportFileName: privat24TransactionsTableKey,
            exportSheetName: sheetName,
            tableTitle: routeLabels.privat24,
            coffeeShopId,
        },
    });

    return (
        <>
            <TableToolbox reactTable={reactTable} />
            <Table
                config={createTableConfig({
                    reactTable,
                    isLoading,
                    noDataMessage: "Немає операцій за обраний період",
                    stickyHeader: true,
                })}
            />
            <TablePager
                currentPage={reactTable.getState().pagination.pageIndex + 1}
                pageSize={reactTable.getState().pagination.pageSize}
                totalRows={reactTable.getFilteredRowModel().rows.length}
                pageCount={reactTable.getPageCount()}
                canNext={reactTable.getCanNextPage()}
                canPrevious={reactTable.getCanPreviousPage()}
                pageSizeOptions={[defaultTablePageSize, 50, 100]}
                onPageChange={(page) => reactTable.setPageIndex(page - 1)}
                onPageSizeChange={(size) => reactTable.setPageSize(size)}
            />
        </>
    );
}

function Privat24BalancesDataTable({
    coffeeShopId,
    data,
    isLoading,
}: {
    coffeeShopId: string;
    data: Privat24Balance[];
    isLoading: boolean;
}) {
    const resourceTable = useResourceTable<Privat24Balance>();
    const persistableColumns = useMemo(() => getTableStateColumnDescriptors(privat24BalanceColumns), []);
    const storageKey = useTableStateStorageKey(coffeeShopId, privat24BalancesTableKey);

    useTableStatePersistence({
        storageKey,
        columns: persistableColumns,
        tableState: resourceTable.tableViewState,
        onHydrate: resourceTable.setTableViewState,
    });

    const reactTable = useReactTable({
        data,
        columns: privat24BalanceColumns,
        state: resourceTable.tableState,
        onSortingChange: resourceTable.setSorting,
        onColumnFiltersChange: resourceTable.setColumnFilters,
        onColumnVisibilityChange: resourceTable.setColumnVisibility,
        onPaginationChange: resourceTable.setPagination,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        enableSorting: true,
        enableColumnResizing: true,
        columnResizeMode: "onChange",
        meta: {
            exportFileName: privat24BalancesTableKey,
            exportSheetName: privat24TabLabels[privat24TabKeys.balances],
            tableTitle: privat24TabLabels[privat24TabKeys.balances],
            coffeeShopId,
        },
    });

    return (
        <>
            <TableToolbox reactTable={reactTable} />
            <Table
                config={createTableConfig({
                    reactTable,
                    isLoading,
                    noDataMessage: "Немає даних про залишки за обраний період",
                    stickyHeader: true,
                })}
            />
            <TablePager
                currentPage={reactTable.getState().pagination.pageIndex + 1}
                pageSize={reactTable.getState().pagination.pageSize}
                totalRows={reactTable.getFilteredRowModel().rows.length}
                pageCount={reactTable.getPageCount()}
                canNext={reactTable.getCanNextPage()}
                canPrevious={reactTable.getCanPreviousPage()}
                pageSizeOptions={[defaultTablePageSize, 50, 100]}
                onPageChange={(page) => reactTable.setPageIndex(page - 1)}
                onPageSizeChange={(size) => reactTable.setPageSize(size)}
            />
        </>
    );
}
