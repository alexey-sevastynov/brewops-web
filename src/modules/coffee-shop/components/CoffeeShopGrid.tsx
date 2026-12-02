"use client";

import { useMemo, useState } from "react";
import { useAppDispatch } from "@/shared/lib/redux/hooks/use-app-dispatch";
import { useAppSelector } from "@/shared/lib/redux/hooks/use-app-selector";
import { textPositions } from "@/shared/ui/typography/text-position";
import { Title } from "@/shared/ui/typography/title/Title";
import { ResourceFormModal } from "@/shared/ui/form/resource-form-modal/ResourceFormModal";
import { formModes } from "@/shared/ui/form/form-mode";
import { getTodayDate } from "@/shared/utils/date";
import { CoffeeShopCard } from "@/modules/coffee-shop/components/CoffeeShopCard";
import { getCoffeeShopFormFields } from "@/modules/coffee-shop/configs/coffee-shop-form-fields";
import { createCoffeeShop, getCoffeeShops } from "@/modules/coffee-shop/model/coffee-shop-thunks";
import { CoffeeShop } from "@/modules/coffee-shop/types/coffee-shop";
import { canCreateCoffeeShop } from "@/modules/coffee-shop/utils/coffee-shop-permissions";
import { selectCurrentWorkspace } from "@/modules/workspace/model/workspace-selectors";
import { isFreePlan } from "@/modules/workspace/utils/guards";

interface CoffeeShopGridProps {
    coffeeShops: CoffeeShop[];
}

export function CoffeeShopGrid({ coffeeShops }: CoffeeShopGridProps) {
    const dispatch = useAppDispatch();
    const currentWorkspace = useAppSelector(selectCurrentWorkspace);
    const [isCreating, setIsCreating] = useState(false);

    const formFields = useMemo(
        () => getCoffeeShopFormFields(currentWorkspace?.planKey && isFreePlan(currentWorkspace?.planKey)),
        [currentWorkspace?.planKey],
    );

    const handleCreate = async (coffeeShop: CoffeeShop) => {
        if (!currentWorkspace?._id) return;

        setIsCreating(true);

        try {
            await dispatch(createCoffeeShop({ workspaceId: currentWorkspace._id, coffeeShop })).unwrap();
            await dispatch(getCoffeeShops(currentWorkspace._id));
        } finally {
            setIsCreating(false);
        }
    };

    return (
        <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <Title textPosition={textPositions.left} className="mb-0">
                    Ваші кавʼярні
                </Title>
                {canCreateCoffeeShop(currentWorkspace) && (
                    <ResourceFormModal<CoffeeShop>
                        fields={formFields}
                        onSubmit={handleCreate}
                        formMode={formModes.create}
                        addButtonLabel="Додати кавʼярню"
                        createTitle="Створити кавʼярню"
                        defaultValues={{ isActive: true, workStartDate: getTodayDate() }}
                        loading={isCreating}
                    />
                )}
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {coffeeShops.map((coffeeShop) => (
                    <CoffeeShopCard key={coffeeShop._id} coffeeShop={coffeeShop} />
                ))}
            </div>
        </>
    );
}
