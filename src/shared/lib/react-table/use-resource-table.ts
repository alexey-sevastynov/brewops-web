import { useCallback, useMemo, useState } from "react";
import {
    ColumnFiltersState,
    OnChangeFn,
    PaginationState,
    SortingState,
    Updater,
    VisibilityState,
} from "@tanstack/react-table";
import { defaultTablePageSize } from "@/shared/lib/react-table/constants";
import type { TableViewState } from "@/shared/lib/react-table/use-table-state-persistence";

interface UseResourceTableProps {
    initialPageSize?: number;
}

const defaultTableViewState: TableViewState = {
    sorting: [],
    columnFilters: [],
    columnVisibility: {},
};

function resolveUpdater<T>(updater: Updater<T>, previous: T) {
    return typeof updater === "function" ? (updater as (old: T) => T)(previous) : updater;
}

export function useResourceTable<T>({ initialPageSize = defaultTablePageSize }: UseResourceTableProps = {}) {
    const [tableViewState, setTableViewState] = useState<TableViewState>(defaultTableViewState);
    const [pagination, setPagination] = useState<PaginationState>({
        pageIndex: 0,
        pageSize: initialPageSize,
    });
    const [editingItem, setEditingItem] = useState<T | null>(null);
    const [deletingItemId, setDeletingItemId] = useState<string | null>(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isCreating, setIsCreating] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const setSorting: OnChangeFn<SortingState> = useCallback((updater) => {
        setTableViewState((previous) => ({ ...previous, sorting: resolveUpdater(updater, previous.sorting) }));
    }, []);

    const setColumnFilters: OnChangeFn<ColumnFiltersState> = useCallback((updater) => {
        setTableViewState((previous) => ({
            ...previous,
            columnFilters: resolveUpdater(updater, previous.columnFilters),
        }));
    }, []);

    const setColumnVisibility: OnChangeFn<VisibilityState> = useCallback((updater) => {
        setTableViewState((previous) => ({
            ...previous,
            columnVisibility: resolveUpdater(updater, previous.columnVisibility),
        }));
    }, []);

    const setTablePagination: OnChangeFn<PaginationState> = useCallback((updater) => {
        setPagination((previous) => resolveUpdater(updater, previous));
    }, []);

    const tableState = useMemo(
        () => ({ ...tableViewState, pagination }),
        [tableViewState, pagination],
    );

    const crud = useMemo(
        () => ({
            editingItem,
            setEditingItem,
            deletingItemId,
            setDeletingItemId,
            isDeleteModalOpen,
            setIsDeleteModalOpen,
            isCreating,
            setIsCreating,
            isUpdating,
            setIsUpdating,
            isDeleting,
            setIsDeleting,
        }),
        [editingItem, deletingItemId, isDeleteModalOpen, isCreating, isUpdating, isDeleting],
    );

    return {
        tableState,
        tableViewState,
        setTableViewState,
        setSorting,
        setColumnFilters,
        setColumnVisibility,
        setPagination: setTablePagination,
        crud,
    };
}
