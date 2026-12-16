import { ColumnDef } from "@tanstack/react-table";
import { KavappInventoryItem } from "@/modules/kavapp-inventory/types/kavapp-inventory-item";
import { kavappInventoryIdentityColumns } from "@/modules/kavapp-inventory/configs/columns/kavapp-inventory-identity-columns";
import { kavappInventoryStockColumns } from "@/modules/kavapp-inventory/configs/columns/kavapp-inventory-stock-columns";
import { kavappInventoryUsageColumns } from "@/modules/kavapp-inventory/configs/columns/kavapp-inventory-usage-columns";
import { kavappInventoryPriceColumns } from "@/modules/kavapp-inventory/configs/columns/kavapp-inventory-price-columns";

export const kavappInventoryColumns: ColumnDef<KavappInventoryItem>[] = [
    ...kavappInventoryIdentityColumns,
    ...kavappInventoryStockColumns,
    ...kavappInventoryUsageColumns,
    ...kavappInventoryPriceColumns,
];
