import { Row, Table } from "@tanstack/react-table";

export const defaultExcludedExportColumns = ["actions", "id", "createdAt", "updatedAt"];

export function getExportColumns<TData>(table: Table<TData>, excludedColumns: string[]) {
    return table
        .getVisibleLeafColumns()
        .filter((column) => column.getIsVisible() && !excludedColumns.includes(column.id));
}

export function getExportRows<TData>(table: Table<TData>): Row<TData>[] {
    return table.getSortedRowModel().rows;
}
