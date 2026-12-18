import { useEffect, useMemo, useRef } from "react";
import { ColumnFiltersState, SortingState, VisibilityState } from "@tanstack/react-table";
import {
    getTableStateStorageKey,
    readTableState,
    TableStateColumnDescriptor,
    writeTableState,
} from "@/shared/lib/react-table/table-state-persistence";

export interface TableViewState {
    sorting: SortingState;
    columnFilters: ColumnFiltersState;
    columnVisibility: VisibilityState;
}

interface UseTableStatePersistenceProps {
    storageKey: string | null;
    columns: TableStateColumnDescriptor[];
    tableState: TableViewState;
    onHydrate: (storedTableState: TableViewState) => void;
    enabled?: boolean;
}

const emptyTableViewState: TableViewState = {
    sorting: [],
    columnFilters: [],
    columnVisibility: {},
};

function getColumnsSignature(columns: TableStateColumnDescriptor[]) {
    return columns.map((column) => `${column.id}:${column.canHide ? 1 : 0}`).join("|");
}

export function useTableStatePersistence({
    storageKey,
    columns,
    tableState,
    onHydrate,
    enabled = true,
}: UseTableStatePersistenceProps) {
    const hydratedStorageKeyRef = useRef<string | null>(null);
    const preHydrationStateRef = useRef<TableViewState | null>(null);
    const tableStateRef = useRef(tableState);
    const columnsRef = useRef(columns);
    const onHydrateRef = useRef(onHydrate);

    useEffect(() => {
        tableStateRef.current = tableState;
        columnsRef.current = columns;
        onHydrateRef.current = onHydrate;
    });

    const columnsSignature = useMemo(() => getColumnsSignature(columns), [columns]);

    useEffect(() => {
        if (!enabled) return;

        const storedTableState = storageKey ? readTableState(storageKey, columnsRef.current) : null;

        preHydrationStateRef.current = tableStateRef.current;
        hydratedStorageKeyRef.current = storageKey;
        onHydrateRef.current({ ...emptyTableViewState, ...storedTableState });
    }, [enabled, storageKey, columnsSignature]);

    useEffect(() => {
        if (!enabled || !storageKey || hydratedStorageKeyRef.current !== storageKey) return;

        if (tableState === preHydrationStateRef.current) return;

        writeTableState(storageKey, tableState);
    }, [enabled, storageKey, tableState]);
}

export function useTableStateStorageKey(coffeeShopId: string | undefined, tableKey: string | undefined) {
    return useMemo(
        () => (tableKey ? getTableStateStorageKey(coffeeShopId, tableKey) : null),
        [coffeeShopId, tableKey],
    );
}
