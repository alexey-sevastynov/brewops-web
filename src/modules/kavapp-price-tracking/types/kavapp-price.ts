export interface KavappPriceItem {
    itemid: string;
    type: string;
    name: string;
    groupName?: string | null;
    pack: number;
    packPrice: number;
    units: string;
    unitsName: string;
    orderid?: string;
}

export type KavappPriceCategory = "cup" | "ingredient" | "product" | "kitchen";

export type KavappPriceResponse = Record<KavappPriceCategory, KavappPriceItem[]>;

export interface KavappPriceSnapshot {
    _id: string;
    syncDate: string;
    prices: KavappPriceResponse;
    createdAt?: string;
    updatedAt?: string;
}
