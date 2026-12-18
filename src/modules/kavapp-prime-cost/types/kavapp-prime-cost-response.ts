import { KavappPrimeCostItem } from "@/modules/kavapp-prime-cost/types/kavapp-prime-cost-item";

export interface KavappPrimeCostResponse {
    drinks: KavappPrimeCostItem[];
    produces: KavappPrimeCostItem[];
    product: KavappPrimeCostItem[];
    kitchen: KavappPrimeCostItem[];
    syncedAt?: string | null;
    previousSyncedAt?: string | null;
}
