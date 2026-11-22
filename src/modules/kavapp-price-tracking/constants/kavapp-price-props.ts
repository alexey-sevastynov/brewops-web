import { KavappPriceItem } from "@/modules/kavapp-price-tracking/types/kavapp-price";
import { nameOf } from "@/shared/utils/name-of";

export const kavappPriceProps: Record<keyof KavappPriceItem, string> = {
    itemid: nameOf<KavappPriceItem>("itemid"),
    type: nameOf<KavappPriceItem>("type"),
    name: nameOf<KavappPriceItem>("name"),
    groupName: nameOf<KavappPriceItem>("groupName"),
    pack: nameOf<KavappPriceItem>("pack"),
    packPrice: nameOf<KavappPriceItem>("packPrice"),
    units: nameOf<KavappPriceItem>("units"),
    unitsName: nameOf<KavappPriceItem>("unitsName"),
    orderid: nameOf<KavappPriceItem>("orderid"),
} as const;
