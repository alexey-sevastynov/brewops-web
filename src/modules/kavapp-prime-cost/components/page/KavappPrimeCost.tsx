"use client";

import { WithCoffeeShopId } from "@/shared/types/with-coffee-shop-id";
import { useAppSelector } from "@/shared/lib/redux/hooks/use-app-selector";
import { selectWorkspaceByCoffeeShopId } from "@/modules/workspace/model/workspace-selectors";
import { isFreePlan } from "@/modules/workspace/utils/guards";
import { KavappPlanRestrictedNotice } from "@/modules/kavapp-inventory/components/KavappPlanRestrictedNotice";
import { KavappPrimeCostTable } from "@/modules/kavapp-prime-cost/components/kavapp-prime-cost-table/KavappPrimeCostTable";
import { kavappPrimeCostMessages } from "@/modules/kavapp-prime-cost/constants/kavapp-prime-cost-labels";

export function KavappPrimeCost({ coffeeShopId }: WithCoffeeShopId) {
    const workspace = useAppSelector((state) => selectWorkspaceByCoffeeShopId(state, coffeeShopId));

    if (workspace?.planKey && isFreePlan(workspace.planKey)) {
        return <KavappPlanRestrictedNotice description={kavappPrimeCostMessages.planRestricted} />;
    }

    return <KavappPrimeCostTable coffeeShopId={coffeeShopId} />;
}
