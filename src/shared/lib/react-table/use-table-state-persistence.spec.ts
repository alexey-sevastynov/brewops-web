import { createElement, StrictMode, type ReactNode } from "react";
import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { readTableState, writeTableState } from "@/shared/lib/react-table/table-state-persistence";
import {
    useTableStatePersistence,
    type TableViewState,
} from "@/shared/lib/react-table/use-table-state-persistence";

const firstStorageKey = "table-state:coffee-shop-1:prime-cost";
const secondStorageKey = "table-state:coffee-shop-2:prime-cost";

const columns = [
    { id: "name", canHide: true },
    { id: "cost", canHide: true },
];

const emptyState: TableViewState = {
    sorting: [],
    columnFilters: [],
    columnVisibility: {},
};

const storedState: TableViewState = {
    sorting: [{ id: "name", desc: true }],
    columnFilters: [{ id: "name", value: "Чай" }],
    columnVisibility: { cost: false },
};

const updatedState: TableViewState = {
    sorting: [],
    columnFilters: [{ id: "cost", value: "5" }],
    columnVisibility: {},
};

const strictModeWrapper = ({ children }: { children: ReactNode }) =>
    createElement(StrictMode, null, children);

describe("useTableStatePersistence", () => {
    it("hydrates stored state and keeps it on mount", () => {
        writeTableState(firstStorageKey, storedState);
        const onHydrate = vi.fn();

        renderHook(
            () =>
                useTableStatePersistence({
                    storageKey: firstStorageKey,
                    columns,
                    tableState: emptyState,
                    onHydrate,
                }),
            { wrapper: strictModeWrapper },
        );

        expect(onHydrate).toHaveBeenCalledWith(storedState);
        expect(readTableState(firstStorageKey, columns)).toEqual(storedState);
    });

    it("writes table state changes after hydration", () => {
        writeTableState(firstStorageKey, storedState);
        const onHydrate = vi.fn();

        const { rerender } = renderHook(
            ({ tableState }) =>
                useTableStatePersistence({
                    storageKey: firstStorageKey,
                    columns,
                    tableState,
                    onHydrate,
                }),
            { initialProps: { tableState: emptyState }, wrapper: strictModeWrapper },
        );

        rerender({ tableState: updatedState });

        expect(readTableState(firstStorageKey, columns)).toEqual(updatedState);
    });

    it("does not read or write when persistence is disabled", () => {
        writeTableState(firstStorageKey, storedState);
        const onHydrate = vi.fn();

        const { rerender } = renderHook(
            ({ tableState }) =>
                useTableStatePersistence({
                    storageKey: firstStorageKey,
                    columns,
                    tableState,
                    onHydrate,
                    enabled: false,
                }),
            { initialProps: { tableState: emptyState } },
        );

        rerender({ tableState: updatedState });

        expect(onHydrate).not.toHaveBeenCalled();
        expect(readTableState(firstStorageKey, columns)).toEqual(storedState);
    });

    it("hydrates stored state of another coffee shop when storage key changes", () => {
        const secondStoredState: TableViewState = {
            sorting: [{ id: "cost", desc: false }],
            columnFilters: [],
            columnVisibility: {},
        };

        writeTableState(secondStorageKey, secondStoredState);
        const onHydrate = vi.fn();

        const { rerender } = renderHook(
            ({ storageKey }) =>
                useTableStatePersistence({
                    storageKey,
                    columns,
                    tableState: emptyState,
                    onHydrate,
                }),
            { initialProps: { storageKey: firstStorageKey } },
        );

        rerender({ storageKey: secondStorageKey });

        expect(onHydrate).toHaveBeenLastCalledWith(secondStoredState);
        expect(readTableState(secondStorageKey, columns)).toEqual(secondStoredState);
    });
});
