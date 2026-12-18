import { createMetadata } from "@/shared/utils/seo/create-metadata";
import { routeKeys } from "@/shared/constants/route-keys";
import { WithCoffeeShopId } from "@/shared/types/with-coffee-shop-id";
import { routeLabels } from "@/shared/constants/route-labels";
import { resourceNames } from "@/shared/constants/resource-names";
import { CoffeeShopBreadcrumbs } from "@/modules/coffee-shop/components/CoffeeShopBreadcrumbs";
import { KavappPrimeCost } from "@/modules/kavapp-prime-cost/components/page/KavappPrimeCost";

interface KavappPrimeCostPageProps {
    params: Promise<WithCoffeeShopId>;
}

export async function generateMetadata({ params }: { params: Promise<WithCoffeeShopId> }) {
    const kavappPrimeCostParams = await params;

    return createMetadata({
        title: routeLabels.kavappPrimeCost,
        resourceName: resourceNames.kavapp,
        description: "Собівартість позицій із системи Kavapp: ціна реалізації, собівартість та прибутковість.",
        canonicalPath: routeKeys.kavappPrimeCost(kavappPrimeCostParams.coffeeShopId),
    });
}

export default async function KavappPrimeCostPage({ params }: KavappPrimeCostPageProps) {
    const kavappPrimeCostParams = await params;

    return (
        <>
            <CoffeeShopBreadcrumbs
                coffeeShopId={kavappPrimeCostParams.coffeeShopId}
                currentLabel={routeLabels.kavappPrimeCost}
            />
            <KavappPrimeCost coffeeShopId={kavappPrimeCostParams.coffeeShopId} />
        </>
    );
}
