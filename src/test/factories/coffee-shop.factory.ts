import type { CoffeeShop } from "@/modules/coffee-shop/types/coffee-shop";

export function createCoffeeShop(overrides: Partial<CoffeeShop> = {}): CoffeeShop {
    return {
        _id: "coffee-shop-1",
        name: "Кав'ярня",
        workspaceId: "workspace-1",
        isActive: true,
        ...overrides,
    };
}
