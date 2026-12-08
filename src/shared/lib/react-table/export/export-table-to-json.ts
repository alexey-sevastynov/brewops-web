import { saveAs } from "file-saver";
import { Column, Table } from "@tanstack/react-table";
import { isDate } from "@/shared/utils/guards";
import { stringifyJSON } from "@/shared/utils/json";
import {
    defaultExcludedExportColumns,
    getExportColumns,
    getExportRows,
} from "@/shared/lib/react-table/export/table-export-data";

interface ExportTableToJsonOptions<TData> {
    table: Table<TData>;
    fileName: string;
    excludedColumns?: string[];
}

export function exportTableToJson<TData>({
    table,
    fileName,
    excludedColumns = defaultExcludedExportColumns,
}: ExportTableToJsonOptions<TData>) {
    const columns = getExportColumns(table, excludedColumns);
    const rows = buildJsonRows(table, columns);

    downloadJson(rows, fileName);
}

function buildJsonRows<TData>(table: Table<TData>, columns: Column<TData>[]) {
    return getExportRows(table).map((row) => {
        const rowData: Record<string, unknown> = {};

        columns.forEach((column) => {
            const rawValue = row.getValue(column.id);
            rowData[column.id] = normalizeJsonValue(rawValue);
        });

        return rowData;
    });
}

function normalizeJsonValue(value: unknown) {
    if (value === undefined || value === null) {
        return null;
    }

    if (isDate(value)) {
        return Number.isNaN(value.getTime()) ? null : value.toISOString();
    }

    return value;
}

function downloadJson(data: Record<string, unknown>[], fileName: string) {
    const jsonContent = stringifyJSON(data, 2);

    saveAs(
        new Blob([jsonContent], {
            type: "application/json;charset=utf-8",
        }),
        `${fileName}.json`,
    );
}
