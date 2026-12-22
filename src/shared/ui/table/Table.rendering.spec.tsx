/* eslint-disable react-hooks/incompatible-library */
import { useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import {
    getCoreRowModel,
    useReactTable,
    type CellContext,
    type ColumnDef,
    type Table as TanstackTable,
    type VisibilityState,
} from "@tanstack/react-table";
import { describe, expect, it, vi } from "vitest";
import { createTableConfig } from "@/shared/lib/react-table/table-config";
import { Table } from "@/shared/ui/table/Table";

interface SampleRow {
    name: string;
    cost: number;
}

const sampleRows: SampleRow[] = [{ name: "Чай", cost: 5.59 }];

const sampleColumns: ColumnDef<SampleRow>[] = [
    { id: "name", accessorKey: "name", header: "Назва" },
    { id: "cost", accessorKey: "cost", header: "Собівартість" },
];

const tableConfig = (reactTable: TanstackTable<SampleRow>) =>
    createTableConfig({
        reactTable,
        isLoading: false,
        stickyHeader: false,
        enableTableFooter: false,
    });

describe("Table rendering memoization", () => {
    it("does not re-render row cells when the table re-renders with the same data", () => {
        const renderName = vi.fn(({ getValue }: CellContext<SampleRow, unknown>) => (
            <span>{String(getValue())}</span>
        ));
        const spyColumns: ColumnDef<SampleRow>[] = [
            { id: "name", accessorKey: "name", header: "Назва", cell: renderName },
            { id: "cost", accessorKey: "cost", header: "Собівартість" },
        ];

        function SpyTable() {
            const reactTable = useReactTable({
                data: sampleRows,
                columns: spyColumns,
                getCoreRowModel: getCoreRowModel(),
            });

            return <Table config={tableConfig(reactTable)} />;
        }

        const { rerender } = render(<SpyTable />);
        const callsAfterInitialRender = renderName.mock.calls.length;

        rerender(<SpyTable />);

        expect(renderName).toHaveBeenCalledTimes(callsAfterInitialRender);
    });

    it("updates visible cells when column visibility changes", () => {
        function VisibilityTable() {
            const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
            const reactTable = useReactTable({
                data: sampleRows,
                columns: sampleColumns,
                state: { columnVisibility },
                onColumnVisibilityChange: setColumnVisibility,
                getCoreRowModel: getCoreRowModel(),
            });

            return (
                <>
                    <button onClick={() => reactTable.getColumn("cost")?.toggleVisibility(false)}>
                        hide-cost
                    </button>
                    <Table config={tableConfig(reactTable)} />
                </>
            );
        }

        render(<VisibilityTable />);

        expect(screen.getByText("Собівартість")).toBeInTheDocument();
        expect(screen.getByText("5.59")).toBeInTheDocument();

        fireEvent.click(screen.getByText("hide-cost"));

        expect(screen.queryByText("Собівартість")).not.toBeInTheDocument();
        expect(screen.queryByText("5.59")).not.toBeInTheDocument();
        expect(screen.getByText("Чай")).toBeInTheDocument();
    });
});
