import { Column, Row, Table } from "@tanstack/react-table";
import {
    defaultExcludedExportColumns,
    getExportColumns,
    getExportRows,
} from "@/shared/lib/react-table/export/table-export-data";
import { isDate, isNullish, isNumber, isObject, isString } from "@/shared/utils/guards";
import { aiAnalysisLimits } from "@/modules/ai-analysis/constants/ai-analysis-labels";
import type {
    TableAnalysisPayload,
    TableAnalysisResult,
    TableAnalysisStructuredAnswer,
    TableAnalysisUsage,
} from "@/modules/ai-analysis/types/table-analysis";

interface BuildPayloadOptions {
    prompt?: string;
    presetId?: string;
}

interface LightTextLine {
    type: "bullet" | "paragraph";
    text: string;
}

export function buildTableAnalysisPayload<TData>(
    reactTable: Table<TData>,
    options: BuildPayloadOptions = {},
): TableAnalysisPayload {
    const tableMeta = reactTable.options.meta;
    const columns = getExportColumns(reactTable, defaultExcludedExportColumns);
    const allRows = getExportRows(reactTable);
    const includedRows = allRows.slice(0, aiAnalysisLimits.maxRows);
    const payloadColumns = columns.map((column) => ({
        label: getColumnLabel(column),
        type: column.columnDef.meta?.resourceFieldType,
    }));

    return {
        profileKey: tableMeta?.aiAnalysisProfile,
        tableTitle: tableMeta?.tableTitle ?? tableMeta?.exportSheetName,
        prompt: options.prompt,
        presetId: options.presetId,
        columns: payloadColumns,
        rows: includedRows.map((row) => buildRowObject(row, columns)),
        totalRows: allRows.length,
    };
}

export function getTableAnalysisCounts<TData>(reactTable: Table<TData>) {
    const columns = getExportColumns(reactTable, defaultExcludedExportColumns);
    const rows = getExportRows(reactTable);

    return { rowsCount: rows.length, columnsCount: columns.length };
}

export function getTableTitle<TData>(reactTable: Table<TData>) {
    const tableMeta = reactTable.options.meta;

    if (!tableMeta) return "";

    return tableMeta.tableTitle || tableMeta.exportSheetName || "";
}

export function buildModalDescription(tableTitle: string, countsText: string) {
    return tableTitle ? `${tableTitle} • ${countsText}` : countsText;
}

export function isAnalysisLimitReached(usage: TableAnalysisUsage | null) {
    if (!usage) return false;

    return usage.dailyLimit !== null && usage.remaining === 0;
}

export function buildAnswerPlainText(result: TableAnalysisResult): string {
    if (result.kind === "structured" && result.structured) {
        return buildStructuredPlainText(result.structured);
    }

    return result.text ?? "";
}

export function parseLightTextLines(text: string): LightTextLine[] {
    return text
        .replace(/\*\*(.+?)\*\*/g, "$1")
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line.length > 0)
        .map((line) => {
            if (line.startsWith("• ") || line.startsWith("- ") || line.startsWith("* ")) {
                return { type: "bullet", text: line.slice(2).trim() };
            }

            return { type: "paragraph", text: line };
        });
}

function buildStructuredPlainText(structured: TableAnalysisStructuredAnswer): string {
    const lines: string[] = [structured.summary];

    if (structured.highlights.length > 0) {
        lines.push("", ...structured.highlights.map((item) => `• ${item}`));
    }

    if (structured.recommendations.length > 0) {
        lines.push(
            "",
            "Рекомендації:",
            ...structured.recommendations.map((item, index) => `${index + 1}. ${item}`),
        );
    }

    return lines.join("\n");
}

function getColumnLabel<TData>(column: Column<TData>) {
    return column.columnDef.meta?.label ?? column.id;
}

function buildRowObject<TData>(row: Row<TData>, columns: Column<TData>[]) {
    return columns.reduce<Record<string, unknown>>((rowObject, column) => {
        rowObject[getColumnLabel(column)] = normalizeCellValue(row.getValue(column.id));

        return rowObject;
    }, {});
}

function normalizeCellValue(value: unknown) {
    if (isNullish(value)) return null;

    if (isDate(value)) return Number.isNaN(value.getTime()) ? null : value.toISOString();

    if (isNumber(value) && Number.isNaN(value)) return null;

    if (isObject(value)) return stringifyCellObject(value);

    if (isString(value) && value.length > aiAnalysisLimits.maxCellChars) {
        return `${value.slice(0, aiAnalysisLimits.maxCellChars)}…`;
    }

    return value;
}

function stringifyCellObject(value: object) {
    try {
        return JSON.stringify(value);
    } catch {
        return String(value);
    }
}
