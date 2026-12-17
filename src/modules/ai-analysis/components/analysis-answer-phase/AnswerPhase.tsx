import { Button } from "@/shared/ui/button/Button";
import { buttonVariantKeys } from "@/shared/ui/button/button-variant-keys";
import { iconColors } from "@/shared/ui/icon/icon-color";
import { iconNames } from "@/shared/ui/icon/icon-name";
import { Text } from "@/shared/ui/typography/text/Text";
import { textSizes } from "@/shared/ui/typography/text-size";
import { aiAnalysisLabels } from "@/modules/ai-analysis/constants/ai-analysis-labels";
import type { TableAnalysisResult } from "@/modules/ai-analysis/types/table-analysis";
import { AiAnalysisAnswer } from "@/modules/ai-analysis/components/ai-analysis-answer/AiAnalysisAnswer";

interface AnswerPhaseProps {
    label: string;
    result: TableAnalysisResult;
    sendingTelegram: boolean;
    onBack: () => void;
    onCopy: () => void;
    onTelegram: () => void;
}

export function AnswerPhase({
    label,
    result,
    sendingTelegram,
    onBack,
    onCopy,
    onTelegram,
}: AnswerPhaseProps) {
    return (
        <>
            <div className="bg-muted/30 flex items-center justify-between gap-3 rounded-xl border px-3 py-2">
                <Text textSize={textSizes.sm} className="truncate">
                    <span className="text-muted-foreground">{aiAnalysisLabels.requestPrefix}: </span>
                    {label}
                </Text>
                <Button
                    text={aiAnalysisLabels.back}
                    iconName={iconNames.rotateCcw}
                    iconColor={iconColors.muted}
                    variant={buttonVariantKeys.icon}
                    className="text-muted-foreground hover:bg-accent h-8 shrink-0 px-2 text-sm font-normal"
                    onClick={onBack}
                />
            </div>
            <AiAnalysisAnswer result={result} />
            <div className="space-y-1">
                <Text textSize={textSizes.sm} className="text-muted-foreground">
                    {aiAnalysisLabels.modelLabel(result.model)}
                    {result.usedFallback ? ` (${aiAnalysisLabels.fallbackModel})` : ""}
                </Text>
                {result.rowsIncluded !== undefined &&
                    result.rowsTotal !== undefined &&
                    result.rowsIncluded < result.rowsTotal && (
                        <Text textSize={textSizes.sm} className="text-muted-foreground">
                            {aiAnalysisLabels.truncatedRows(result.rowsIncluded, result.rowsTotal)}
                        </Text>
                    )}
            </div>
            <div className="grid grid-cols-2 gap-2">
                <Button
                    text={aiAnalysisLabels.copy}
                    iconName={iconNames.copy}
                    iconColor={iconColors.primary}
                    variant={buttonVariantKeys.outline}
                    onClick={onCopy}
                />
                <Button
                    text={aiAnalysisLabels.telegram}
                    iconName={iconNames.send}
                    iconColor={iconColors.primary}
                    variant={buttonVariantKeys.outline}
                    loading={sendingTelegram}
                    onClick={onTelegram}
                />
            </div>
        </>
    );
}
