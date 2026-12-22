"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { VoidFunc } from "@/shared/types/getter-setter-functions";
import { ModalWindowSize, modalWindowSizes } from "@/shared/ui/modal-window/modal-window-size";
import { usePreventSwipeBack } from "@/shared/ui/modal-window/use-prevent-swipe-back";
import { Icon } from "@/shared/ui/icon/Icon";
import { iconNames } from "@/shared/ui/icon/icon-name";

interface ModalWindowProps {
    open: boolean;
    onOpenChange: VoidFunc<boolean>;
    title?: string;
    description?: string;
    children: ReactNode;
    footer?: ReactNode;
    size?: ModalWindowSize;
    closeOnOutsideClick?: boolean;
    preventSwipeBack?: boolean;
    hasError?: boolean;
}

const sizeClasses: Record<ModalWindowSize, string> = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
};

const contentBaseClasses = [
    "fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2",
    "flex max-h-[min(90dvh,calc(100dvh-2rem))] flex-col overflow-hidden",
    "bg-background rounded-lg border shadow-lg",
    "data-[state=open]:animate-in data-[state=closed]:animate-out",
];

const contentErrorClasses = "border-destructive ring-destructive/40 ring-2";

function getContentClassName(size: ModalWindowSize, hasError: boolean): string {
    return cn(contentBaseClasses, hasError && contentErrorClasses, sizeClasses[size]);
}

interface ModalWindowHeaderProps {
    title?: string;
    description?: string;
}

function ModalWindowHeader({ title, description }: ModalWindowHeaderProps) {
    if (!title && !description) return null;

    return (
        <div className="shrink-0 space-y-1 px-6 pt-6 pr-12 pb-3">
            {title && (
                <DialogPrimitive.Title className="text-foreground text-md font-semibold">
                    {title}
                </DialogPrimitive.Title>
            )}
            {description && (
                <DialogPrimitive.Description className="text-muted-foreground text-sm">
                    {description}
                </DialogPrimitive.Description>
            )}
        </div>
    );
}

export function ModalWindow({
    open,
    onOpenChange,
    title,
    description,
    children,
    footer,
    size = modalWindowSizes.md,
    closeOnOutsideClick = true,
    preventSwipeBack = true,
    hasError = false,
}: ModalWindowProps) {
    const hasHeader = Boolean(title || description);

    usePreventSwipeBack(open && preventSwipeBack);

    return (
        <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
            <DialogPrimitive.Portal>
                <DialogPrimitive.Overlay className="data-[state=open]:animate-in data-[state=closed]:animate-out fixed inset-0 z-50 bg-black/80" />

                <DialogPrimitive.Content
                    onPointerDownOutside={(event) => {
                        if (!closeOnOutsideClick) {
                            event.preventDefault();
                        }
                    }}
                    className={getContentClassName(size, hasError)}
                >
                    <ModalWindowHeader title={title} description={description} />
                    <div
                        className={cn(
                            "custom-scrollbar min-h-0 flex-1 overflow-y-auto px-6 py-3",
                            !hasHeader && "pt-6",
                            !footer && "pb-6",
                        )}
                    >
                        {children}
                    </div>
                    {footer && <div className="flex shrink-0 justify-end gap-2 px-6 pt-4 pb-6">{footer}</div>}
                    <DialogPrimitive.Close className="absolute top-4 right-4 cursor-pointer opacity-70 hover:opacity-100">
                        <Icon name={iconNames.close} />
                    </DialogPrimitive.Close>
                </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
        </DialogPrimitive.Root>
    );
}
