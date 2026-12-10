"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/shared/lib/redux/hooks/use-app-dispatch";
import { useAppSelector } from "@/shared/lib/redux/hooks/use-app-selector";
import { cn } from "@/shared/lib/cn";
import { routeKeys } from "@/shared/constants/route-keys";
import { resourceNames } from "@/shared/constants/resource-names";
import { WithCoffeeShopId } from "@/shared/types/with-coffee-shop-id";
import { VoidFuncNoParam } from "@/shared/types/getter-setter-functions";
import { navigateTo } from "@/shared/utils/navigation";
import { Card } from "@/shared/ui/card/Card";
import { Button } from "@/shared/ui/button/Button";
import { buttonVariantKeys } from "@/shared/ui/button/button-variant-keys";
import { Icon } from "@/shared/ui/icon/Icon";
import { iconNames } from "@/shared/ui/icon/icon-name";
import { iconSizes } from "@/shared/ui/icon/icon-size";
import { iconColors } from "@/shared/ui/icon/icon-color";
import { Title } from "@/shared/ui/typography/title/Title";
import { Text } from "@/shared/ui/typography/text/Text";
import { textPositions } from "@/shared/ui/typography/text-position";
import { textSizes } from "@/shared/ui/typography/text-size";
import { LoadingIndicator } from "@/shared/ui/loading-indicator/LoadingIndicator";
import { ResourceFormModal } from "@/shared/ui/form/resource-form-modal/ResourceFormModal";
import { formModes } from "@/shared/ui/form/form-mode";
import { CoffeeShop } from "@/modules/coffee-shop/types/coffee-shop";
import { getCoffeeShopFormFields } from "@/modules/coffee-shop/configs/coffee-shop-form-fields";
import { getCoffeeShopStatusBadge } from "@/modules/coffee-shop/configs/coffee-shop-columns";
import { useCoffeeShopResourcePermissions } from "@/modules/coffee-shop/hooks/use-coffee-shop-resource-permissions";
import {
    selectCoffeeShopById,
    selectWorkspaceByCoffeeShopId,
} from "@/modules/coffee-shop/model/coffee-shop-selectors";
import { getWorkspaceRoleBadge } from "@/modules/workspace/configs/workspace-member-columns";
import { isFreePlan } from "@/modules/workspace/utils/guards";
import {
    canEditCoffeeShop,
    getCoffeeShopAddress,
    getCoffeeShopWorkDateLabel,
    updateCoffeeShopDetails,
} from "@/modules/coffee-shop/components/coffee-shop-overview/CoffeeShopOverview.funcs";

export function CoffeeShopOverview({ coffeeShopId }: WithCoffeeShopId) {
    const dispatch = useAppDispatch();
    const router = useRouter();
    const coffeeShop = useAppSelector((state) => selectCoffeeShopById(state, coffeeShopId));
    const workspace = useAppSelector((state) => selectWorkspaceByCoffeeShopId(state, coffeeShopId));
    const isLoading = useAppSelector((state) => state.coffeeShop.isLoading);
    const statisticsPermissions = useCoffeeShopResourcePermissions(coffeeShopId, resourceNames.statistics);

    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);

    const planKey = workspace?.planKey;

    const formFields = useMemo(
        () => getCoffeeShopFormFields(!!planKey && isFreePlan(planKey)),
        [planKey],
    );

    if (isLoading && !coffeeShop) {
        return <LoadingIndicator text="Завантаження даних кав'ярні..." />;
    }

    if (!coffeeShop) {
        return (
            <Card className="bg-card/60 p-4 sm:p-6">
                <Text>Кавʼярню не знайдено</Text>
            </Card>
        );
    }

    const canEdit = canEditCoffeeShop(coffeeShop, workspace);
    const workspaceId = workspace?._id ?? coffeeShop.workspaceId;

    return (
        <>
            <Card className="bg-card/60 p-4 sm:p-6">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <CoffeeShopOverviewInfo coffeeShop={coffeeShop} />
                    <CoffeeShopOverviewActions
                        canEdit={canEdit}
                        canViewStatistics={statisticsPermissions.canRead}
                        onEdit={() => setIsEditModalOpen(true)}
                        onOpenStatistics={() => navigateTo(router, routeKeys.dashboard(coffeeShop._id))}
                    />
                </div>
            </Card>

            {canEdit && isEditModalOpen && (
                <ResourceFormModal<CoffeeShop>
                    fields={formFields}
                    formMode={formModes.edit}
                    editTitle="Редагувати кавʼярню"
                    defaultValues={coffeeShop}
                    loading={isUpdating}
                    onClose={() => setIsEditModalOpen(false)}
                    onSubmit={(values) =>
                        updateCoffeeShopDetails({
                            dispatch,
                            workspaceId,
                            coffeeShop: values,
                            setIsUpdating,
                            closeModal: () => setIsEditModalOpen(false),
                        })
                    }
                />
            )}
        </>
    );
}

interface CoffeeShopOverviewInfoProps {
    coffeeShop: CoffeeShop;
}

function CoffeeShopOverviewInfo({ coffeeShop }: CoffeeShopOverviewInfoProps) {
    const addressLabel = getCoffeeShopAddress(coffeeShop.address);
    const workDateLabel = getCoffeeShopWorkDateLabel(coffeeShop);

    return (
        <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
                <Title textPosition={textPositions.left} textSize={textSizes.xl} className="mb-0 sm:text-2xl">
                    {coffeeShop.name}
                </Title>
                {getWorkspaceRoleBadge(coffeeShop.myAccess?.role)}
                {getCoffeeShopStatusBadge(coffeeShop.isActive)}
            </div>

            <div className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm">
                <span className="inline-flex items-center gap-1.5">
                    <Icon name={iconNames.mapPin} size={iconSizes.small} color={iconColors.muted} className="shrink-0" />
                    <span className={cn(!addressLabel && "italic opacity-70")}>
                        {addressLabel ?? "Адресу не вказано"}
                    </span>
                </span>

                {workDateLabel && (
                    <>
                        <span className="text-muted-foreground/50 hidden sm:inline">•</span>
                        <span className="inline-flex items-center gap-1.5">
                            <Icon
                                name={iconNames.calendar}
                                size={iconSizes.small}
                                color={iconColors.muted}
                                className="shrink-0"
                            />
                            <span>{workDateLabel}</span>
                        </span>
                    </>
                )}
            </div>
        </div>
    );
}

interface CoffeeShopOverviewActionsProps {
    canEdit: boolean;
    canViewStatistics: boolean;
    onEdit: VoidFuncNoParam;
    onOpenStatistics: VoidFuncNoParam;
}

function CoffeeShopOverviewActions({
    canEdit,
    canViewStatistics,
    onEdit,
    onOpenStatistics,
}: CoffeeShopOverviewActionsProps) {
    if (!canEdit && !canViewStatistics) return null;

    return (
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center lg:shrink-0">
            {canEdit && (
                <Button
                    type="button"
                    variant={buttonVariantKeys.outline}
                    iconName={iconNames.edit}
                    iconColor={iconColors.primary}
                    text="Редагувати"
                    className="h-10 w-full sm:w-auto"
                    onClick={onEdit}
                />
            )}

            {canViewStatistics && (
                <Button
                    type="button"
                    iconName={iconNames.arrowRight}
                    text="Перейти до статистики"
                    className="h-10 w-full flex-row-reverse sm:w-auto"
                    onClick={onOpenStatistics}
                />
            )}
        </div>
    );
}
