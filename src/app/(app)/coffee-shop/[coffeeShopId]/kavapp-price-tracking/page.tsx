import { createMetadata } from "@/shared/utils/seo/create-metadata";
import { routeKeys } from "@/shared/constants/route-keys";
import { routeLabels } from "@/shared/constants/route-labels";
import { resourceNames } from "@/shared/constants/resource-names";
import { WithCoffeeShopId } from "@/shared/types/with-coffee-shop-id";
import { CoffeeShopBreadcrumbs } from "@/modules/coffee-shop/components/CoffeeShopBreadcrumbs";
import { KavappPriceTracking } from "@/modules/kavapp-price-tracking/components/KavappPriceTracking";

interface KavappPriceTrackingPageProps {
    params: Promise<WithCoffeeShopId>;
}

export async function generateMetadata({ params }: KavappPriceTrackingPageProps) {
    const { coffeeShopId } = await params;
    return createMetadata({
        title: routeLabels.kavappPriceTracking,
        resourceName: resourceNames.kavapp,
        description: "Відстеження зміни цін Kavapp на посуд, інгредієнти та товари.",
        canonicalPath: routeKeys.kavappPriceTracking(coffeeShopId),
    });
}

export default async function KavappPriceTrackingPage({ params }: KavappPriceTrackingPageProps) {
    const { coffeeShopId } = await params;
    return (
        <>
            <CoffeeShopBreadcrumbs coffeeShopId={coffeeShopId} currentLabel={routeLabels.kavappPriceTracking} />
            <KavappPriceTracking coffeeShopId={coffeeShopId} />
        </>
    );
}
