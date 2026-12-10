"use client";

import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/shared/lib/redux/hooks/use-app-dispatch";
import { routeKeys } from "@/shared/constants/route-keys";
import { Title } from "@/shared/ui/typography/title/Title";
import { Text } from "@/shared/ui/typography/text/Text";
import { textPositions } from "@/shared/ui/typography/text-position";
import { cn } from "@/shared/lib/cn";
import { textSizes } from "@/shared/ui/typography/text-size";
import { Icon } from "@/shared/ui/icon/Icon";
import { iconNames } from "@/shared/ui/icon/icon-name";
import { iconSizes } from "@/shared/ui/icon/icon-size";
import { iconColors } from "@/shared/ui/icon/icon-color";
import { Card } from "@/shared/ui/card/Card";
import { navigateTo } from "@/shared/utils/navigation";
import { Divider } from "@/shared/ui/divider/Divider";
import { formatDateToShortDate } from "@/shared/utils/date";
import { pluralizeUk } from "@/shared/utils/string";
import { CoffeeShop, CoffeeShopStats } from "@/modules/coffee-shop/types/coffee-shop";
import { getCoffeeShopStatusBadge } from "@/modules/coffee-shop/configs/coffee-shop-columns";
import { setSelectedCoffeeShopId } from "@/modules/coffee-shop/model/coffee-shop-slice";
import { getWorkspaceRoleBadge } from "@/modules/workspace/configs/workspace-member-columns";

interface CoffeeShopCardProps {
    coffeeShop: CoffeeShop;
}

const defaultCoffeeShopStats: CoffeeShopStats = {
    activeEmployeesCount: 0,
    totalEmployeesCount: 0,
    workingDaysCount: 0,
    reportsCount: 0,
    lastReportDate: null,
    totalNetProfit: 0,
    averageNetProfitPerShift: 0,
};

export function CoffeeShopCard({ coffeeShop }: CoffeeShopCardProps) {
    const dispatch = useAppDispatch();
    const router = useRouter();
    const stats = coffeeShop.stats ?? defaultCoffeeShopStats;

    return (
        <Card
            className={cn(
                "flex flex-col justify-between",
                !coffeeShop.isActive && "border-amber-500/30 border-dashed bg-muted/20 opacity-75",
            )}
            onClick={() => {
                dispatch(setSelectedCoffeeShopId(coffeeShop._id));
                navigateTo(router, routeKeys.coffeeShopHome(coffeeShop._id));
            }}
        >
            <div>
                <CoffeeShopCardHeader coffeeShop={coffeeShop} />
                <Divider className="py-3" />
                <CoffeeShopCardStats stats={stats} workEndDate={coffeeShop.workEndDate} isActive={coffeeShop.isActive} />
            </div>

            <div className="flex flex-col">
                <Divider className="py-3" />
                <div className="flex w-full items-center justify-between">
                    <Text textSize={textSizes.sm}>Перейти до панелі</Text>
                    <Icon name={iconNames.chevronRight} size={iconSizes.medium} />
                </div>
            </div>
        </Card>
    );
}

function CoffeeShopCardHeader({ coffeeShop }: CoffeeShopCardProps) {
    const trimmedAddress = coffeeShop.address?.trim();

    return (
        <>
            <div className="flex items-start justify-between gap-3">
                <Title textPosition={textPositions.left} textSize={textSizes.xl} className="mb-2">
                    {coffeeShop.name}
                </Title>
                <div className="flex shrink-0 flex-wrap items-center justify-end gap-1.5">
                    {getWorkspaceRoleBadge(coffeeShop.myAccess?.role)}
                    {getCoffeeShopStatusBadge(coffeeShop.isActive)}
                </div>
            </div>

            <div className="flex items-center gap-2">
                <Icon name={iconNames.mapPin} size={iconSizes.small} color={iconColors.muted} className="shrink-0" />
                {trimmedAddress ? (
                    <Text textSize={textSizes.sm} className="text-muted-foreground">
                        {trimmedAddress}
                    </Text>
                ) : (
                    <Text textSize={textSizes.sm} className="text-muted-foreground/70 italic">
                        Адресу не вказано
                    </Text>
                )}
            </div>
        </>
    );
}

interface CoffeeShopCardStatsProps {
    stats: CoffeeShopStats;
    workEndDate?: string;
    isActive: boolean;
}

function CoffeeShopCardStats({ stats, workEndDate, isActive }: CoffeeShopCardStatsProps) {
    const employeesLabel = pluralizeUk(stats.activeEmployeesCount, [
        "працівник",
        "працівники",
        "працівників",
    ]);
    const workingDaysLabel = pluralizeUk(stats.workingDaysCount, [
        "день роботи",
        "дні роботи",
        "днів роботи",
    ]);
    const reportsLabel = pluralizeUk(stats.reportsCount, ["звіт", "звіти", "звітів"]);
    const lastReportText = stats.lastReportDate
        ? `Останній звіт: ${formatDateToShortDate(stats.lastReportDate)}`
        : "Звітів ще немає";

    return (
        <div className="text-muted-foreground flex flex-col gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="inline-flex items-center gap-1.5">
                    <Icon name={iconNames.users} size={iconSizes.small} color={iconColors.muted} />
                    <span>
                        {stats.activeEmployeesCount} {employeesLabel}
                    </span>
                </span>
                <span className="text-muted-foreground/50">•</span>
                <span className="inline-flex items-center gap-1.5">
                    <Icon name={iconNames.calendarDays} size={iconSizes.small} color={iconColors.muted} />
                    <span>
                        {stats.workingDaysCount} {workingDaysLabel}
                    </span>
                </span>
                <span className="text-muted-foreground/50">•</span>
                <span className="inline-flex items-center gap-1.5">
                    <Icon name={iconNames.fileText} size={iconSizes.small} color={iconColors.muted} />
                    <span>
                        {stats.reportsCount} {reportsLabel}
                    </span>
                </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5">
                    <Icon name={iconNames.clock} size={iconSizes.small} color={iconColors.muted} />
                    <span>{lastReportText}</span>
                </span>
                {!isActive && workEndDate && (
                    <span className="text-amber-500">
                        Призупинено з {formatDateToShortDate(workEndDate)}
                    </span>
                )}
            </div>
        </div>
    );
}
