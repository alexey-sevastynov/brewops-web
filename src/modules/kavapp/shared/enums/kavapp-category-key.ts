export const kavappCategoryKeys = {
    all: "all",
    cup: "cup",
    ingredient: "ingredient",
    product: "product",
    kitchen: "kitchen",
} as const;

export type KavappCategoryKey = (typeof kavappCategoryKeys)[keyof typeof kavappCategoryKeys];

export const kavappCategoryKeysList = Object.values(kavappCategoryKeys);
