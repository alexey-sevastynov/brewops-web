import { render, screen } from "@testing-library/react";
import { getCoreRowModel, useReactTable, type ColumnDef } from "@tanstack/react-table";
import { describe, expect, it } from "vitest";
import { createTableConfig } from "@/shared/lib/react-table/table-config";
import { Table } from "@/shared/ui/table/Table";

interface SampleRow {
    name: string;
    cost: number;
}

interface SampleTableProps {
    rows: SampleRow[];
    isLoading?: boolean;
}

const sampleColumns: ColumnDef<SampleRow>[] = [
    { id: "name", accessorKey: "name", header: "Назва" },
    { id: "cost", accessorKey: "cost", header: "Собівартість" },
];

function SampleTable({ rows, isLoading = false }: SampleTableProps) {
    const reactTable = useReactTable({
        data: rows,
        columns: sampleColumns,
        getCoreRowModel: getCoreRowModel(),
    });

    const config = createTableConfig({
        reactTable,
        isLoading,
        stickyHeader: false,
        enableTableFooter: false,
        noDataMessage: "Немає даних",
    });

    return <Table config={config} />;
}

describe("Table", () => {
    it("renders headers and rows", () => {
        render(<SampleTable rows={[{ name: "Чай", cost: 5.59 }]} />);

        expect(screen.getByText("Назва")).toBeInTheDocument();
        expect(screen.getByText("Собівартість")).toBeInTheDocument();
        expect(screen.getByText("Чай")).toBeInTheDocument();
        expect(screen.getByText("5.59")).toBeInTheDocument();
    });

    it("renders no data message when rows are empty", () => {
        render(<SampleTable rows={[]} />);

        expect(screen.getByText("Немає даних")).toBeInTheDocument();
    });

    it("renders loading state instead of empty message", () => {
        render(<SampleTable rows={[]} isLoading />);

        expect(screen.getByText("Назва")).toBeInTheDocument();
        expect(screen.queryByText("Немає даних")).not.toBeInTheDocument();
    });
});
