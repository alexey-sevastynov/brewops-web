import { KavappPriceItem } from "@/modules/kavapp-price-tracking/types/kavapp-price";

export const kavappPriceLabels: Record<keyof KavappPriceItem, string> = {
    itemid: "ID товару",
    type: "Тип",
    name: "Назва",
    groupName: "Група",
    pack: "Кількість в упаковці",
    packPrice: "Ціна за упаковку",
    units: "Одиниця",
    unitsName: "Назва одиниці",
    orderid: "ID замовлення",
} as const;
