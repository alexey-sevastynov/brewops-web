import { Card } from "@/shared/ui/card/Card";
import { Icon } from "@/shared/ui/icon/Icon";
import { iconNames } from "@/shared/ui/icon/icon-name";
import { iconSizes } from "@/shared/ui/icon/icon-size";
import { Text } from "@/shared/ui/typography/text/Text";
import { textSizes } from "@/shared/ui/typography/text-size";
import { textWeights } from "@/shared/ui/typography/text-weight";
import { aiAnalysisLabels } from "@/modules/ai-analysis/constants/ai-analysis-labels";

const skeletonWidths = ["w-full", "w-5/6", "w-2/3"];

interface AiAnalysisLoadingProps {
    modelName?: string;
}

export function AiAnalysisLoading({ modelName }: AiAnalysisLoadingProps) {
    return (
        <Card className="bg-muted/30 space-y-3 p-4 shadow-none">
            <div className="flex items-center gap-2">
                <Icon
                    name={iconNames.sparkles}
                    size={iconSizes.medium}
                    className="animate-pulse text-amber-500"
                />
                <Text textSize={textSizes.sm} textWeight={textWeights.bold}>
                    {aiAnalysisLabels.loadingTitle}
                </Text>
            </div>
            <div className="space-y-1">
                <Text textSize={textSizes.sm} className="text-muted-foreground">
                    {aiAnalysisLabels.loadingSubtitle}
                </Text>
                {modelName && (
                    <Text textSize={textSizes.sm} className="text-muted-foreground">
                        {aiAnalysisLabels.modelLabel(modelName)}
                    </Text>
                )}
            </div>
            <div className="animate-pulse space-y-2 pt-1">
                {skeletonWidths.map((width) => (
                    <div key={width} className={`bg-muted h-3 rounded ${width}`} />
                ))}
            </div>
        </Card>
    );
}
