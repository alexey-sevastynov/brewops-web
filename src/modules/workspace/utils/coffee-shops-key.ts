import type { CoffeeShop } from "@/modules/coffee-shop/types/coffee-shop";

export function getCoffeeShopsKey(coffeeShops: CoffeeShop[]) {
    return coffeeShops.map((coffeeShop) => coffeeShop._id).join(",");
}
