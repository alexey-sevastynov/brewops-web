import { renderHook } from "@testing-library/react";
import {
    getCoreRowModel,
    getSortedRowModel,
    useReactTable,
    type ColumnDef,
    type TableMeta,
} from "@tanstack/react-table";
import { describe, expect, it } from "vitest";
import {
    buildAnswerPlainText,
    buildModalDescription,
    buildTableAnalysisPayload,
    getTableAnalysisCounts,
    getTableTitle,
    isAnalysisLimitReached,
    parseLightTextLines,
} from "@/modules/ai-analysis/components/ai-analysis-modal/aiAnalysisModal.funcs";
import { aiAnalysisLimits } from "@/modules/ai-analysis/constants/ai-analysis-labels";
import type { TableAnalysisResult, TableAnalysisUsage } from "@/modules/ai-analysis/types/table-analysis";
import { resourceFieldTypes } from "@/shared/enums/resource-field-type";
import { createTableColumn } from "@/shared/lib/react-table/column/create-table-column";

interface SampleRow {
    id: string;
    name: string;
    amount: number | null;
    date: Date | null;
    note?: string;
    meta: { flag: boolean };
    actions: string;
}

const columns: ColumnDef<SampleRow>[] = [
    createTableColumn<SampleRow>({
        id: "actions",
        accessorKey: "actions",
        header: "Дії",
        meta: { label: "Дії", resourceFieldType: resourceFieldTypes.text, filterable: false },
    }),
    createTableColumn<SampleRow>({
        id: "id",
        accessorKey: "id",
        header: "ID",
        meta: { label: "ID", resourceFieldType: resourceFieldTypes.text, filterable: false },
    }),
    createTableColumn<SampleRow>({
        id: "name",
        accessorKey: "name",
        header: "Назва",
        meta: { label: "Назва", resourceFieldType: resourceFieldTypes.text, filterable: true },
    }),
    createTableColumn<SampleRow>({
        id: "amount",
        accessorKey: "amount",
        header: "Сума",
        meta: { label: "Сума", resourceFieldType: resourceFieldTypes.number, filterable: true },
    }),
    createTableColumn<SampleRow>({
        id: "date",
        accessorKey: "date",
        header: "Дата",
        meta: { label: "Дата", resourceFieldType: resourceFieldTypes.date, filterable: false },
    }),
    createTableColumn<SampleRow>({
        id: "note",
        accessorKey: "note",
        header: "Нотатка",
        meta: { label: "Нотатка", resourceFieldType: resourceFieldTypes.text, filterable: false },
    }),
    createTableColumn<SampleRow>({
        id: "meta",
        accessorKey: "meta",
        header: "Мета",
        meta: { label: "Мета", resourceFieldType: resourceFieldTypes.text, filterable: false },
    }),
];

const defaultMeta = {
    exportFileName: "table",
    exportSheetName: "Аркуш",
    tableTitle: "Наявність товару",
    aiAnalysisProfile: "kavappInventory",
};

const sampleRow: SampleRow = {
    id: "row-1",
    name: "Чай",
    amount: null,
    date: new Date("2026-12-18T10:00:00.000Z"),
    note: "а".repeat(aiAnalysisLimits.maxCellChars + 5),
    meta: { flag: true },
    actions: "edit",
};

function createAnalysisTable(rows: SampleRow[], meta: TableMeta<SampleRow> | null = defaultMeta) {
    return renderHook(() =>
        useReactTable({
            data: rows,
            columns,
            getCoreRowModel: getCoreRowModel(),
            getSortedRowModel: getSortedRowModel(),
            meta: meta ?? undefined,
        }),
    ).result.current;
}

function createRows(count: number): SampleRow[] {
    return Array.from({ length: count }, (_, index) => ({
        ...sampleRow,
        id: `row-${index}`,
        name: `Позиція ${index}`,
        note: "коротка нотатка",
    }));
}

