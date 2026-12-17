import { Card } from "@/shared/ui/card/Card";
import { Icon } from "@/shared/ui/icon/Icon";
import { iconNames } from "@/shared/ui/icon/icon-name";
import { iconSizes } from "@/shared/ui/icon/icon-size";
import { Text } from "@/shared/ui/typography/text/Text";
import { textSizes } from "@/shared/ui/typography/text-size";
import { aiAnalysisLabels } from "@/modules/ai-analysis/constants/ai-analysis-labels";
import type { TableAnalysisUsage } from "@/modules/ai-analysis/types/table-analysis";

interface AnalysisInfoCardProps {
    rowsCount: number;
    usage: TableAnalysisUsage | null;
}

export function AnalysisInfoCard({ rowsCount, usage }: AnalysisInfoCardProps) {
    const usageText = getUsageText(usage);

    return (
        <Card className="bg-muted/30 p-3 shadow-none">
            <div className="flex items-start gap-2">
                <Icon
                    name={iconNames.sparkles}
                    size={iconSizes.small}
                    className="mt-0.5 shrink-0 text-amber-500"
                />
                <div className="space-y-1">
                    <Text textSize={textSizes.sm}>{aiAnalysisLabels.info(rowsCount)}</Text>
                    {usageText && (
                        <Text textSize={textSizes.sm} className="text-muted-foreground">
                            {usageText}
                        </Text>
                    )}
                </div>
            </div>
        </Card>
    );
}

function getUsageText(usage: TableAnalysisUsage | null): string | null {
    if (!usage || usage.dailyLimit === null || usage.remaining === null) return null;

    if (usage.remaining === 0) return aiAnalysisLabels.limitExhausted(usage.dailyLimit);

    return aiAnalysisLabels.usageRemaining(usage.remaining, usage.dailyLimit);
}
