import { describe, expect, it } from "vitest";
import { workspaceRoleKeys } from "@/modules/workspace/constants/workspace-role-keys";
import { canCreateCoffeeShop, canManageCoffeeShopResource } from "@/modules/coffee-shop/utils/coffee-shop-permissions";
import { createWorkspace } from "@/test/factories/workspace.factory";

const emptyPermissions = {
    canRead: true,
    canWrite: false,
    canDelete: false,
    isOwnerOrAdmin: false,
};

describe("canManageCoffeeShopResource", () => {
    it("returns true when user can write or delete", () => {
        expect(canManageCoffeeShopResource({ ...emptyPermissions, canWrite: true })).toBe(true);
        expect(canManageCoffeeShopResource({ ...emptyPermissions, canDelete: true })).toBe(true);
    });

    it("returns false when user can only read", () => {
        expect(canManageCoffeeShopResource(emptyPermissions)).toBe(false);
    });
});

describe("canCreateCoffeeShop", () => {
    it("returns false without workspace", () => {
        expect(canCreateCoffeeShop()).toBe(false);
    });

    it("returns true for workspace owner", () => {
        expect(canCreateCoffeeShop(createWorkspace({ isOwner: true }))).toBe(true);
        expect(canCreateCoffeeShop(createWorkspace({ role: workspaceRoleKeys.owner }))).toBe(true);
    });

    it("returns false for admin and custom roles", () => {
        expect(canCreateCoffeeShop(createWorkspace({ role: workspaceRoleKeys.admin }))).toBe(false);
        expect(canCreateCoffeeShop(createWorkspace({ role: workspaceRoleKeys.custom }))).toBe(false);
    });
});
