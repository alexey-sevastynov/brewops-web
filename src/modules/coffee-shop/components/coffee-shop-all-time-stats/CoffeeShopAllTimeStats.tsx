"use client";

import { useAppSelector } from "@/shared/lib/redux/hooks/use-app-selector";
import { cn } from "@/shared/lib/cn";
import { resourceNames } from "@/shared/constants/resource-names";
import { WithCoffeeShopId } from "@/shared/types/with-coffee-shop-id";
import { MetricCard } from "@/shared/ui/metrics/metric-card/MetricCard";
import { Text } from "@/shared/ui/typography/text/Text";
import { textSizes } from "@/shared/ui/typography/text-size";
import { selectCoffeeShopById } from "@/modules/coffee-shop/model/coffee-shop-selectors";
import { useCoffeeShopResourcePermissions } from "@/modules/coffee-shop/hooks/use-coffee-shop-resource-permissions";
import { buildAllTimeStatCards } from "@/modules/coffee-shop/components/coffee-shop-all-time-stats/CoffeeShopAllTimeStats.funcs";

export function CoffeeShopAllTimeStats({ coffeeShopId }: WithCoffeeShopId) {
    const coffeeShop = useAppSelector((state) => selectCoffeeShopById(state, coffeeShopId));
    const statisticsPermissions = useCoffeeShopResourcePermissions(coffeeShopId, resourceNames.statistics);

    if (!coffeeShop) return null;

    const cards = buildAllTimeStatCards(coffeeShop, statisticsPermissions.canRead);

    return (
        <section className="flex flex-col gap-3">
            <Text uppercase textSize={textSizes.sm} className="text-muted-foreground font-medium tracking-wide">
                Загальна статистика за весь час
            </Text>

            <div className={cn("grid grid-cols-1 gap-4", cards.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
                {cards.map((card) => (
                    <MetricCard
                        key={card.title}
                        title={card.title}
                        value={card.value}
                        iconName={card.iconName}
                        description={card.description}
                    />
                ))}
            </div>
        </section>
    );
}
