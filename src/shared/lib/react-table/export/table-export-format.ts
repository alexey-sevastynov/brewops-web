export const tableExportFormats = {
    excel: "excel",
    json: "json",
} as const;

export type TableExportFormat = (typeof tableExportFormats)[keyof typeof tableExportFormats];

export const defaultTableExportFormats: TableExportFormat[] = [
    tableExportFormats.excel,
    tableExportFormats.json,
];
