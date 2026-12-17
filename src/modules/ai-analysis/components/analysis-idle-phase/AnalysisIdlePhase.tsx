import { aiAnalysisLabels } from "@/modules/ai-analysis/constants/ai-analysis-labels";
import type { TableAnalysisPreset } from "@/modules/ai-analysis/types/table-analysis";
import { AiAnalysisPresets } from "@/modules/ai-analysis/components/ai-analysis-presets/AiAnalysisPresets";
import { AnalysisNotice } from "@/modules/ai-analysis/components/analysis-notice/AnalysisNotice";

interface AnalysisIdlePhaseProps {
    presets: TableAnalysisPreset[];
    limitReached: boolean;
    errorMessage: string | null;
    onPresetSelect: (preset: TableAnalysisPreset) => void;
    onUpgrade: () => void;
}

export function AnalysisIdlePhase({
    presets,
    limitReached,
    errorMessage,
    onPresetSelect,
    onUpgrade,
}: AnalysisIdlePhaseProps) {
    return (
        <>
            <AiAnalysisPresets presets={presets} disabled={limitReached} onSelect={onPresetSelect} />
            {limitReached && (
                <AnalysisNotice
                    title={aiAnalysisLabels.limitReachedTitle}
                    message={aiAnalysisLabels.limitReachedHint}
                    actionLabel={aiAnalysisLabels.upgradePlan}
                    onAction={onUpgrade}
                />
            )}
            {errorMessage && !limitReached && <AnalysisNotice title={errorMessage} />}
        </>
    );
}
