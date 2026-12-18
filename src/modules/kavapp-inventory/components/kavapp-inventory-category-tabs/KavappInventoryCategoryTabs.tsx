"use client";

import { KavappCategoryTabs } from "@/modules/kavapp/shared/components/KavappCategoryTabs";
import { KavappCategoryKey, kavappCategoryKeysList } from "@/modules/kavapp/shared/enums/kavapp-category-key";
import { kavappCategoryLabels } from "@/modules/kavapp/shared/constants/kavapp-category-labels";

interface KavappInventoryCategoryTabsProps {
    activeCategory: KavappCategoryKey;
    onCategoryChange: (category: KavappCategoryKey) => void;
}

export function KavappInventoryCategoryTabs({
    activeCategory,
    onCategoryChange,
}: KavappInventoryCategoryTabsProps) {
    return (
        <KavappCategoryTabs
            activeCategory={activeCategory}
            categoryKeys={kavappCategoryKeysList}
            categoryLabels={kavappCategoryLabels}
            onCategoryChange={onCategoryChange}
        />
    );
}
