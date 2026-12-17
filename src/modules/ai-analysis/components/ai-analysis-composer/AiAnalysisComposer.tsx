"use client";

import { FormEvent, KeyboardEvent } from "react";
import { Button } from "@/shared/ui/button/Button";
import { iconColors } from "@/shared/ui/icon/icon-color";
import { iconNames } from "@/shared/ui/icon/icon-name";
import { aiAnalysisLabels } from "@/modules/ai-analysis/constants/ai-analysis-labels";

interface AiAnalysisComposerProps {
    value: string;
    disabled: boolean;
    loading: boolean;
    onChange: (value: string) => void;
    onSubmit: () => void;
}

export function AiAnalysisComposer({ value, disabled, loading, onChange, onSubmit }: AiAnalysisComposerProps) {
    const isDisabled = disabled || loading;
    const canSubmit = !isDisabled && value.trim().length > 0;

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (canSubmit) onSubmit();
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();

            if (canSubmit) onSubmit();
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex w-full items-end gap-2">
            <textarea
                value={value}
                onChange={(event) => onChange(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={aiAnalysisLabels.placeholder}
                disabled={isDisabled}
                rows={1}
                className="border-border text-foreground placeholder:text-muted-foreground focus:ring-ring custom-scrollbar max-h-32 min-h-12 flex-1 resize-none rounded-xl border bg-[color:var(--color-input)] px-4 py-3 text-sm transition-colors focus:ring-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            />
            <Button
                type="submit"
                iconName={iconNames.send}
                iconColor={iconColors.primaryForeground}
                disabled={!canSubmit}
                loading={loading}
                className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 w-12 shrink-0 rounded-xl"
            />
        </form>
    );
}
