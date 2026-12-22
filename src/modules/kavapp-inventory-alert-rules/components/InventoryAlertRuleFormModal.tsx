"use client";

import { useMemo, useState } from "react";
import { DefaultValues, useForm, useWatch } from "react-hook-form";
import { VoidFunc, VoidFuncNoParam } from "@/shared/types/getter-setter-functions";
import { Button } from "@/shared/ui/button/Button";
import { FormMode, formModes } from "@/shared/ui/form/form-mode";
import { useValidatedForm } from "@/shared/ui/form/use-focus-first-invalid-field";
import {
    executeModalClose,
    isEditMode,
} from "@/shared/ui/form/resource-form-modal/resourceFormModal.funcs";
import { iconNames } from "@/shared/ui/icon/icon-name";
import { ModalWindow } from "@/shared/ui/modal-window/ModalWindow";
import { KavappCatalogItem } from "@/modules/kavapp-inventory/types/kavapp-catalog-item";
import { KavappInventoryResponse } from "@/modules/kavapp-inventory/types/kavapp-inventory-response";
import { KavappUsageSummaryItem } from "@/modules/kavapp-inventory/types/kavapp-usage";
import { getKavappShortUnitLabel } from "@/modules/kavapp-inventory/constants/kavapp-inventory-unit-labels";
import {
    InventoryCurrentStockBanner,
    findInventoryStockItem,
} from "@/modules/kavapp/shared/components/InventoryCurrentStockBanner";
import {
    UsagePresetKey,
    findUsageSummaryItem,
} from "@/modules/kavapp/shared/components/InventoryUsagePresets";
import { InventoryAlertRule } from "@/modules/kavapp-inventory-alert-rules/types/inventory-alert-rule";
import { createInventoryAlertRuleCatalogOptions } from "@/modules/kavapp-inventory-alert-rules/components/inventoryAlertRuleResourceTable.funcs";
import {
    DescriptionField,
    IgnoreSwitchField,
    PositionSelectField,
    ThresholdSection,
} from "@/modules/kavapp-inventory-alert-rules/components/InventoryAlertRuleFormFields";

interface InventoryAlertRuleFormModalProps {
    formMode?: FormMode;
    defaultValues?: DefaultValues<InventoryAlertRule>;
    catalogItems: KavappCatalogItem[];
    existingRules: InventoryAlertRule[];
    usageItems: KavappUsageSummaryItem[];
    inventory: KavappInventoryResponse | null;
    inventoryUpdatedAt?: string | null;
    onSubmit: (data: InventoryAlertRule) => Promise<void>;
    onClose?: VoidFuncNoParam;
    createTitle?: string;
    editTitle?: string;
    addButtonLabel?: string;
    loading?: boolean;
    preventSwipeBack?: boolean;
}

function buildInitialFormValues(
    formMode: FormMode,
    defaultValues?: DefaultValues<InventoryAlertRule>,
): DefaultValues<InventoryAlertRule> {
    if (!defaultValues) {
        return { threshold: 0, isIgnored: false };
    }

    const selectName =
        isEditMode(formMode) && defaultValues.itemType && defaultValues.kavappItemId
            ? `${defaultValues.itemType}:${defaultValues.kavappItemId}`
            : defaultValues.name;

    return {
        ...defaultValues,
        name: selectName,
        isIgnored: Boolean(defaultValues.isIgnored),
    };
}

function resolveShortUnit(
    catalogItem?: KavappCatalogItem,
    usageItem?: KavappUsageSummaryItem,
    defaultUnit?: number,
) {
    const unitSource = catalogItem ?? usageItem;

    return getKavappShortUnitLabel(unitSource?.units ?? defaultUnit, unitSource?.unitsName);
}

