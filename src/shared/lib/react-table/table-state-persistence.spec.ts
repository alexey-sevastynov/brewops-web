import type { ColumnDef } from "@tanstack/react-table";
import { describe, expect, it } from "vitest";
import { localStorageKeys } from "@/shared/enums/local-storage-key";
import {
    getTableStateColumnDescriptors,
    getTableStateStorageKey,
    readTableState,
    tableStateStorageVersion,
    writeTableState,
} from "@/shared/lib/react-table/table-state-persistence";

interface SampleRow {
    name: string;
    price: { value: number };
}

const sampleColumns = [
    { id: "name", accessorKey: "name" },
    { accessorKey: "price.value" },
    { header: "Опис" } as ColumnDef<SampleRow>,
    { id: "actions", header: "Дії", enableHiding: false },
] as ColumnDef<SampleRow>[];

const sampleColumnDescriptors = [
    { id: "name", canHide: true },
    { id: "price_value", canHide: true },
    { id: "Опис", canHide: true },
    { id: "actions", canHide: false },
];

const storageKey = "table-state-test";

describe("getTableStateStorageKey", () => {
    it("builds key for coffee shop and table", () => {
        expect(getTableStateStorageKey("coffee-shop-1", "prime-cost")).toBe(
            `${localStorageKeys.tableState}:coffee-shop-1:prime-cost`,
        );
    });

    it("uses global scope when coffee shop is missing", () => {
        expect(getTableStateStorageKey(undefined, "prime-cost")).toBe(
            `${localStorageKeys.tableState}:global:prime-cost`,
        );
    });
});

describe("getTableStateColumnDescriptors", () => {
    it("resolves column ids and hiding flags", () => {
        expect(getTableStateColumnDescriptors(sampleColumns)).toEqual(sampleColumnDescriptors);
    });
});

describe("readTableState", () => {
    it("returns null when storage is empty", () => {
        expect(readTableState(storageKey, sampleColumnDescriptors)).toBeNull();
    });

    it("removes invalid json and returns null", () => {
        localStorage.setItem(storageKey, "{invalid");

        expect(readTableState(storageKey, sampleColumnDescriptors)).toBeNull();
        expect(localStorage.getItem(storageKey)).toBeNull();
    });

    it("removes snapshot with another version and returns null", () => {
        localStorage.setItem(
            storageKey,
            JSON.stringify({
                version: tableStateStorageVersion + 1,
                sorting: [{ id: "name", desc: true }],
                columnFilters: [],
                columnVisibility: {},
            }),
        );

        expect(readTableState(storageKey, sampleColumnDescriptors)).toBeNull();
        expect(localStorage.getItem(storageKey)).toBeNull();
    });

    it("keeps only known columns and valid values", () => {
        const from = "2026-12-01T00:00:00.000Z";

        localStorage.setItem(
            storageKey,
            JSON.stringify({
                version: tableStateStorageVersion,
                sorting: [
                    { id: "name", desc: true },
                    { id: "removed", desc: false },
                    { id: "name", desc: "yes" },
                ],
                columnFilters: [
                    { id: "name", value: "Чай" },
                    { id: "name", value: "" },
                    { id: "removed", value: "Печиво" },
                    { id: "price_value", value: { from, to: "" } },
                ],
                columnVisibility: {
                    name: false,
                    actions: true,
                    removed: true,
                    price_value: "hidden",
                },
            }),
        );

        expect(readTableState(storageKey, sampleColumnDescriptors)).toEqual({
            sorting: [{ id: "name", desc: true }],
            columnFilters: [
                { id: "name", value: "Чай" },
                { id: "price_value", value: { from: new Date(from), to: undefined } },
            ],
            columnVisibility: { name: false, actions: true },
        });
    });
});

describe("writeTableState", () => {
    it("writes versioned snapshot and reads it back", () => {
        const tableState = {
            sorting: [{ id: "name", desc: true }],
            columnFilters: [{ id: "name", value: "Чай" }],
            columnVisibility: { actions: false },
        };

        writeTableState(storageKey, tableState);

        expect(JSON.parse(localStorage.getItem(storageKey) ?? "")).toEqual({
            version: tableStateStorageVersion,
            ...tableState,
        });
        expect(readTableState(storageKey, sampleColumnDescriptors)).toEqual(tableState);
    });
});
