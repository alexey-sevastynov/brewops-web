"use client";

import { KavappCategoryTabs } from "@/modules/kavapp/shared/components/KavappCategoryTabs";
import {
    KavappPrimeCostCategoryKey,
    kavappPrimeCostCategoryKeysList,
} from "@/modules/kavapp-prime-cost/enums/kavapp-prime-cost-category-key";
import { kavappPrimeCostCategoryLabels } from "@/modules/kavapp-prime-cost/constants/kavapp-prime-cost-category-labels";

interface KavappPrimeCostCategoryTabsProps {
    activeCategory: KavappPrimeCostCategoryKey;
    onCategoryChange: (category: KavappPrimeCostCategoryKey) => void;
}

export function KavappPrimeCostCategoryTabs({
    activeCategory,
    onCategoryChange,
}: KavappPrimeCostCategoryTabsProps) {
    return (
        <KavappCategoryTabs
            activeCategory={activeCategory}
            categoryKeys={kavappPrimeCostCategoryKeysList}
            categoryLabels={kavappPrimeCostCategoryLabels}
            onCategoryChange={onCategoryChange}
        />
    );
}
