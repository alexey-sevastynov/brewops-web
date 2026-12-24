import { createMetadata } from "@/shared/utils/seo/create-metadata";
import { routeKeys } from "@/shared/constants/route-keys";
import { WithCoffeeShopId } from "@/shared/types/with-coffee-shop-id";
import { routeLabels } from "@/shared/constants/route-labels";
import { resourceNames } from "@/shared/constants/resource-names";
import { CoffeeShopBreadcrumbs } from "@/modules/coffee-shop/components/CoffeeShopBreadcrumbs";
import { Privat24 } from "@/modules/privat24/components/page/Privat24";

interface Privat24PageProps {
    params: Promise<WithCoffeeShopId>;
}

export async function generateMetadata({ params }: Privat24PageProps) {
    const privat24Params = await params;

    return createMetadata({
        title: routeLabels.privat24,
        resourceName: resourceNames.privat24,
        description: "Банківські виписки, надходження, списання та залишки по рахунках Приват24 для бізнесу.",
        canonicalPath: routeKeys.privat24(privat24Params.coffeeShopId),
    });
}

export default async function Privat24Page({ params }: Privat24PageProps) {
    const privat24Params = await params;

    return (
        <>
            <CoffeeShopBreadcrumbs
                coffeeShopId={privat24Params.coffeeShopId}
                currentLabel={routeLabels.privat24}
            />
            <Privat24 coffeeShopId={privat24Params.coffeeShopId} />
        </>
    );
}
