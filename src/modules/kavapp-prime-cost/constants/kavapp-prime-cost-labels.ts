import { KavappPrimeCostItem } from "@/modules/kavapp-prime-cost/types/kavapp-prime-cost-item";

type KavappPrimeCostItemLabels = Record<keyof KavappPrimeCostItem, string>;

export const kavappPrimeCostLabels: KavappPrimeCostItemLabels = {
    id: "Id",
    article: "Артикул",
    manufacturer: "Виробник",
    name: "Назва",
    price: "Ціна реалізації",
    cost: "Собівартість",
    diff: "Різниця",
    profit: "Прибуток",
    profitPercent: "Прибутковість, %",
    costDelta: "Зміна собівартості",
    costDeltaPercent: "Зміна собівартості, %",
    marginDelta: "Зміна маржі",
} as const;

export const kavappPrimeCostMessages = {
    noData: "Немає даних для відображення",
    syncAction: "Синхронізувати собівартість",
    syncFailed: "Помилка синхронізації собівартості",
    syncSuccess: "Собівартість синхронізовано",
    syncing: "Синхронізація…",
    notSynced: "Дані ще не синхронізовано",
    lastSync: (date: string) => `Остання синхронізація: ${date}`,
    comparedTo: (date: string) => `порівняно з ${date}`,
    deltaHint: "Порівняно з попередньою синхронізацією",
    planRestricted: "Собівартість позицій із системи Kavapp доступна на тарифах PRO та BUSINESS.",
} as const;
