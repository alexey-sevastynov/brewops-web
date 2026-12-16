import { cn } from "@/shared/lib/cn";
import { Badge } from "@/shared/ui/badge/Badge";
import { Card } from "@/shared/ui/card/Card";
import { Icon } from "@/shared/ui/icon/Icon";
import { iconColors } from "@/shared/ui/icon/icon-color";
import { iconNames } from "@/shared/ui/icon/icon-name";
import { iconSizes } from "@/shared/ui/icon/icon-size";
import { Text } from "@/shared/ui/typography/text/Text";
import { textPositions } from "@/shared/ui/typography/text-position";
import { textSizes } from "@/shared/ui/typography/text-size";
import { textWeights } from "@/shared/ui/typography/text-weight";
import { formatDateToShortDateTime } from "@/shared/utils/date";
import { formatNumber } from "@/shared/utils/number";
import { KavappInventoryItem } from "@/modules/kavapp-inventory/types/kavapp-inventory-item";
import { KavappInventoryResponse } from "@/modules/kavapp-inventory/types/kavapp-inventory-response";
import { KavappInventoryCategoryKey } from "@/modules/kavapp-inventory/enums/kavapp-inventory-category-key";
import { getKavappShortUnitLabel } from "@/modules/kavapp-inventory/constants/kavapp-inventory-unit-labels";

type StockCategoryKey = Exclude<KavappInventoryCategoryKey, "all">;

function normalizeStockName(name: string): string {
    return name.normalize("NFKC").replace(/\s+/g, " ").trim().toLocaleLowerCase("uk-UA");
}

export function findInventoryStockItem(
    inventory: KavappInventoryResponse | null,
    itemType?: StockCategoryKey,
    itemId?: string,
    name?: string,
): KavappInventoryItem | undefined {
    if (!inventory || !itemType) return undefined;

    const categoryItems = inventory[itemType] ?? [];

    if (itemId) {
        const byId = categoryItems.find((item) => item.itemid === itemId || item.id === itemId);

        if (byId) return byId;
    }

    if (!name) return undefined;

    const normalizedName = normalizeStockName(name);

    return categoryItems.find((item) => normalizeStockName(item.name) === normalizedName);
}

interface InventoryCurrentStockBannerProps {
    stockItem?: KavappInventoryItem;
    unitLabel?: string;
    perDayUsage?: number;
    daysLeft?: number | null;
    updatedAt?: string | null;
    className?: string;
}

function resolveDaysLeft(daysLeft?: number | null, stockCount?: number, perDayUsage?: number) {
    if (daysLeft !== undefined) return daysLeft;

    if (!stockCount || stockCount <= 0 || !perDayUsage || perDayUsage <= 0) return null;

    return Math.round(stockCount / perDayUsage);
}

export function InventoryCurrentStockBanner({
    stockItem,
    unitLabel,
    perDayUsage,
    daysLeft,
    updatedAt,
    className,
}: InventoryCurrentStockBannerProps) {
    if (!stockItem) return null;

    const stockCount = Math.round(stockItem.itemcount);
    const shortUnit = unitLabel || getKavappShortUnitLabel(stockItem.units, stockItem.unitsName);
    const unitSuffix = shortUnit ? ` ${shortUnit}` : "";
    const resolvedDaysLeft = resolveDaysLeft(daysLeft, stockCount, perDayUsage);
    const formattedTime = updatedAt ? formatDateToShortDateTime(updatedAt) : "";

    return (
        <Card
            className={cn(
                "bg-muted/30 flex flex-wrap items-center justify-between gap-2 p-3 shadow-none",
                className,
            )}
        >
            <div className="flex flex-wrap items-center gap-2">
                <Icon name={iconNames.package} size={iconSizes.small} color={iconColors.muted} />
                <Text textSize={textSizes.sm} className="text-muted-foreground">
                    Зараз на складі:
                </Text>
                <Text textSize={textSizes.sm} textWeight={textWeights.bold}>
                    {formatNumber(stockCount)}
                    {unitSuffix}
                </Text>
                {resolvedDaysLeft !== null && (
                    <Badge color="bg-secondary" textColor="text-secondary-foreground">
                        ≈ на {resolvedDaysLeft} дн.
                    </Badge>
                )}
            </div>

            {formattedTime && (
                <Text
                    textSize={textSizes.sm}
                    textPosition={textPositions.right}
                    className="text-muted-foreground"
                >
                    станом на {formattedTime}
                </Text>
            )}
        </Card>
    );
}
