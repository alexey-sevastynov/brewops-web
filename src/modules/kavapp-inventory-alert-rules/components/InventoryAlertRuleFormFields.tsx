import { Control, Controller, FieldErrors } from "react-hook-form";
import { cn } from "@/shared/lib/cn";
import { Option } from "@/shared/types/ui/option";
import { VoidFuncNoParam } from "@/shared/types/getter-setter-functions";
import { resourceFieldTypes } from "@/shared/enums/resource-field-type";
import { Button } from "@/shared/ui/button/Button";
import { buttonVariantKeys } from "@/shared/ui/button/button-variant-keys";
import { iconColors } from "@/shared/ui/icon/icon-color";
import { iconNames } from "@/shared/ui/icon/icon-name";
import { MRInput } from "@/shared/ui/input/Input";
import { Select } from "@/shared/ui/select/Select";
import { Switch } from "@/shared/ui/switch/Switch";
import { Text } from "@/shared/ui/typography/text/Text";
import { textSizes } from "@/shared/ui/typography/text-size";
import { textWeights } from "@/shared/ui/typography/text-weight";
import { parseInputFieldValue } from "@/shared/ui/form/resource-form-modal/resource-form/resource-input-field/resourceInputField.funcs";
import { KavappUsageSummaryItem } from "@/modules/kavapp-inventory/types/kavapp-usage";
import {
    InventoryUsagePresets,
    UsagePresetKey,
} from "@/modules/kavapp/shared/components/InventoryUsagePresets";
import { InventoryAlertRule } from "@/modules/kavapp-inventory-alert-rules/types/inventory-alert-rule";
import { inventoryAlertRuleLabels } from "@/modules/kavapp-inventory-alert-rules/constants/inventory-alert-rule-labels";

interface PositionSelectFieldProps {
    control: Control<InventoryAlertRule>;
    errors: FieldErrors<InventoryAlertRule>;
    options: Option[];
    onSelectChange: VoidFuncNoParam;
}

export function PositionSelectField({
    control,
    errors,
    options,
    onSelectChange,
}: PositionSelectFieldProps) {
    return (
        <Controller
            name="name"
            control={control}
            rules={{
                required: `${inventoryAlertRuleLabels.name} обов'язкове поле`,
            }}
            render={({ field }) => (
                <div>
                    <Select
                        label={inventoryAlertRuleLabels.name}
                        name="name"
                        options={options}
                        value={field.value}
                        onValueChange={(value) => {
                            field.onChange(value);
                            onSelectChange();
                        }}
                        className={errors.name ? "border-destructive" : undefined}
                    />
                    {errors.name?.message && (
                        <Text textSize={textSizes.sm} className="text-destructive mt-1">
                            {errors.name.message}
                        </Text>
                    )}
                </div>
            )}
        />
    );
}

export function IgnoreSwitchField({ control }: { control: Control<InventoryAlertRule> }) {
    return (
        <Controller
            name="isIgnored"
            control={control}
            render={({ field }) => (
                <label className="flex cursor-pointer items-center gap-2.5 select-none">
                    <Switch checked={Boolean(field.value)} onCheckedChange={field.onChange} />
                    <Text textSize={textSizes.sm} textWeight={textWeights.medium}>
                        {inventoryAlertRuleLabels.isIgnored}
                    </Text>
                    {field.value && (
                        <Text textSize={textSizes.sm} className="text-muted-foreground">
                            (сповіщення вимкнено)
                        </Text>
                    )}
                </label>
            )}
        />
    );
}

interface ThresholdSectionProps {
    control: Control<InventoryAlertRule>;
    isIgnored: boolean;
    shortUnit: string;
    usageItem?: KavappUsageSummaryItem;
    activePresetKey: UsagePresetKey | null;
    revertThreshold: number | null;
    thresholdValue?: number;
    onManualChange: VoidFuncNoParam;
    onSelectPreset: (value: number, presetKey: UsagePresetKey) => void;
    onRevert: VoidFuncNoParam;
}

export function ThresholdSection({
    control,
    isIgnored,
    shortUnit,
    usageItem,
    activePresetKey,
    revertThreshold,
    thresholdValue,
    onManualChange,
    onSelectPreset,
    onRevert,
}: ThresholdSectionProps) {
    const canRevert =
        !isIgnored &&
        revertThreshold !== null &&
        typeof thresholdValue === "number" &&
        thresholdValue !== revertThreshold;

    return (
        <div className="space-y-2.5">
            {canRevert && (
                <div className="flex justify-end">
                    <Button
                        type="button"
                        variant={buttonVariantKeys.link}
                        iconName={iconNames.rotateCcw}
                        iconColor={iconColors.muted}
                        text={`Повернути (${revertThreshold})`}
                        onClick={onRevert}
                        className="text-muted-foreground hover:text-foreground h-auto px-0 py-0 text-xs"
                    />
                </div>
            )}

            <Controller
                name="threshold"
                control={control}
                render={({ field }) => (
                    <div className={cn("relative", isIgnored && "opacity-45")}>
                        <MRInput
                            label={inventoryAlertRuleLabels.threshold}
                            name="threshold"
                            type={resourceFieldTypes.number}
                            disabled={isIgnored}
                            value={field.value ?? ""}
                            className={shortUnit ? "pr-14" : undefined}
                            onChange={(e) => {
                                onManualChange();
                                field.onChange(
                                    parseInputFieldValue(resourceFieldTypes.number, e.target.value),
                                );
                            }}
                        />
                        {shortUnit && (
                            <Text
                                textSize={textSizes.sm}
                                className={cn(
                                    "text-muted-foreground pointer-events-none",
                                    "absolute top-1/2 right-4 -translate-y-1/2",
                                )}
                            >
                                {shortUnit}
                            </Text>
                        )}
                    </div>
                )}
            />

            <InventoryUsagePresets
                usageItem={usageItem}
                unitLabel={shortUnit}
                disabled={isIgnored}
                activePresetKey={activePresetKey}
                onSelectPreset={onSelectPreset}
            />
        </div>
    );
}

export function DescriptionField({ control }: { control: Control<InventoryAlertRule> }) {
    return (
        <Controller
            name="description"
            control={control}
            render={({ field }) => (
                <MRInput
                    label={inventoryAlertRuleLabels.description}
                    type={resourceFieldTypes.text}
                    value={field.value ?? ""}
                    onChange={(e) =>
                        field.onChange(parseInputFieldValue(resourceFieldTypes.text, e.target.value))
                    }
                />
            )}
        />
    );
}
