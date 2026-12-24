"use client";

import { useAppSelector } from "@/shared/lib/redux/hooks/use-app-selector";
import { WithCoffeeShopId } from "@/shared/types/with-coffee-shop-id";
import { Card } from "@/shared/ui/card/Card";
import { selectCoffeeShopById } from "@/modules/coffee-shop/model/coffee-shop-selectors";
import { Privat24Table } from "@/modules/privat24/components/privat24-table/Privat24Table";
import { routeLabels } from "@/shared/constants/route-labels";

export function Privat24({ coffeeShopId }: WithCoffeeShopId) {
    const coffeeShop = useAppSelector((state) => selectCoffeeShopById(state, coffeeShopId));

    if (coffeeShop && !coffeeShop.hasPrivat24Integration) {
        return (
            <Card className="mx-auto mt-8 max-w-xl p-6 text-center">
                <h2 className="text-foreground text-lg font-semibold">{routeLabels.privat24}</h2>
                <p className="text-muted-foreground mt-2 text-sm">
                    Інтеграцію ще не налаштовано. Додайте Client ID та Token з кабінету Приват24 для бізнесу
                    в налаштуваннях цієї кав&apos;ярні.
                </p>
            </Card>
        );
    }

    return <Privat24Table coffeeShopId={coffeeShopId} />;
}
