import { nameOf } from "@/shared/utils/name-of";
import { KavappPrimeCostItem } from "@/modules/kavapp-prime-cost/types/kavapp-prime-cost-item";

export const kavappPrimeCostTableKey = "kavapp-prime-cost";

export const kavappPrimeCostProps: Record<keyof KavappPrimeCostItem, string> = {
    id: nameOf<KavappPrimeCostItem>("id"),
    article: nameOf<KavappPrimeCostItem>("article"),
    manufacturer: nameOf<KavappPrimeCostItem>("manufacturer"),
    name: nameOf<KavappPrimeCostItem>("name"),
    price: nameOf<KavappPrimeCostItem>("price"),
    cost: nameOf<KavappPrimeCostItem>("cost"),
    diff: nameOf<KavappPrimeCostItem>("diff"),
    profit: nameOf<KavappPrimeCostItem>("profit"),
    profitPercent: nameOf<KavappPrimeCostItem>("profitPercent"),
    costDelta: nameOf<KavappPrimeCostItem>("costDelta"),
    costDeltaPercent: nameOf<KavappPrimeCostItem>("costDeltaPercent"),
    marginDelta: nameOf<KavappPrimeCostItem>("marginDelta"),
} as const;
