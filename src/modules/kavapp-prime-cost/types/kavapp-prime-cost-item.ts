export interface KavappPrimeCostItem {
    id?: string;
    article: string;
    manufacturer: string;
    name: string;
    price: number;
    cost: number;
    diff: number;
    profit: number;
    profitPercent: number;
    costDelta: number | null;
    costDeltaPercent: number | null;
    marginDelta: number | null;
}
