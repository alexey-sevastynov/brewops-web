import { nameOf } from "@/shared/utils/name-of";
import { CoffeeShop } from "@/modules/coffee-shop/types/coffee-shop";

export const coffeeShopProps: Record<keyof CoffeeShop, string> = {
    _id: nameOf<CoffeeShop>("_id"),
    name: nameOf<CoffeeShop>("name"),
    address: nameOf<CoffeeShop>("address"),
    description: nameOf<CoffeeShop>("description"),
    isActive: nameOf<CoffeeShop>("isActive"),
    workStartDate: nameOf<CoffeeShop>("workStartDate"),
    workEndDate: nameOf<CoffeeShop>("workEndDate"),
    stats: nameOf<CoffeeShop>("stats"),
    workspaceId: nameOf<CoffeeShop>("workspaceId"),
    telegramChatId: nameOf<CoffeeShop>("telegramChatId"),
    kavappEmail: nameOf<CoffeeShop>("kavappEmail"),
    kavappPassword: nameOf<CoffeeShop>("kavappPassword"),
    kavappPointId: nameOf<CoffeeShop>("kavappPointId"),
    privat24ClientId: nameOf<CoffeeShop>("privat24ClientId"),
    privat24Token: nameOf<CoffeeShop>("privat24Token"),
    privat24Iban: nameOf<CoffeeShop>("privat24Iban"),
    hasPrivat24Integration: nameOf<CoffeeShop>("hasPrivat24Integration"),
    createdAt: nameOf<CoffeeShop>("createdAt"),
    updatedAt: nameOf<CoffeeShop>("updatedAt"),
    workspace: nameOf<CoffeeShop>("workspace"),
    myAccess: nameOf<CoffeeShop>("myAccess"),
} as const;
