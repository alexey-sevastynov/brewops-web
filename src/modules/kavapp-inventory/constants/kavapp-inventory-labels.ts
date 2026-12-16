import { KavappInventoryItem } from "@/modules/kavapp-inventory/types/kavapp-inventory-item";

type KavappInventoryItemLabels = Record<keyof KavappInventoryItem, string>;

export const kavappInventoryLabels: KavappInventoryItemLabels = {
    article: "Артикул",
    manufacturer: "Виробник",
    name: "Назва",
    type: "Тип",
    itemcount: "Кількість",
    units: "Одиниця вимірювання",
    itemPrice: "Ціна собівартості",
    itemsCost: "Сума собівартості",
    id: "Id",
    itemid: "Id товару",
    unitsName: "Назва одиниць",
    orderid: "Id замовлення",
    salePrice: "Ціна реалізації",
    saleCost: "Сума реалізації",
    pack: "Кількість в упаковці",
    packPrice: "Ціна за упаковку",
    groupName: "Група",
    usage: "Витрата",
    daysLeft: "Запас, днів",
} as const;

export const kavappInventoryUsageLabels = {
    used7d: "Витрата за 7 днів",
    used14d: "Витрата за 14 днів",
    used30d: "Витрата за 30 днів",
} as const;
