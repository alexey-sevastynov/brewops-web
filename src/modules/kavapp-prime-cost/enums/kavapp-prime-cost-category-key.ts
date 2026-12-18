export const kavappPrimeCostCategoryKeys = {
    all: "all",
    drinks: "drinks",
    produces: "produces",
    product: "product",
    kitchen: "kitchen",
} as const;

export type KavappPrimeCostCategoryKey = (typeof kavappPrimeCostCategoryKeys)[keyof typeof kavappPrimeCostCategoryKeys];

export type KavappPrimeCostCategory = Exclude<KavappPrimeCostCategoryKey, "all">;

export const kavappPrimeCostCategoryKeysList = Object.values(kavappPrimeCostCategoryKeys);
