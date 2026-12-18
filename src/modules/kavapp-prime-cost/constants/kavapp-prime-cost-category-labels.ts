import { KavappPrimeCostCategoryKey } from "@/modules/kavapp-prime-cost/enums/kavapp-prime-cost-category-key";

export const kavappPrimeCostCategoryLabels: Record<KavappPrimeCostCategoryKey, string> = {
    all: "Всі",
    drinks: "Напої",
    produces: "Тех карти",
    product: "Товари",
    kitchen: "Заготівлі",
} as const;