function getRuleIdentity(
    catalogItems: KavappCatalogItem[],
    selectedName?: string,
    defaultValues?: DefaultValues<InventoryAlertRule>,
) {
    const catalogItem = catalogItems.find((item) => `${item.type}:${item.id}` === selectedName);

    return {
        catalogItem,
        itemType: catalogItem?.type ?? defaultValues?.itemType,
        itemId: catalogItem?.id ?? defaultValues?.kavappItemId,
        itemName: catalogItem?.name ?? defaultValues?.name,
    };
}

function resolveRuleContext(
    catalogItems: KavappCatalogItem[],
    usageItems: KavappUsageSummaryItem[],
    inventory: KavappInventoryResponse | null,
    selectedName?: string,
    defaultValues?: DefaultValues<InventoryAlertRule>,
) {
    const { catalogItem, itemType, itemId, itemName } = getRuleIdentity(
        catalogItems,
        selectedName,
        defaultValues,
    );
    const usageItem = findUsageSummaryItem(usageItems, itemType, itemName);
    const stockItem = findInventoryStockItem(inventory, itemType, itemId, itemName);

    return {
        usageItem,
        stockItem,
        shortUnit: resolveShortUnit(catalogItem, usageItem, defaultValues?.unit),
    };
}

function useThresholdPresetState(
    thresholdValue: number | undefined,
    setValue: (name: "threshold", value: number, options?: { shouldDirty?: boolean }) => void,
) {
    const [activePresetKey, setActivePresetKey] = useState<UsagePresetKey | null>(null);
    const [revertThreshold, setRevertThreshold] = useState<number | null>(null);

    const applyPreset = (value: number, presetKey: UsagePresetKey) => {
        if (revertThreshold === null) {
            setRevertThreshold(typeof thresholdValue === "number" ? thresholdValue : 0);
        }

        setActivePresetKey(presetKey);
        setValue("threshold", value, { shouldDirty: true });
    };

    const revert = () => {
        if (revertThreshold === null) return;

        setValue("threshold", revertThreshold, { shouldDirty: true });
        setRevertThreshold(null);
        setActivePresetKey(null);
    };

    const reset = () => {
        setActivePresetKey(null);
        setRevertThreshold(null);
    };

    return {
        activePresetKey,
        revertThreshold,
        clearPreset: () => setActivePresetKey(null),
        applyPreset,
        revert,
        reset,
    };
}

export function InventoryAlertRuleFormModal({
    formMode = formModes.create,
    defaultValues,
    catalogItems,
    existingRules,
    usageItems,
    inventory,
    inventoryUpdatedAt,
    onSubmit,
    onClose,
    createTitle = "Нове правило сповіщення",
    editTitle = "Редагувати правило сповіщення",
    addButtonLabel = "Додати правило",
    loading,
    preventSwipeBack = true,
}: InventoryAlertRuleFormModalProps) {
    const [internalOpen, setInternalOpen] = useState(false);
    const [hasValidationError, setHasValidationError] = useState(false);
    const isOpen = isEditMode(formMode) || internalOpen;
    const closeModal = () => {
        setHasValidationError(false);
        executeModalClose(formMode, setInternalOpen, onClose);
    };

    return (
        <>
            {!isEditMode(formMode) && (
                <Button
                    iconName={iconNames.plus}
                    text={addButtonLabel}
                    onClick={() => setInternalOpen(true)}
                />
            )}

            <ModalWindow
                open={isOpen}
                onOpenChange={(value) => {
                    if (!value) {
                        closeModal();
                    } else if (!isEditMode(formMode)) {
                        setInternalOpen(true);
                    }
                }}
                title={isEditMode(formMode) ? editTitle : createTitle}
                size="md"
                closeOnOutsideClick={false}
                preventSwipeBack={preventSwipeBack}
                hasError={hasValidationError}
            >
                {isOpen && (
                    <InventoryAlertRuleFormBody
                        formMode={formMode}
                        defaultValues={defaultValues}
                        catalogItems={catalogItems}
                        existingRules={existingRules}
                        usageItems={usageItems}
                        inventory={inventory}
                        inventoryUpdatedAt={inventoryUpdatedAt}
                        onSubmit={onSubmit}
                        onClose={closeModal}
                        loading={loading}
                        onValidationError={setHasValidationError}
                    />
                )}
            </ModalWindow>
        </>
    );
}

