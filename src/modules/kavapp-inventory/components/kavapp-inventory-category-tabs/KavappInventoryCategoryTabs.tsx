"use client";

import { KavappCategoryTabs } from "@/modules/kavapp/shared/components/KavappCategoryTabs";
import { KavappCategoryKey } from "@/modules/kavapp/shared/enums/kavapp-category-key";

interface KavappInventoryCategoryTabsProps {
    activeCategory: KavappCategoryKey;
    onCategoryChange: (category: KavappCategoryKey) => void;
}

export function KavappInventoryCategoryTabs({
    activeCategory,
    onCategoryChange,
}: KavappInventoryCategoryTabsProps) {
    return <KavappCategoryTabs activeCategory={activeCategory} onCategoryChange={onCategoryChange} />;
}
