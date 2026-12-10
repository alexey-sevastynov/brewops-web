import { IconName, iconNames } from "@/shared/ui/icon/icon-name";
import { formatUah } from "@/shared/utils/currency";
import { formatDateToShortDate } from "@/shared/utils/date";
import { formatNumber } from "@/shared/utils/number";
import { CoffeeShop, CoffeeShopStats } from "@/modules/coffee-shop/types/coffee-shop";

export interface AllTimeStatCardItem {
    title: string;
    value: string;
    iconName: IconName;
    description: string;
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

export function buildAllTimeStatCards(
    coffeeShop: CoffeeShop,
    canViewProfit: boolean,
): AllTimeStatCardItem[] {
    const stats = coffeeShop.stats ?? defaultCoffeeShopStats;

    const cards: AllTimeStatCardItem[] = [
        {
            title: "Відпрацьовано днів",
            value: formatNumber(stats.workingDaysCount),
            iconName: iconNames.calendar,
            description: getWorkingDaysDescription(coffeeShop.workStartDate),
        },
        {
            title: "Звітів подано",
            value: formatNumber(stats.reportsCount),
            iconName: iconNames.fileText,
            description: getReportsDescription(stats.lastReportDate),
        },
        {
            title: "Активна команда",
            value: formatNumber(stats.activeEmployeesCount),
            iconName: iconNames.users,
            description: `З ${formatNumber(stats.totalEmployeesCount)} усього в історії`,
        },
    ];

    if (canViewProfit && stats.averageNetProfitPerShift !== null && stats.totalNetProfit !== null) {
        cards.push({
            title: "Середній чистий прибуток",
            value: formatUah(stats.averageNetProfitPerShift),
            iconName: iconNames.trendingUp,
            description: `За зміну • всього ${formatWholeUah(stats.totalNetProfit)}`,
        });
    }

    return cards;
}

function getWorkingDaysDescription(workStartDate?: string) {
    if (!isValidDate(workStartDate)) {
        return "Дату початку не вказано";
    }

    return `З ${formatDateToShortDate(workStartDate)}`;
}

function getReportsDescription(lastReportDate: string | null) {
    if (!isValidDate(lastReportDate)) {
        return "Звітів ще немає";
    }

    return `Останній: ${formatDateToShortDate(lastReportDate)}`;
}

function formatWholeUah(value: number) {
    return `${formatNumber(Math.round(value))} ₴`;
}

function isValidDate(value?: string | null) {
    if (!value) return false;

    return !Number.isNaN(new Date(value).getTime());
}