describe("buildTableAnalysisPayload", () => {
    it("builds payload without excluded columns and normalizes cell values", () => {
        const payload = buildTableAnalysisPayload(createAnalysisTable([sampleRow]));

        expect(payload.profileKey).toBe("kavappInventory");
        expect(payload.tableTitle).toBe("Наявність товару");
        expect(payload.columns).toEqual([
            { label: "Назва", type: resourceFieldTypes.text },
            { label: "Сума", type: resourceFieldTypes.number },
            { label: "Дата", type: resourceFieldTypes.date },
            { label: "Нотатка", type: resourceFieldTypes.text },
            { label: "Мета", type: resourceFieldTypes.text },
        ]);
        expect(payload.rows).toEqual([
            {
                Назва: "Чай",
                Сума: null,
                Дата: "2026-12-18T10:00:00.000Z",
                Нотатка: `${"а".repeat(aiAnalysisLimits.maxCellChars)}…`,
                Мета: '{"flag":true}',
            },
        ]);
        expect(payload.totalRows).toBe(1);
    });

    it("limits rows to max rows while keeping total count", () => {
        const totalRows = aiAnalysisLimits.maxRows + 5;
        const payload = buildTableAnalysisPayload(createAnalysisTable(createRows(totalRows)));

        expect(payload.rows).toHaveLength(aiAnalysisLimits.maxRows);
        expect(payload.totalRows).toBe(totalRows);
    });
});

describe("table analysis summary helpers", () => {
    it("counts rows and columns without excluded columns", () => {
        expect(getTableAnalysisCounts(createAnalysisTable(createRows(2)))).toEqual({
            rowsCount: 2,
            columnsCount: 5,
        });
    });

    it("returns table title from meta", () => {
        expect(getTableTitle(createAnalysisTable([sampleRow]))).toBe("Наявність товару");
        expect(getTableTitle(createAnalysisTable([sampleRow], null))).toBe("");
    });

    it("builds modal description with optional title", () => {
        expect(buildModalDescription("Наявність товару", "2 рядки • 5 кол.")).toBe(
            "Наявність товару • 2 рядки • 5 кол.",
        );
        expect(buildModalDescription("", "2 рядки • 5 кол.")).toBe("2 рядки • 5 кол.");
    });
});

describe("isAnalysisLimitReached", () => {
    it("returns false without usage or without daily limit", () => {
        expect(isAnalysisLimitReached(null)).toBe(false);
        expect(isAnalysisLimitReached({ dailyLimit: null, used: 10, remaining: null })).toBe(false);
    });

    it("returns true only when limit is exhausted", () => {
        expect(isAnalysisLimitReached({ dailyLimit: 5, used: 5, remaining: 0 })).toBe(true);
        expect(isAnalysisLimitReached({ dailyLimit: 5, used: 2, remaining: 3 })).toBe(false);
    });
});

describe("parseLightTextLines", () => {
    it("splits lines, removes bold markers and detects bullets", () => {
        const text = "**Жирний** текст\n• пункт\n- другий\n* третій\n\n  абзац  ";

        expect(parseLightTextLines(text)).toEqual([
            { type: "paragraph", text: "Жирний текст" },
            { type: "bullet", text: "пункт" },
            { type: "bullet", text: "другий" },
            { type: "bullet", text: "третій" },
            { type: "paragraph", text: "абзац" },
        ]);
    });
});

describe("buildAnswerPlainText", () => {
    const usage: TableAnalysisUsage = { dailyLimit: 10, used: 1, remaining: 9 };

    it("returns plain text answer", () => {
        const result: TableAnalysisResult = {
            kind: "text",
            text: "Простий текст",
            model: "model-1",
            usedFallback: false,
            usage,
        };

        expect(buildAnswerPlainText(result)).toBe("Простий текст");
    });

    it("formats structured answer with highlights and recommendations", () => {
        const result: TableAnalysisResult = {
            kind: "structured",
            structured: {
                summary: "Підсумок",
                highlights: ["Перше", "Друге"],
                recommendations: ["Порада"],
            },
            model: "model-1",
            usedFallback: false,
            usage,
        };

        expect(buildAnswerPlainText(result)).toBe(
            "Підсумок\n\n• Перше\n• Друге\n\nРекомендації:\n1. Порада",
        );
    });

    it("formats structured answer without optional sections", () => {
        const result: TableAnalysisResult = {
            kind: "structured",
            structured: { summary: "Підсумок", highlights: [], recommendations: [] },
            model: "model-1",
            usedFallback: false,
            usage,
        };

        expect(buildAnswerPlainText(result)).toBe("Підсумок");
    });
});
