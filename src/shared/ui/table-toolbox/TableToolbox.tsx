import { Table } from "@tanstack/react-table";
import { TableColumnVisibilityDropdown } from "@/shared/ui/table-toolbox/table-column-visibility-dropdown/TableColumnVisibilityDropdown";
import { TableExportDropdown } from "@/shared/ui/table-toolbox/table-export-dropdown/TableExportDropdown";
import { TableFilterDropdown } from "@/shared/ui/table-toolbox/table-filter-dropdown/TableFilterDropdown";
import {
    defaultTableExportFormats,
    TableExportFormat,
} from "@/shared/lib/react-table/export/table-export-format";
import { isNonEmptyArray } from "@/shared/utils/array";
import { resourceNames } from "@/shared/constants/resource-names";
import { TableAiAnalysisButton } from "@/modules/ai-analysis/components/table-ai-analysis-button/TableAiAnalysisButton";
import { useCoffeeShopResourcePermissions } from "@/modules/coffee-shop/hooks/use-coffee-shop-resource-permissions";

interface TableToolboxProps<TData> {
    reactTable: Table<TData>;
    children?: React.ReactNode;
    showExport?: boolean;
    exportFormats?: TableExportFormat[];
    showFilters?: boolean;
    showColumnVisibility?: boolean;
    showAiAnalysis?: boolean;
}

interface TableToolboxActionsProps<TData> {
    reactTable: Table<TData>;
    hasData: boolean;
    showExport: boolean;
    exportFormats: TableExportFormat[];
    showAiAnalysis: boolean;
    children?: React.ReactNode;
}

export function TableToolbox<TData>({
    reactTable,
    children,
    showExport = true,
    exportFormats = defaultTableExportFormats,
    showFilters = true,
    showColumnVisibility = true,
    showAiAnalysis = true,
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
            <TableToolboxActions
                reactTable={reactTable}
                hasData={hasData}
                showExport={showExport}
                exportFormats={exportFormats}
                showAiAnalysis={showAiAnalysis}
            >
                {children}
            </TableToolboxActions>
        </div>
    );
}

function TableToolboxActions<TData>({
    reactTable,
    hasData,
    showExport,
    exportFormats,
    showAiAnalysis,
    children,
}: TableToolboxActionsProps<TData>) {
    const { coffeeShopId } = reactTable.options.meta ?? {};
    const aiAnalysisPermissions = useCoffeeShopResourcePermissions(
        coffeeShopId ?? "",
        resourceNames.aiAnalysis,
    );
    const canShowAiAnalysis = showAiAnalysis && aiAnalysisPermissions.canRead;

    return (
        <div className="flex flex-wrap items-center gap-3">
            {hasData && (
                <>
                    {canShowAiAnalysis && <TableAiAnalysisButton reactTable={reactTable} />}
                    {showExport && <TableExportDropdown reactTable={reactTable} exportFormats={exportFormats} />}
                </>
            )}
            {children}
        </div>
    );
}
