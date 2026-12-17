import { Icon } from "@/shared/ui/icon/Icon";
import { iconNames } from "@/shared/ui/icon/icon-name";
import { iconSizes } from "@/shared/ui/icon/icon-size";
import { Text } from "@/shared/ui/typography/text/Text";
import { textSizes } from "@/shared/ui/typography/text-size";
import { aiAnalysisLabels } from "@/modules/ai-analysis/constants/ai-analysis-labels";
import type { TableAnalysisPreset } from "@/modules/ai-analysis/types/table-analysis";

interface AiAnalysisPresetsProps {
    presets: TableAnalysisPreset[];
    disabled: boolean;
    onSelect: (preset: TableAnalysisPreset) => void;
}

export function AiAnalysisPresets({ presets, disabled, onSelect }: AiAnalysisPresetsProps) {
    if (!presets.length) return null;

    return (
        <div className="space-y-2">
            <Text textSize={textSizes.sm} uppercase className="text-muted-foreground tracking-wide">
                {aiAnalysisLabels.presetsTitle}
            </Text>
            <div className="space-y-2">
                {presets.map((preset) => (
                    <button
                        key={preset.id}
                        type="button"
                        disabled={disabled}
                        onClick={() => onSelect(preset)}
                        className="bg-muted/30 hover:bg-accent flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <span className="text-foreground">{preset.label}</span>
                        <Icon
                            name={iconNames.sparkles}
                            size={iconSizes.small}
                            className="shrink-0 text-amber-500"
                        />
                    </button>
                ))}
            </div>
        </div>
    );
}
