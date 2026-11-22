import { KavappCategoryKey } from "@/modules/kavapp/shared/enums/kavapp-category-key";

export const kavappCategoryLabels: Record<KavappCategoryKey, string> = {
    all: "Всі",
    cup: "Посуд",
    ingredient: "Інгредієнти",
    product: "Товари",
    kitchen: "Заготівлі",
} as const;
