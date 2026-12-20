import { describe, expect, it } from "vitest";
import {
    canEditCoffeeShop,
    getCoffeeShopAddress,
    getCoffeeShopWorkDateLabel,
} from "@/modules/coffee-shop/components/coffee-shop-overview/CoffeeShopOverview.funcs";
import { workspaceRoleKeys } from "@/modules/workspace/constants/workspace-role-keys";
import { createCoffeeShop } from "@/test/factories/coffee-shop.factory";
import { createWorkspace } from "@/test/factories/workspace.factory";

const workStartDate = new Date(2026, 0, 15, 12).toISOString();
const workEndDate = new Date(2026, 11, 1, 12).toISOString();

function createAccess(role: keyof typeof workspaceRoleKeys, isOwner = false) {
    return { role: workspaceRoleKeys[role], permissions: [], isOwner };
}

describe("canEditCoffeeShop", () => {
    it("allows coffee shop owner and admin", () => {
        expect(canEditCoffeeShop(createCoffeeShop({ myAccess: createAccess("owner", true) }))).toBe(true);
        expect(canEditCoffeeShop(createCoffeeShop({ myAccess: createAccess("admin") }))).toBe(true);
    });

    it("allows workspace owner and admin", () => {
        const coffeeShop = createCoffeeShop({ myAccess: createAccess("custom") });

        expect(canEditCoffeeShop(coffeeShop, createWorkspace({ isOwner: true }))).toBe(true);
        expect(canEditCoffeeShop(coffeeShop, createWorkspace({ role: workspaceRoleKeys.admin }))).toBe(true);
    });

    it("denies custom role without workspace access", () => {
        const coffeeShop = createCoffeeShop({ myAccess: createAccess("custom") });

        expect(canEditCoffeeShop(coffeeShop)).toBe(false);
        expect(canEditCoffeeShop(coffeeShop, createWorkspace({ role: workspaceRoleKeys.custom }))).toBe(false);
    });
});

describe("getCoffeeShopAddress", () => {
    it("returns trimmed address or null", () => {
        expect(getCoffeeShopAddress("  вул. Шевченка, 1  ")).toBe("вул. Шевченка, 1");
        expect(getCoffeeShopAddress("   ")).toBeNull();
        expect(getCoffeeShopAddress()).toBeNull();
    });
});

describe("getCoffeeShopWorkDateLabel", () => {
    it("shows pause date for inactive coffee shop with end date", () => {
        const coffeeShop = createCoffeeShop({
            isActive: false,
            workStartDate,
            workEndDate,
        });

        expect(getCoffeeShopWorkDateLabel(coffeeShop)).toBe("Призупинено з 01.12.2026");
    });

    it("shows start date for active coffee shop", () => {
        const coffeeShop = createCoffeeShop({ isActive: true, workStartDate });

        expect(getCoffeeShopWorkDateLabel(coffeeShop)).toBe("Працює з 15.01.2026");
    });

    it("returns null without valid dates", () => {
        expect(getCoffeeShopWorkDateLabel(createCoffeeShop())).toBeNull();
        expect(
            getCoffeeShopWorkDateLabel(createCoffeeShop({ isActive: false, workEndDate: "invalid" })),
        ).toBeNull();
    });
});
