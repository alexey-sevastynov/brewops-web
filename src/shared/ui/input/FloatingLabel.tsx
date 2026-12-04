import { cn } from "@/shared/lib/cn";

interface FloatingLabelProps {
    label: string;
    isFocused: boolean;
    hasValue: boolean;
    isMultiline?: boolean;
}

const baseStyles = "absolute left-4 px-1 pointer-events-none transition-all duration-200 text-base";
const labelPositionDefault = "top-1/2 -translate-y-1/2 text-muted-foreground";
const labelPositionMultilineDefault = "top-3.5 text-muted-foreground";
const labelPositionFocused = "top-0 -translate-y-1/2 text-primary text-sm";

export function FloatingLabel({ label, isFocused, hasValue, isMultiline = false }: FloatingLabelProps) {
    const isFloating = isFocused || hasValue;
    const restingPosition = isMultiline ? labelPositionMultilineDefault : labelPositionDefault;

    return (
        <span className={cn(baseStyles, isFloating ? labelPositionFocused : restingPosition)}>
            {isFloating && (
                <span className="bg-background absolute inset-0 -z-10 rounded bg-[linear-gradient(to_top,var(--color-input)_50%,var(--color-background)_50%)]" />
            )}
            {label}
        </span>
    );
}
