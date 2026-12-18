"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useAppDispatch } from "@/shared/lib/redux/hooks/use-app-dispatch";
import { useAppSelector } from "@/shared/lib/redux/hooks/use-app-selector";
import { WithCoffeeShopId } from "@/shared/types/with-coffee-shop-id";
import { Title } from "@/shared/ui/typography/title/Title";
import { textPositions } from "@/shared/ui/typography/text-position";
import { Table } from "@/shared/ui/table/Table";
import { TablePager } from "@/shared/ui/table-pager/TablePager";
import { TableToolbox } from "@/shared/ui/table-toolbox/TableToolbox";
import { createTableConfig } from "@/shared/lib/react-table/table-config";
import { defaultTablePageSize } from "@/shared/lib/react-table/constants";
import { routeLabels } from "@/shared/constants/route-labels";
import { appToast } from "@/shared/lib/toast";
import {
    KavappPrimeCostCategoryKey,
    kavappPrimeCostCategoryKeys,
} from "@/modules/kavapp-prime-cost/enums/kavapp-prime-cost-category-key";
import { KavappPrimeCostHeader } from "@/modules/kavapp-prime-cost/components/kavapp-prime-cost-header/KavappPrimeCostHeader";
import { KavappPrimeCostCategoryTabs } from "@/modules/kavapp-prime-cost/components/kavapp-prime-cost-category-tabs/KavappPrimeCostCategoryTabs";
import { useKavappPrimeCostReactTable } from "@/modules/kavapp-prime-cost/hooks/use-kavapp-prime-cost-react-table";
import { getKavappPrimeCostRows } from "@/modules/kavapp-prime-cost/utils/kavapp-prime-cost-rows";
import { kavappPrimeCostMessages } from "@/modules/kavapp-prime-cost/constants/kavapp-prime-cost-labels";
import {
    getKavappPrimeCost,
    syncKavappPrimeCost,
} from "@/modules/kavapp-prime-cost/model/kavapp-prime-cost-thunks";

export function KavappPrimeCostTable({ coffeeShopId }: WithCoffeeShopId) {
    const dispatch = useAppDispatch();
    const kavappPrimeCost = useAppSelector((state) => state.kavappPrimeCost);
    const [activeCategory, setActiveCategory] = useState<KavappPrimeCostCategoryKey>(
        kavappPrimeCostCategoryKeys.drinks,
    );

    useEffect(() => {
        dispatch(getKavappPrimeCost({ coffeeShopId }));
    }, [dispatch, coffeeShopId]);

    const handleSyncPrimeCost = useCallback(async () => {
        try {
            await dispatch(syncKavappPrimeCost({ coffeeShopId })).unwrap();
            appToast.success(kavappPrimeCostMessages.syncSuccess);
        } catch {
            appToast.error(kavappPrimeCostMessages.syncFailed);
        }
    }, [dispatch, coffeeShopId]);

    const tableData = useMemo(
        () => getKavappPrimeCostRows(kavappPrimeCost.primeCost, activeCategory),
        [kavappPrimeCost.primeCost, activeCategory],
    );

    const reactTable = useKavappPrimeCostReactTable({ data: tableData, coffeeShopId });

    return (
        <div className="w-full">
            <Title textPosition={textPositions.left}>{routeLabels.kavappPrimeCost}</Title>
            <div className="mb-4 flex flex-col gap-4">
                <KavappPrimeCostHeader
                    lastSyncDate={kavappPrimeCost.primeCost?.syncedAt ?? null}
                    previousSyncDate={kavappPrimeCost.primeCost?.previousSyncedAt ?? null}
                    isSyncing={kavappPrimeCost.syncing}
                    onSyncPrimeCost={handleSyncPrimeCost}
                />
                <KavappPrimeCostCategoryTabs
                    activeCategory={activeCategory}
                    onCategoryChange={setActiveCategory}
                />
            </div>
            <TableToolbox reactTable={reactTable} />
            <Table
                config={createTableConfig({
                    reactTable,
                    isLoading: kavappPrimeCost.loading,
                    noDataMessage: kavappPrimeCostMessages.noData,
                    stickyHeader: true,
                    enableTableFooter: false,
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
        </div>
    );
}
