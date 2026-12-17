export interface TableAnalysisColumn {
    label: string;
    type?: string;
}

export interface TableAnalysisPayload {
    profileKey?: string;
    tableTitle?: string;
    prompt?: string;
    presetId?: string;
    columns: TableAnalysisColumn[];
    rows: Record<string, unknown>[];
    totalRows: number;
}

export interface TableAnalysisUsage {
    dailyLimit: number | null;
    used: number;
    remaining: number | null;
}

export interface TableAnalysisStructuredAnswer {
    summary: string;
    highlights: string[];
    recommendations: string[];
}

export interface TableAnalysisResult {
    kind: "structured" | "text";
    presetId?: string;
    structured?: TableAnalysisStructuredAnswer;
    text?: string;
    model: string;
    usedFallback: boolean;
    rowsIncluded?: number;
    rowsTotal?: number;
    usage: TableAnalysisUsage;
}

export interface TableAnalysisPreset {
    id: string;
    label: string;
}

export interface TableAnalysisModels {
    primary: string;
    fallback: string;
}

export interface TableAnalysisStatus {
    profileKey: string;
    presets: TableAnalysisPreset[];
    models: TableAnalysisModels;
    usage: TableAnalysisUsage;
}
