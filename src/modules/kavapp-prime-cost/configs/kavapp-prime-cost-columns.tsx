import { ColumnDef } from "@tanstack/react-table";
import { KavappPrimeCostItem } from "@/modules/kavapp-prime-cost/types/kavapp-prime-cost-item";
import { kavappPrimeCostIdentityColumns } from "@/modules/kavapp-prime-cost/configs/columns/kavapp-prime-cost-identity-columns";
import { kavappPrimeCostPriceColumns } from "@/modules/kavapp-prime-cost/configs/columns/kavapp-prime-cost-price-columns";
import { kavappPrimeCostDeltaColumns } from "@/modules/kavapp-prime-cost/configs/columns/kavapp-prime-cost-delta-columns";

export const kavappPrimeCostColumns: ColumnDef<KavappPrimeCostItem>[] = [
    ...kavappPrimeCostIdentityColumns,
    ...kavappPrimeCostPriceColumns,
    ...kavappPrimeCostDeltaColumns,
];
