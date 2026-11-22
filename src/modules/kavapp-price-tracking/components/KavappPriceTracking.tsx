"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table";
import { useAppDispatch } from "@/shared/lib/redux/hooks/use-app-dispatch";
import { useAppSelector } from "@/shared/lib/redux/hooks/use-app-selector";
import { useResourceTable } from "@/shared/lib/react-table/use-resource-table";
import { createTableConfig } from "@/shared/lib/react-table/table-config";
import { WithCoffeeShopId } from "@/shared/types/with-coffee-shop-id";
import { Title } from "@/shared/ui/typography/title/Title";
import { textPositions } from "@/shared/ui/typography/text-position";
import { TableToolbox } from "@/shared/ui/table-toolbox/TableToolbox";
import { Table } from "@/shared/ui/table/Table";
import { TablePager } from "@/shared/ui/table-pager/TablePager";
import { Button } from "@/shared/ui/button/Button";
import { iconNames } from "@/shared/ui/icon/icon-name";
import { Text } from "@/shared/ui/typography/text/Text";
import { formatDateToDateTime } from "@/shared/utils/date";
import { appToast } from "@/shared/lib/toast";
import { defaultTablePageSize } from "@/shared/lib/react-table/constants";
import { KavappCategoryKey, kavappCategoryKeys } from "@/modules/kavapp/shared/enums/kavapp-category-key";
import { KavappCategoryTabs } from "@/modules/kavapp/shared/components/KavappCategoryTabs";
import {
    KavappPriceItem,
    KavappPriceResponse,
} from "@/modules/kavapp-price-tracking/types/kavapp-price";
import { kavappPriceColumns } from "@/modules/kavapp-price-tracking/configs/kavapp-price-columns";
import {
    getKavappPrices,
    getLatestKavappPriceSnapshot,
    syncKavappPrices,
} from "@/modules/kavapp-price-tracking/model/kavapp-price-thunks";
import { selectWorkspaceByCoffeeShopId } from "@/modules/workspace/model/workspace-selectors";
import { isFreePlan } from "@/modules/workspace/utils/guards";
import { KavappPlanRestrictedNotice } from "@/modules/kavapp-inventory/components/KavappPlanRestrictedNotice";

export function KavappPriceTracking({ coffeeShopId }: WithCoffeeShopId) {
    const dispatch = useAppDispatch();
    const state = useAppSelector((appState) => appState.kavappPrices);
    const workspace = useAppSelector((appState) => selectWorkspaceByCoffeeShopId(appState, coffeeShopId));
    const [activeCategory, setActiveCategory] = useState<KavappCategoryKey>(kavappCategoryKeys.product);

    useEffect(() => {
        dispatch(getKavappPrices({ coffeeShopId }));
        dispatch(getLatestKavappPriceSnapshot({ coffeeShopId }));
    }, [dispatch, coffeeShopId]);

    const filteredData: KavappPriceItem[] = useMemo(() => {
        return getKavappPriceRows(state.prices, activeCategory);
    }, [state.prices, activeCategory]);

    const handleSync = useCallback(async () => {
        try {
            const result = await dispatch(syncKavappPrices({ coffeeShopId })).unwrap();
            appToast.success(
                result.changedCount
                    ? `Оновлено. Змін ціни: ${result.changedCount}`
                    : "Синхронізація пройшла успішно",
            );
            await dispatch(getKavappPrices({ coffeeShopId }));
        } catch {
            appToast.error("Помилка синхронізації цін");
        }
    }, [dispatch, coffeeShopId]);

    const resourceTable = useResourceTable<KavappPriceItem>();
    const reactTable = useReactTable({
        data: filteredData,
        columns: kavappPriceColumns,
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
        meta: { exportFileName: "kavapp-price-tracking", exportSheetName: "Собівартість на торговій точці" },
    });

    if (workspace?.planKey && isFreePlan(workspace.planKey)) {
        return (
            <KavappPlanRestrictedNotice description="Відстеження цін Kavapp доступне на тарифах PRO та BUSINESS." />
        );
    }

    return (
        <div className="w-full">
            <Title textPosition={textPositions.left}>Собівартість на торговій точці</Title>
            <div className="mb-4 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    {state.latestSnapshot?.syncDate && (
                        <Text className="text-muted-foreground text-sm">
                            Остання синхронізація: {formatDateToDateTime(state.latestSnapshot.syncDate)}
                        </Text>
                    )}
                    <Button
                        text="Синхронізувати"
                        iconName={iconNames.refreshCw}
                        loading={state.syncing}
                        onClick={handleSync}
                    />
                </div>
                <KavappCategoryTabs activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
            </div>
            <TableToolbox reactTable={reactTable} />
            <Table
                config={createTableConfig({
                    reactTable,
                    isLoading: state.loading,
                    noDataMessage: "Немає даних для відображення",
                    stickyHeader: true,
                })}
            />
            <KavappPriceTablePager reactTable={reactTable} />
        </div>
    );
}

function getKavappPriceRows(prices: KavappPriceResponse | null, category: KavappCategoryKey) {
    if (!prices) return [];

    if (category === kavappCategoryKeys.all) {
        return [...prices.cup, ...prices.ingredient, ...prices.product, ...prices.kitchen];
    }

    return prices[category] ?? [];
}

function KavappPriceTablePager({ reactTable }: { reactTable: ReturnType<typeof useReactTable<KavappPriceItem>> }) {
    return (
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
    );
}
