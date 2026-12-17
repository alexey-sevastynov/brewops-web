import { Card } from "@/shared/ui/card/Card";
import { Text } from "@/shared/ui/typography/text/Text";
import { textSizes } from "@/shared/ui/typography/text-size";
import { textWeights } from "@/shared/ui/typography/text-weight";
import { aiAnalysisLabels } from "@/modules/ai-analysis/constants/ai-analysis-labels";
import { parseLightTextLines } from "@/modules/ai-analysis/components/ai-analysis-modal/aiAnalysisModal.funcs";
import type {
    TableAnalysisResult,
    TableAnalysisStructuredAnswer,
} from "@/modules/ai-analysis/types/table-analysis";

interface AiAnalysisAnswerProps {
    result: TableAnalysisResult;
}

export function AiAnalysisAnswer({ result }: AiAnalysisAnswerProps) {
    if (result.kind === "structured" && result.structured) {
        return <StructuredAnswer structured={result.structured} />;
    }

    return <PlainTextAnswer text={result.text ?? ""} />;
}

function StructuredAnswer({ structured }: { structured: TableAnalysisStructuredAnswer }) {
    return (
        <Card className="bg-muted/30 space-y-3 p-4 shadow-none">
            <Text textSize={textSizes.sm}>{structured.summary}</Text>
            <AnswerBulletList items={structured.highlights} />
            {structured.recommendations.length > 0 && (
                <div className="space-y-2 border-t pt-3">
                    <Text textSize={textSizes.sm} textWeight={textWeights.bold}>
                        {aiAnalysisLabels.recommendationsTitle}
                    </Text>
                    <ol className="space-y-2">
                        {structured.recommendations.map((item, index) => (
                            <li key={index} className="flex gap-2">
                                <span className="text-muted-foreground text-sm">{index + 1}.</span>
                                <Text textSize={textSizes.sm}>{item}</Text>
                            </li>
                        ))}
                    </ol>
                </div>
            )}
        </Card>
    );
}

function AnswerBulletList({ items }: { items: string[] }) {
    if (!items.length) return null;

    return (
        <ul className="space-y-2">
            {items.map((item, index) => (
                <li key={index} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                    <Text textSize={textSizes.sm}>{item}</Text>
                </li>
            ))}
        </ul>
    );
}

function PlainTextAnswer({ text }: { text: string }) {
    const lines = parseLightTextLines(text);

    return (
        <Card className="bg-muted/30 space-y-2 p-4 shadow-none">
            {lines.map((line, index) =>
                line.type === "bullet" ? (
                    <div key={index} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                        <Text textSize={textSizes.sm}>{line.text}</Text>
                    </div>
                ) : (
                    <Text key={index} textSize={textSizes.sm}>
                        {line.text}
                    </Text>
                ),
            )}
        </Card>
    );
}
