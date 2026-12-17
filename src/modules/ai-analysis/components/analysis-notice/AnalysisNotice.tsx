import { Card } from "@/shared/ui/card/Card";
import { Button } from "@/shared/ui/button/Button";
import { buttonVariantKeys } from "@/shared/ui/button/button-variant-keys";
import { Text } from "@/shared/ui/typography/text/Text";
import { textSizes } from "@/shared/ui/typography/text-size";
import { textWeights } from "@/shared/ui/typography/text-weight";

interface AnalysisNoticeProps {
    title: string;
    message?: string;
    actionLabel?: string;
    onAction?: () => void;
}

export function AnalysisNotice({ title, message, actionLabel, onAction }: AnalysisNoticeProps) {
    return (
        <Card className="border-destructive/40 bg-destructive/5 space-y-2 p-4 shadow-none">
            <Text textSize={textSizes.sm} textWeight={textWeights.bold}>
                {title}
            </Text>
            {message && (
                <Text textSize={textSizes.sm} className="text-muted-foreground">
                    {message}
                </Text>
            )}
            {actionLabel && onAction && (
                <Button
                    text={actionLabel}
                    variant={buttonVariantKeys.link}
                    className="h-8 px-0"
                    onClick={onAction}
                />
            )}
        </Card>
    );
}
