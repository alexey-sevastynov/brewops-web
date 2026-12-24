import { resourceFieldTypes } from "@/shared/enums/resource-field-type";
import { ResourceField } from "@/shared/types/resource-field";
import { getYearWithOffset } from "@/shared/utils/date";
import { CoffeeShop } from "@/modules/coffee-shop/types/coffee-shop";
import { coffeeShopProps } from "@/modules/coffee-shop/constants/coffee-shop-props";
import { coffeeShopLabels } from "@/modules/coffee-shop/constants/coffee-shop-labels";
import { worspacePlanNames } from "@/modules/workspace/constants/workspace-plan-names";

const minCoffeeShopWorkYear = 2015;

export function getCoffeeShopFormFields(isFreePlan = false): ResourceField<CoffeeShop>[] {
    const proNotice = isFreePlan ? ` (${worspacePlanNames.pro})` : "";
    const proPlaceholder = isFreePlan
        ? `Доступно на тарифі ${worspacePlanNames.pro} / ${worspacePlanNames.business}`
        : undefined;

    return [
        {
            name: coffeeShopProps.name as keyof CoffeeShop,
            label: coffeeShopLabels.name,
            type: resourceFieldTypes.text,
            required: true,
        },
        {
            name: coffeeShopProps.address as keyof CoffeeShop,
            label: coffeeShopLabels.address,
            type: resourceFieldTypes.text,
        },
        {
            name: coffeeShopProps.description as keyof CoffeeShop,
            label: coffeeShopLabels.description,
            type: resourceFieldTypes.text,
        },
        {
            name: coffeeShopProps.workStartDate as keyof CoffeeShop,
            label: coffeeShopLabels.workStartDate,
            type: resourceFieldTypes.date,
            fromYear: minCoffeeShopWorkYear,
            toYear: getYearWithOffset(1),
        },
        {
            name: coffeeShopProps.workEndDate as keyof CoffeeShop,
            label: coffeeShopLabels.workEndDate,
            type: resourceFieldTypes.date,
            fromYear: minCoffeeShopWorkYear,
            toYear: getYearWithOffset(1),
        },
        {
            name: coffeeShopProps.isActive as keyof CoffeeShop,
            label: coffeeShopLabels.isActive,
            type: resourceFieldTypes.checkbox,
        },
        {
            name: coffeeShopProps.telegramChatId as keyof CoffeeShop,
            label: `${coffeeShopLabels.telegramChatId}${proNotice}`,
            type: resourceFieldTypes.text,
            disabled: isFreePlan,
            placeholder: proPlaceholder ?? "Наприклад, -1001234567890",
        },
        {
            name: coffeeShopProps.kavappEmail as keyof CoffeeShop,
            label: `${coffeeShopLabels.kavappEmail}${proNotice}`,
            type: resourceFieldTypes.text,
            disabled: isFreePlan,
            placeholder: proPlaceholder ?? "email@example.com",
        },
        {
            name: coffeeShopProps.kavappPassword as keyof CoffeeShop,
            label: `${coffeeShopLabels.kavappPassword}${proNotice}`,
            type: resourceFieldTypes.password,
            disabled: isFreePlan,
            placeholder: proPlaceholder ?? "Новий пароль (залиште порожнім, щоб не змінювати)",
            writeOnly: true,
        },
        {
            name: coffeeShopProps.kavappPointId as keyof CoffeeShop,
            label: `${coffeeShopLabels.kavappPointId}${proNotice}`,
            type: resourceFieldTypes.text,
            disabled: isFreePlan,
            placeholder: proPlaceholder ?? "Наприклад, 123",
        },
        ...getPrivat24FormFields(),
    ];
}

function getPrivat24FormFields(): ResourceField<CoffeeShop>[] {
    return [
        {
            name: coffeeShopProps.privat24ClientId as keyof CoffeeShop,
            label: coffeeShopLabels.privat24ClientId,
            type: resourceFieldTypes.password,
            placeholder: "Новий Client ID (залиште порожнім, щоб не змінювати)",
            writeOnly: true,
        },
        {
            name: coffeeShopProps.privat24Token as keyof CoffeeShop,
            label: coffeeShopLabels.privat24Token,
            type: resourceFieldTypes.password,
            placeholder: "Новий Token (залиште порожнім, щоб не змінювати)",
            writeOnly: true,
        },
        {
            name: coffeeShopProps.privat24Iban as keyof CoffeeShop,
            label: coffeeShopLabels.privat24Iban,
            type: resourceFieldTypes.text,
            placeholder: "UA213052990000026007233566001",
        },
    ];
}

export const coffeeShopFormFields = getCoffeeShopFormFields();
