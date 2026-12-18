"use client";

import { cn } from "@/shared/lib/cn";

interface KavappCategoryTabsProps<TKey extends string> {
    activeCategory: TKey;
    categoryKeys: readonly TKey[];
    categoryLabels: Record<TKey, string>;
    onCategoryChange: (category: TKey) => void;
}

export function KavappCategoryTabs<TKey extends string>({
    activeCategory,
    categoryKeys,
    categoryLabels,
    onCategoryChange,
}: KavappCategoryTabsProps<TKey>) {
    return (
        <div className="bg-secondary flex gap-1 overflow-x-auto rounded-xl p-1">
            {categoryKeys.map((categoryKey) => (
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
                    {categoryLabels[categoryKey]}
                </button>
            ))}
        </div>
    );
}
