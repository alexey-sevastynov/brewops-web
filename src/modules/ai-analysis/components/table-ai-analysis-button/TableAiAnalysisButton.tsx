"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Table } from "@tanstack/react-table";
import { Button } from "@/shared/ui/button/Button";
import { buttonVariantKeys } from "@/shared/ui/button/button-variant-keys";
import { iconColors } from "@/shared/ui/icon/icon-color";
import { iconNames } from "@/shared/ui/icon/icon-name";
import { aiAnalysisLabels } from "@/modules/ai-analysis/constants/ai-analysis-labels";
import { AiAnalysisModal } from "@/modules/ai-analysis/components/ai-analysis-modal/AiAnalysisModal";

interface TableAiAnalysisButtonProps<TData> {
    reactTable: Table<TData>;
}

export function TableAiAnalysisButton<TData>({ reactTable }: TableAiAnalysisButtonProps<TData>) {
    const params = useParams<{ coffeeShopId?: string }>();
    const [isOpen, setIsOpen] = useState(false);
    const coffeeShopId = typeof params?.coffeeShopId === "string" ? params.coffeeShopId : undefined;

    if (!coffeeShopId) return null;

    return (
        <>
            <Button
                text={aiAnalysisLabels.button}
                iconName={iconNames.sparkles}
                iconColor={iconColors.primary}
                variant={buttonVariantKeys.secondary}
                onClick={() => setIsOpen(true)}
            />
            {isOpen && (
                <AiAnalysisModal
                    reactTable={reactTable}
                    coffeeShopId={coffeeShopId}
                    onClose={() => setIsOpen(false)}
                />
            )}
        </>
    );
}
