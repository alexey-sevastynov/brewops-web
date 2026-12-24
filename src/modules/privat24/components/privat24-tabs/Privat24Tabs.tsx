"use client";

import { KavappCategoryTabs } from "@/modules/kavapp/shared/components/KavappCategoryTabs";
import { Privat24TabKey, privat24TabKeysList } from "@/modules/privat24/enums/privat24-tab-key";
import { privat24TabLabels } from "@/modules/privat24/constants/privat24-tab-labels";

interface Privat24TabsProps {
    activeTab: Privat24TabKey;
    onTabChange: (tab: Privat24TabKey) => void;
}

export function Privat24Tabs({ activeTab, onTabChange }: Privat24TabsProps) {
    return (
        <KavappCategoryTabs
            activeCategory={activeTab}
            categoryKeys={privat24TabKeysList}
            categoryLabels={privat24TabLabels}
            onCategoryChange={onTabChange}
        />
    );
}
