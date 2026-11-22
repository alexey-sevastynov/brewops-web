"use client";

import { cn } from "@/shared/lib/cn";
import { KavappCategoryKey, kavappCategoryKeys } from "@/modules/kavapp/shared/enums/kavapp-category-key";
import { kavappCategoryLabels } from "@/modules/kavapp/shared/constants/kavapp-category-labels";

interface KavappCategoryTabsProps {
    activeCategory: KavappCategoryKey;
    onCategoryChange: (category: KavappCategoryKey) => void;
}

export function KavappCategoryTabs({ activeCategory, onCategoryChange }: KavappCategoryTabsProps) {
    return (
        <div className="bg-secondary flex gap-1 overflow-x-auto rounded-xl p-1">
            {Object.values(kavappCategoryKeys).map((categoryKey) => (
                <button
                    key={categoryKey}
                    type="button"
                    onClick={() => onCategoryChange(categoryKey)}
                    className={cn(
                        "cursor-pointer rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors",
                        activeCategory === categoryKey
                            ? "bg-background text-foreground shadow-xs"
                            : "text-muted-foreground hover:text-foreground",
                    )}
                >
                    {kavappCategoryLabels[categoryKey]}
                </button>
            ))}
        </div>
    );
}
