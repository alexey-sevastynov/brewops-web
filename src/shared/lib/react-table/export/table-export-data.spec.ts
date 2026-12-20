import { renderHook } from "@testing-library/react";
import {
    getCoreRowModel,
    getSortedRowModel,
    useReactTable,
    type ColumnDef,
    type InitialTableState,
} from "@tanstack/react-table";
import { describe, expect, it } from "vitest";
import {
    defaultExcludedExportColumns,
    getExportColumns,
    getExportRows,
} from "@/shared/lib/react-table/export/table-export-data";

interface SampleRow {
    name: string;
    amount: number;
}

const columns: ColumnDef<SampleRow>[] = [
    { id: "actions", accessorKey: "name" },
    { id: "name", accessorKey: "name" },
    { id: "amount", accessorKey: "amount" },
    { id: "id", accessorKey: "name" },
    { id: "createdAt", accessorKey: "name" },
    { id: "updatedAt", accessorKey: "name" },
];

const rows: SampleRow[] = [
    { name: "Чай", amount: 10 },
    { name: "Лате", amount: 30 },
];

function createTable(initialState: InitialTableState = {}) {
    return renderHook(() =>
        useReactTable({
            data: rows,
            columns,
            getCoreRowModel: getCoreRowModel(),
            getSortedRowModel: getSortedRowModel(),
            initialState,
        }),
    ).result.current;
}

describe("getExportColumns", () => {
    it("returns visible columns without default excluded ones", () => {
        const table = createTable({ columnVisibility: { amount: false } });

        expect(getExportColumns(table, defaultExcludedExportColumns).map((column) => column.id)).toEqual(["name"]);
    });

    it("uses custom excluded columns", () => {
        const table = createTable();

        expect(getExportColumns(table, ["actions"]).map((column) => column.id)).toEqual([
            "name",
            "amount",
            "id",
            "createdAt",
            "updatedAt",
        ]);
    });
});

describe("getExportRows", () => {
    it("returns sorted rows", () => {
        const table = createTable({ sorting: [{ id: "amount", desc: true }] });

        expect(getExportRows(table).map((row) => row.original.name)).toEqual(["Лате", "Чай"]);
    });
});
