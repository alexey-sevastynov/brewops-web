import { Table } from "@tanstack/react-table";
import { Dropdown, DropdownContent, DropdownItem, DropdownTrigger } from "@/shared/ui/dropdown/Dropdown";
import { Button } from "@/shared/ui/button/Button";
import { iconNames } from "@/shared/ui/icon/icon-name";
import { iconColors } from "@/shared/ui/icon/icon-color";
import { buttonVariantKeys } from "@/shared/ui/button/button-variant-keys";
import { exportTableToExcel } from "@/shared/lib/react-table/export/export-table-to-excel";
import { exportTableToJson } from "@/shared/lib/react-table/export/export-table-to-json";
import { defaultExcludedExportColumns } from "@/shared/lib/react-table/export/table-export-data";
import {
    defaultTableExportFormats,
    TableExportFormat,
    tableExportFormats,
} from "@/shared/lib/react-table/export/table-export-format";
import { isNonEmptyArray } from "@/shared/utils/array";

interface TableExportDropdownProps<TData> {
    reactTable: Table<TData>;
    exportFormats?: TableExportFormat[];
}

export function TableExportDropdown<TData>({
    reactTable,
    exportFormats = defaultTableExportFormats,
}: TableExportDropdownProps<TData>) {
    if (!isNonEmptyArray(exportFormats)) {
        return null;
    }

    const fileName = getExportFileName(reactTable);
    const sheetName = getExportSheetName(reactTable);

    return (
        <Dropdown>
            <DropdownTrigger>
                <Button
                    text="Экспорт"
                    iconName={iconNames.download}
                    iconColor={iconColors.primary}
                    variant={buttonVariantKeys.secondary}
                />
            </DropdownTrigger>
            <DropdownContent>
                {exportFormats.includes(tableExportFormats.excel) && (
                    <DropdownItem
                        onSelect={() => {
                            exportTableToExcel({
                                table: reactTable,
                                fileName,
                                sheetName,
                                excludedColumns: defaultExcludedExportColumns,
                            });
                        }}
                    >
                        Експорт в Excel
                    </DropdownItem>
                )}
                {exportFormats.includes(tableExportFormats.json) && (
                    <DropdownItem
                        onSelect={() => {
                            exportTableToJson({
                                table: reactTable,
                                fileName,
                                excludedColumns: defaultExcludedExportColumns,
                            });
                        }}
                    >
                        Експорт в JSON
                    </DropdownItem>
                )}
            </DropdownContent>
        </Dropdown>
    );
}

function getExportFileName<TData>(reactTable: Table<TData>) {
    return reactTable.options.meta?.exportFileName ?? "table-export";
}

function getExportSheetName<TData>(reactTable: Table<TData>) {
    return reactTable.options.meta?.exportSheetName ?? "Sheet1";
}
