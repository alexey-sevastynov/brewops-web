import { CoffeeShopResourcePermissions } from "@/modules/coffee-shop/types/сoffee-shop-resource-permissions";
import { Workspace } from "@/modules/workspace/types/workspace";
import { isOwnerRole } from "@/modules/workspace/utils/guards";

export function canManageCoffeeShopResource(permissions: CoffeeShopResourcePermissions) {
    return permissions.canWrite || permissions.canDelete;
}

export function canCreateCoffeeShop(workspace?: Workspace) {
    if (!workspace) return false;

    return workspace.isOwner || isOwnerRole(workspace.role);
}