interface InventoryAlertRuleFormBodyProps {
    formMode: FormMode;
    defaultValues?: DefaultValues<InventoryAlertRule>;
    catalogItems: KavappCatalogItem[];
    existingRules: InventoryAlertRule[];
    usageItems: KavappUsageSummaryItem[];
    inventory: KavappInventoryResponse | null;
    inventoryUpdatedAt?: string | null;
    onSubmit: (data: InventoryAlertRule) => Promise<void>;
    onClose: VoidFuncNoParam;
    loading?: boolean;
    onValidationError?: VoidFunc<boolean>;
}

function InventoryAlertRuleFormBody({
    formMode,
    defaultValues,
    catalogItems,
    existingRules,
    usageItems,
    inventory,
    inventoryUpdatedAt,
    onSubmit,
    onClose,
    loading,
    onValidationError,
}: InventoryAlertRuleFormBodyProps) {
    const initialValues = useMemo(
        () => buildInitialFormValues(formMode, defaultValues),
        [formMode, defaultValues],
    );
    const {
        handleSubmit,
        control,
        setValue,
        setFocus,
        formState: { errors, submitCount },
    } = useForm<InventoryAlertRule>({ defaultValues: initialValues });
    const { formRef, handleValidatedSubmit } = useValidatedForm({
        handleSubmit,
        setFocus,
        errors,
        submitCount,
        onValidationError,
    });

    const selectedName = useWatch({ control, name: "name" });
    const isIgnored = useWatch({ control, name: "isIgnored" });
    const thresholdValue = useWatch({ control, name: "threshold" });
    const presetState = useThresholdPresetState(thresholdValue, setValue);

    const editingRule = isEditMode(formMode) ? (defaultValues as Partial<InventoryAlertRule>) : undefined;
    const catalogOptions = useMemo(
        () => createInventoryAlertRuleCatalogOptions(catalogItems, existingRules, editingRule),
        [catalogItems, existingRules, editingRule],
    );
    const { usageItem, stockItem, shortUnit } = useMemo(
        () => resolveRuleContext(catalogItems, usageItems, inventory, selectedName, defaultValues),
        [catalogItems, usageItems, inventory, selectedName, defaultValues],
    );

    const handleFormSubmit = async (data: InventoryAlertRule) => {
        const submitData =
            isEditMode(formMode) && defaultValues
                ? ({ ...defaultValues, ...data } as InventoryAlertRule)
                : data;

        await onSubmit(submitData);
        onClose();
    };

    return (
        <form ref={formRef} onSubmit={handleValidatedSubmit(handleFormSubmit)} className="space-y-4">
            <PositionSelectField
                control={control}
                errors={errors}
                options={catalogOptions}
                onSelectChange={presetState.reset}
            />
            <InventoryCurrentStockBanner
                stockItem={stockItem}
                unitLabel={shortUnit}
                perDayUsage={usageItem?.perDay}
                daysLeft={stockItem?.daysLeft}
                updatedAt={inventoryUpdatedAt}
            />
            <IgnoreSwitchField control={control} />
            <ThresholdSection
                control={control}
                isIgnored={Boolean(isIgnored)}
                shortUnit={shortUnit}
                usageItem={usageItem}
                activePresetKey={presetState.activePresetKey}
                revertThreshold={presetState.revertThreshold}
                thresholdValue={thresholdValue}
                onManualChange={presetState.clearPreset}
                onSelectPreset={presetState.applyPreset}
                onRevert={presetState.revert}
            />
            <DescriptionField control={control} />
            <Button text="Зберегти" type="submit" loading={loading} />
        </form>
    );
}