import { KavappInventoryItem } from "@/modules/kavapp-inventory/types/kavapp-inventory-item";
import { KavappUsageSummaryItem } from "@/modules/kavapp-inventory/types/kavapp-usage";

export interface KavappInventoryResponse {
    cup: KavappInventoryItem[];
    ingredient: KavappInventoryItem[];
    product: KavappInventoryItem[];
    kitchen: KavappInventoryItem[];
    syncedAt?: string | null;
}

export interface KavappInventorySnapshot {
    _id: string;
    syncDate: string;
    inventorySyncedAt?: string | null;
    pricesSyncedAt?: string | null;
    cup: KavappInventoryItem[];
    ingredient: KavappInventoryItem[];
    product: KavappInventoryItem[];
    kitchen: KavappInventoryItem[];
    usage?: KavappUsageSummaryItem[];
    createdAt?: string;
    updatedAt?: string;
}
