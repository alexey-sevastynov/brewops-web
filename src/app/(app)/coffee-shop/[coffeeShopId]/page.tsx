import { routeKeys } from "@/shared/constants/route-keys";
import { routeLabels } from "@/shared/constants/route-labels";
import { WithCoffeeShopId } from "@/shared/types/with-coffee-shop-id";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs/Breadcrumbs";
import { CoffeeShopOverview } from "@/modules/coffee-shop/components/coffee-shop-overview/CoffeeShopOverview";
import { CoffeeShopAllTimeStats } from "@/modules/coffee-shop/components/coffee-shop-all-time-stats/CoffeeShopAllTimeStats";

export default async function CoffeeShopPage({ params }: { params: Promise<WithCoffeeShopId> }) {
    const { coffeeShopId } = await params;

    const coffeeShopBreadcrumbs = [
        { label: routeLabels.home, href: routeKeys.home },
        { label: routeLabels.coffeeShopHome, href: routeKeys.coffeeShopHome(coffeeShopId) },
    ];

    return (
        <>
            <Breadcrumbs items={coffeeShopBreadcrumbs} />
            <div className="flex flex-col gap-6">
                <CoffeeShopOverview coffeeShopId={coffeeShopId} />
                <CoffeeShopAllTimeStats coffeeShopId={coffeeShopId} />
            </div>
        </>
    );
}
