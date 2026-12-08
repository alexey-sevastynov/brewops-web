import { Table } from "@tanstack/react-table";
import { TableColumnVisibilityDropdown } from "@/shared/ui/table-toolbox/table-column-visibility-dropdown/TableColumnVisibilityDropdown";
import { TableExportDropdown } from "@/shared/ui/table-toolbox/table-export-dropdown/TableExportDropdown";
import { TableFilterDropdown } from "@/shared/ui/table-toolbox/table-filter-dropdown/TableFilterDropdown";
import {
    defaultTableExportFormats,
    TableExportFormat,
} from "@/shared/lib/react-table/export/table-export-format";
import { isNonEmptyArray } from "@/shared/utils/array";

interface TableToolboxProps<TData> {
    reactTable: Table<TData>;
    children?: React.ReactNode;
    showExport?: boolean;
    exportFormats?: TableExportFormat[];
    showFilters?: boolean;
    showColumnVisibility?: boolean;
}

export function TableToolbox<TData>({
    reactTable,
    children,
    showExport = true,
    exportFormats = defaultTableExportFormats,
    showFilters = true,
    showColumnVisibility = true,
}: TableToolboxProps<TData>) {
    const columns = reactTable.getAllColumns();
    const hasData = isNonEmptyArray(reactTable.getCoreRowModel().rows);

    return (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            {hasData && (
                <div className="flex flex-wrap items-center gap-3">
                    {showFilters && <TableFilterDropdown columns={columns} />}
                    {showColumnVisibility && <TableColumnVisibilityDropdown columns={columns} />}
                </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
                {hasData && showExport && (
                    <TableExportDropdown reactTable={reactTable} exportFormats={exportFormats} />
                )}
                {children}
            </div>
        </div>
    );
}
