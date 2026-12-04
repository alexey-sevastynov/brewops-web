import React, { TextareaHTMLAttributes, useEffect, useRef, useState } from "react";
import { cn } from "@/shared/lib/cn";
import { InputVariantKey, inputVariantKeys } from "@/shared/ui/input/input-variant-key";
import { FloatingLabel } from "@/shared/ui/input/FloatingLabel";

interface MRTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label: string;
    className?: string;
    variant?: InputVariantKey;
}

const maxTextareaHeightPx = 260;

const baseStyles = `
peer w-full min-h-[112px] max-h-[260px] rounded-xl border px-4 py-3 text-foreground
focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed
transition-colors duration-200 placeholder:text-muted-foreground
bg-[color:var(--color-input)] resize-y custom-scrollbar leading-relaxed
`;

const variants: Record<InputVariantKey, string> = {
    primary: "border-b border-border focus:border-primary",
    secondary: "border-b border-border focus:border-secondary",
    error: "border-b border-destructive focus:border-destructive",
};

export function MRTextarea({
    label,
    className,
    variant = inputVariantKeys.primary,
    value: externalValue,
    onChange,
    placeholder,
    rows = 4,
    ...props
}: MRTextareaProps) {
    const [internalValue, setInternalValue] = useState("");
    const [isFocused, setIsFocused] = useState(false);
    const textareaRef = useRef<HTMLTextAreaElement | null>(null);

    const value = externalValue ?? internalValue;
    const hasValue = value !== undefined && value !== "";

    useEffect(() => {
        const element = textareaRef.current;

        if (!element) return;

        element.style.height = "auto";
        element.style.height = `${Math.min(element.scrollHeight, maxTextareaHeightPx)}px`;
    }, [value]);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        if (onChange) {
            onChange(e);
        } else {
            setInternalValue(e.target.value);
        }
    };

    const handleFocus = (e: React.FocusEvent<HTMLTextAreaElement>) => {
        setIsFocused(true);
        props.onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
        setIsFocused(false);
        props.onBlur?.(e);
    };

    return (
        <div className="relative w-full">
            <textarea
                {...props}
                ref={textareaRef}
                rows={rows}
                value={value}
                onChange={handleChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
                placeholder={isFocused ? placeholder : ""}
                className={cn(baseStyles, variants[variant], className)}
            />
            {label && <FloatingLabel label={label} isFocused={isFocused} hasValue={hasValue} isMultiline />}
        </div>
    );
}
