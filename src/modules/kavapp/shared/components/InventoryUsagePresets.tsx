import { cn } from "@/shared/lib/cn";
import { Card } from "@/shared/ui/card/Card";
import { Icon } from "@/shared/ui/icon/Icon";
import { iconColors } from "@/shared/ui/icon/icon-color";
import { iconNames } from "@/shared/ui/icon/icon-name";
import { iconSizes } from "@/shared/ui/icon/icon-size";
import { Text } from "@/shared/ui/typography/text/Text";
import { textPositions } from "@/shared/ui/typography/text-position";
import { textSizes } from "@/shared/ui/typography/text-size";
import { textWeights } from "@/shared/ui/typography/text-weight";
import { KavappUsageSummaryItem } from "@/modules/kavapp-inventory/types/kavapp-usage";
import { getKavappShortUnitLabel } from "@/modules/kavapp-inventory/constants/kavapp-inventory-unit-labels";
import { formatNumber } from "@/shared/utils/number";

export type UsagePresetKey = keyof KavappUsageSummaryItem["presets"];

const usagePresetOptions: { key: UsagePresetKey; label: string }[] = [
    { key: "days7", label: "За 7 днів" },
    { key: "days14", label: "За 14 днів" },
    { key: "days30", label: "За 30 днів" },
];

function normalizeUsageItemName(name: string): string {
    return name.normalize("NFKC").replace(/\s+/g, " ").trim().toLocaleLowerCase("uk-UA");
}

export function findUsageSummaryItem(
    usageItems: KavappUsageSummaryItem[],
    itemType?: string,
    name?: string,
): KavappUsageSummaryItem | undefined {
    if (!itemType || !name) return undefined;

    const normalizedName = normalizeUsageItemName(name);

    return usageItems.find(
        (item) => item.itemType === itemType && normalizeUsageItemName(item.name) === normalizedName,
    );
}

interface InventoryUsagePresetsProps {
    usageItem?: KavappUsageSummaryItem;
    unitLabel?: string;
    disabled?: boolean;
    activePresetKey?: UsagePresetKey | null;
    onSelectPreset: (value: number, presetKey: UsagePresetKey) => void;
}

function UsageSummaryHeader({
    usageItem,
    unitSuffix,
}: {
    usageItem: KavappUsageSummaryItem;
    unitSuffix: string;
}) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
                <Icon name={iconNames.trendingUp} size={iconSizes.small} className="text-amber-500" />
                <Text textSize={textSizes.sm} className="text-muted-foreground">
                    Витрата:
                </Text>
                <Text textSize={textSizes.sm} textWeight={textWeights.bold}>
                    ~{formatNumber(usageItem.perWeek, 2)}
                    {unitSuffix} / тиж.
                </Text>
            </div>

            <div className="flex items-center gap-1">
                <Text textSize={textSizes.sm} className="text-muted-foreground">
                    30 дн.:
                </Text>
                <Text textSize={textSizes.sm} textWeight={textWeights.medium}>
                    {usageItem.total30d}
                    {unitSuffix}
                </Text>
                <Text textSize={textSizes.sm} className="text-muted-foreground">
                    (~{formatNumber(usageItem.perDay, 2)}/день)
                </Text>
            </div>
        </div>
    );
}

function UsagePresetCard({
    label,
    presetValue,
    unitSuffix,
    isActive,
    disabled,
    onSelect,
}: {
    label: string;
    presetValue: number;
    unitSuffix: string;
    isActive: boolean;
    disabled: boolean;
    onSelect: () => void;
}) {
    return (
        <Card
            isActive={isActive}
            onClick={disabled ? undefined : onSelect}
            className={cn(
                "bg-background/60 hover:bg-accent px-2 py-2 shadow-none",
                isActive && "border-amber-500/70 bg-amber-500/10",
            )}
        >
            <Text
                textPosition={textPositions.center}
                textSize={textSizes.sm}
                className={
                    isActive ? "text-amber-600/90 dark:text-amber-400/90" : "text-muted-foreground"
                }
            >
                {label}
            </Text>
            <Text
                textPosition={textPositions.center}
                textSize={textSizes.sm}
                textWeight={textWeights.bold}
                className={cn("mt-0.5", isActive && "text-amber-600 dark:text-amber-400")}
            >
                {presetValue}
                {unitSuffix}
            </Text>
        </Card>
    );
}

export function InventoryUsagePresets({
    usageItem,
    unitLabel,
    disabled = false,
    activePresetKey = null,
    onSelectPreset,
}: InventoryUsagePresetsProps) {
    if (!usageItem || usageItem.total30d <= 0) {
        return null;
    }

    const shortUnit = unitLabel || getKavappShortUnitLabel(usageItem.units, usageItem.unitsName);
    const unitSuffix = shortUnit ? ` ${shortUnit}` : "";

    return (
        <Card
            className={cn(
                "bg-muted/30 space-y-2.5 p-3 shadow-none transition-opacity duration-200",
                disabled && "pointer-events-none opacity-45 select-none",
            )}
        >
            <UsageSummaryHeader usageItem={usageItem} unitSuffix={unitSuffix} />

            <div className="flex items-center gap-1.5">
                <Icon name={iconNames.sparkles} size={iconSizes.small} color={iconColors.muted} />
                <Text textSize={textSizes.sm} className="text-muted-foreground">
                    Застосувати запас:
                </Text>
            </div>

            <div className="grid grid-cols-3 gap-2">
                {usagePresetOptions.map(({ key, label }) => (
                    <UsagePresetCard
                        key={key}
                        label={label}
                        presetValue={usageItem.presets[key]}
                        unitSuffix={unitSuffix}
                        isActive={!disabled && activePresetKey === key}
                        disabled={disabled}
                        onSelect={() => onSelectPreset(usageItem.presets[key], key)}
                    />
                ))}
            </div>
        </Card>
    );
}
