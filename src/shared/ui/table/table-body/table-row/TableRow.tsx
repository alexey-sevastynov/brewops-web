import { memo } from "react";
import { cn } from "@/shared/lib/cn";
import { VoidFunc } from "@/shared/types/getter-setter-functions";
import { Cell, ColumnSizingState, flexRender, Row } from "@tanstack/react-table";

interface TableRowProps<T> {
    tableRow: Row<T>;
    cells: Cell<T, unknown>[];
    columnSizing: ColumnSizingState;
    onRowClick?: VoidFunc<T>;
    className?: string;
}

function TableRowComponent<T>({ tableRow, cells, onRowClick, className }: TableRowProps<T>) {
    return (
        <tr
            onClick={() => onRowClick?.(tableRow.original)}
            className={cn("hover:bg-muted/10 transition-colors", onRowClick && "cursor-pointer", className)}
        >
            {cells.map((tableCell) => (
                <td
                    key={tableCell.id}
                    className="text-foreground px-3 py-2 text-sm whitespace-nowrap last:w-full"
                    style={{ minWidth: tableCell.column.getSize() }}
                >
                    {flexRender(tableCell.column.columnDef.cell, tableCell.getContext())}
                </td>
            ))}
        </tr>
    );
}

export const TableRow = memo(TableRowComponent) as typeof TableRowComponent;
