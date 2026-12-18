import { useMemo } from "react";
import {
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table";
import { useResourceTable } from "@/shared/lib/react-table/use-resource-table";
import { getTableStateColumnDescriptors } from "@/shared/lib/react-table/table-state-persistence";
import {
    useTableStatePersistence,
    useTableStateStorageKey,
} from "@/shared/lib/react-table/use-table-state-persistence";
import { routeLabels } from "@/shared/constants/route-labels";
import { KavappPrimeCostItem } from "@/modules/kavapp-prime-cost/types/kavapp-prime-cost-item";
import { kavappPrimeCostColumns } from "@/modules/kavapp-prime-cost/configs/kavapp-prime-cost-columns";
import { kavappPrimeCostTableKey } from "@/modules/kavapp-prime-cost/constants/kavapp-prime-cost-props";

interface UseKavappPrimeCostReactTableProps {
    data: KavappPrimeCostItem[];
    coffeeShopId: string;
}

export function useKavappPrimeCostReactTable({ data, coffeeShopId }: UseKavappPrimeCostReactTableProps) {
    const resourceTable = useResourceTable<KavappPrimeCostItem>();
    const persistableColumns = useMemo(() => getTableStateColumnDescriptors(kavappPrimeCostColumns), []);
    const storageKey = useTableStateStorageKey(coffeeShopId, kavappPrimeCostTableKey);

    useTableStatePersistence({
        storageKey,
        columns: persistableColumns,
        tableState: resourceTable.tableViewState,
        onHydrate: resourceTable.setTableViewState,
    });

    return useReactTable({
        data,
        columns: kavappPrimeCostColumns,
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
            exportFileName: kavappPrimeCostTableKey,
            exportSheetName: routeLabels.kavappPrimeCost,
            tableTitle: routeLabels.kavappPrimeCost,
            coffeeShopId,
        },
    });
}
