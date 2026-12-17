import { useCallback, useState } from "react";
import { Table } from "@tanstack/react-table";
import type { TableAnalysisPreset } from "@/modules/ai-analysis/types/table-analysis";
import { useAnalysisStatus } from "@/modules/ai-analysis/components/ai-analysis-modal/useAnalysisStatus";
import { useAnalysisRunner } from "@/modules/ai-analysis/components/ai-analysis-modal/useAnalysisRunner";
import { useAnswerActions } from "@/modules/ai-analysis/components/ai-analysis-modal/useAnswerActions";
import {
    getTableAnalysisCounts,
    getTableTitle,
    isAnalysisLimitReached,
} from "@/modules/ai-analysis/components/ai-analysis-modal/aiAnalysisModal.funcs";

export function useAiAnalysisModal<TData>(reactTable: Table<TData>, coffeeShopId: string) {
    const [inputValue, setInputValue] = useState("");

    const tableTitle = getTableTitle(reactTable);
    const counts = getTableAnalysisCounts(reactTable);
    const profileKey = reactTable.options.meta?.aiAnalysisProfile;

    const { status, usage, setUsage } = useAnalysisStatus(coffeeShopId, profileKey);
    const markLimitReached = useCallback(
        () => setUsage((previous) => (previous ? { ...previous, remaining: 0 } : previous)),
        [setUsage],
    );
    const runner = useAnalysisRunner(reactTable, coffeeShopId, setUsage, markLimitReached);
    const answerActions = useAnswerActions(runner.result, coffeeShopId);

    const limitReached = isAnalysisLimitReached(usage);
    const presets: TableAnalysisPreset[] = status ? status.presets : [];
    const primaryModel = status ? status.models.primary : undefined;

    const handlePresetSelect = (preset: TableAnalysisPreset) => {
        void runner.run(preset.label, { presetId: preset.id });
    };

    const handleQuestionSubmit = () => {
        const prompt = inputValue.trim();

        if (!prompt || runner.phase === "loading") return;

        void runner.run(prompt, { prompt }).then((isSuccess) => {
            if (isSuccess) setInputValue("");
        });
    };

    const handleBack = () => {
        runner.back();
        setInputValue("");
    };

    return {
        tableTitle,
        counts,
        inputValue,
        setInputValue,
        usage,
        limitReached,
        presets,
        primaryModel,
        runner,
        answerActions,
        handlePresetSelect,
        handleQuestionSubmit,
        handleBack,
    };
}
