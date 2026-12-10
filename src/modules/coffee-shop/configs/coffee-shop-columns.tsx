import { ColumnDef } from "@tanstack/react-table";
import { cn } from "@/shared/lib/cn";
import { resourceFieldTypes } from "@/shared/enums/resource-field-type";
import { Badge } from "@/shared/ui/badge/Badge";
import {
    createDateTableColumn,
    createTableColumn,
} from "@/shared/lib/react-table/column/create-table-column";
import { CoffeeShop } from "@/modules/coffee-shop/types/coffee-shop";
import { coffeeShopProps } from "@/modules/coffee-shop/constants/coffee-shop-props";
import { coffeeShopLabels } from "@/modules/coffee-shop/constants/coffee-shop-labels";
import { getWorkspaceRoleBadge } from "@/modules/workspace/configs/workspace-member-columns";

export function getCoffeeShopStatusBadge(isActive: boolean) {
    return (
        <Badge
            color={isActive ? "bg-green-500/10" : "bg-amber-500/10"}
            textColor={isActive ? "text-green-500" : "text-amber-500"}
        >
            <span
                className={cn(
                    "mr-1.5 h-1.5 w-1.5 rounded-full",
                    isActive ? "bg-green-500" : "bg-amber-500",
                )}
            />
            {isActive ? "Активна" : "Роботу призупинено"}
        </Badge>
    );
}

export const coffeeShopColumns: ColumnDef<CoffeeShop>[] = [
    createTableColumn({
        accessorKey: coffeeShopProps.name,
        header: coffeeShopLabels.name,
        meta: { label: coffeeShopLabels.name, resourceFieldType: resourceFieldTypes.text, filterable: true },
    }),
    createTableColumn({
        accessorKey: coffeeShopProps.address,
        header: coffeeShopLabels.address,
        meta: {
            label: coffeeShopLabels.address,
            resourceFieldType: resourceFieldTypes.text,
            filterable: true,
        },
    }),
    createTableColumn({
        accessorKey: coffeeShopProps.isActive,
        header: "Статус",
        cell: ({ row }) => getCoffeeShopStatusBadge(row.original.isActive),
        meta: {
            label: "Статус",
            resourceFieldType: resourceFieldTypes.checkbox,
            filterable: true,
        },
    }),
    createDateTableColumn<CoffeeShop>({
        accessorKey: coffeeShopProps.workStartDate,
        accessorFn: (row) => (row.workStartDate ? new Date(row.workStartDate) : null),
        header: coffeeShopLabels.workStartDate,
        filterable: true,
    }),
    createDateTableColumn<CoffeeShop>({
        accessorKey: coffeeShopProps.workEndDate,
        accessorFn: (row) => (row.workEndDate ? new Date(row.workEndDate) : null),
        header: coffeeShopLabels.workEndDate,
        filterable: true,
    }),
    createTableColumn({
        accessorKey: coffeeShopProps.myAccess,
        header: coffeeShopLabels.myAccess,
        cell: ({ row }) => getWorkspaceRoleBadge(row.original.myAccess?.role),
        meta: {
            label: coffeeShopLabels.myAccess,
            resourceFieldType: resourceFieldTypes.text,
            filterable: true,
        },
    }),
    createTableColumn({
        accessorKey: coffeeShopProps.workspace,
        header: coffeeShopLabels.workspace,
        cell: ({ row }) => row.original.workspace?.name,
        meta: {
            label: coffeeShopLabels.workspace,
            resourceFieldType: resourceFieldTypes.text,
            filterable: true,
        },
    }),
    createDateTableColumn<CoffeeShop>({
        accessorKey: coffeeShopProps.createdAt,
        header: coffeeShopLabels.createdAt,
    }),
];
