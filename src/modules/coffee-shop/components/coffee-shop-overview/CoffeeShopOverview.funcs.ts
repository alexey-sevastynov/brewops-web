import { AppDispatch } from "@/store";
import { VoidFunc, VoidFuncNoParam } from "@/shared/types/getter-setter-functions";
import { executeUpdate } from "@/shared/ui/resource-table/ResourceTable.funcs";
import { formatDateToShortDate } from "@/shared/utils/date";
import { CoffeeShop } from "@/modules/coffee-shop/types/coffee-shop";
import { getCoffeeShops, updateCoffeeShop } from "@/modules/coffee-shop/model/coffee-shop-thunks";
import { Workspace } from "@/modules/workspace/types/workspace";
import { isOwnerOrAdminRole } from "@/modules/workspace/utils/guards";

interface UpdateCoffeeShopDetailsParams {
    dispatch: AppDispatch;
    workspaceId: string;
    coffeeShop: CoffeeShop;
    setIsUpdating: VoidFunc<boolean>;
    closeModal: VoidFuncNoParam;
}

export function canEditCoffeeShop(coffeeShop: CoffeeShop, workspace?: Workspace) {
    const hasShopAccess =
        !!coffeeShop.myAccess &&
        (coffeeShop.myAccess.isOwner || isOwnerOrAdminRole(coffeeShop.myAccess.role));

    const hasWorkspaceAccess =
        !!workspace && (workspace.isOwner || isOwnerOrAdminRole(workspace.role));

    return hasShopAccess || hasWorkspaceAccess;
}

export function getCoffeeShopAddress(address?: string) {
    const trimmedAddress = address?.trim();

    return trimmedAddress || null;
}

export function getCoffeeShopWorkDateLabel(coffeeShop: CoffeeShop) {
    if (!coffeeShop.isActive && isValidDate(coffeeShop.workEndDate)) {
        return `Призупинено з ${formatDateToShortDate(coffeeShop.workEndDate)}`;
    }

    if (isValidDate(coffeeShop.workStartDate)) {
        return `Працює з ${formatDateToShortDate(coffeeShop.workStartDate)}`;
    }

    return null;
}

export async function updateCoffeeShopDetails({
    dispatch,
    workspaceId,
    coffeeShop,
    setIsUpdating,
    closeModal,
}: UpdateCoffeeShopDetailsParams) {
    await executeUpdate<CoffeeShop>(coffeeShop, setIsUpdating, closeModal, async (values) => {
        await dispatch(updateCoffeeShop({ workspaceId, coffeeShop: values })).unwrap();
        await dispatch(getCoffeeShops(workspaceId));
    });
}

function isValidDate(value?: string) {
    if (!value) return false;

    return !Number.isNaN(new Date(value).getTime());
}
