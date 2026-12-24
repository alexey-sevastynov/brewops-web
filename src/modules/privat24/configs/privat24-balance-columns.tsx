import { ColumnDef } from "@tanstack/react-table";
import { resourceFieldTypes } from "@/shared/enums/resource-field-type";
import { createTableColumn } from "@/shared/lib/react-table/column/create-table-column";
import { Badge } from "@/shared/ui/badge/Badge";
import { formatCurrency } from "@/shared/utils/currency";
import { Privat24Balance } from "@/modules/privat24/types/privat24";
import { privat24BalanceLabels } from "@/modules/privat24/constants/privat24-labels";

export const privat24BalanceColumns: ColumnDef<Privat24Balance>[] = [
    createTableColumn<Privat24Balance>({
        accessorKey: "account",
        header: privat24BalanceLabels.account,
        cell: ({ row }) => (
            <span className="font-mono text-xs whitespace-nowrap">{row.original.account}</span>
        ),
        meta: {
            label: privat24BalanceLabels.account,
            resourceFieldType: resourceFieldTypes.text,
            filterable: true,
        },
    }),
    createTableColumn<Privat24Balance>({
        accessorKey: "name",
        header: privat24BalanceLabels.name,
        meta: {
            label: privat24BalanceLabels.name,
            resourceFieldType: resourceFieldTypes.text,
            filterable: true,
        },
    }),
    createTableColumn<Privat24Balance>({
        accessorKey: "currency",
        header: privat24BalanceLabels.currency,
        meta: {
            label: privat24BalanceLabels.currency,
            resourceFieldType: resourceFieldTypes.text,
            filterable: true,
        },
    }),
    createTableColumn<Privat24Balance>({
        accessorKey: "balanceIn",
        header: () => <div className="w-full text-right">{privat24BalanceLabels.balanceIn}</div>,
        cell: ({ row }) => (
            <div className="w-full text-right whitespace-nowrap">
                {formatCurrency(row.original.balanceIn, row.original.currency || "UAH")}
            </div>
        ),
        meta: {
            label: privat24BalanceLabels.balanceIn,
            resourceFieldType: resourceFieldTypes.number,
            filterable: false,
        },
    }),
    createTableColumn<Privat24Balance>({
        accessorKey: "turnoverCredit",
        header: () => <div className="w-full text-right">{privat24BalanceLabels.turnoverCredit}</div>,
        cell: ({ row }) => (
            <div className="w-full text-right font-medium whitespace-nowrap text-green-600 dark:text-green-400">
                +{formatCurrency(row.original.turnoverCredit, row.original.currency || "UAH")}
            </div>
        ),
        meta: {
            label: privat24BalanceLabels.turnoverCredit,
            resourceFieldType: resourceFieldTypes.number,
            filterable: false,
        },
    }),
    createTableColumn<Privat24Balance>({
        accessorKey: "turnoverDebit",
        header: () => <div className="w-full text-right">{privat24BalanceLabels.turnoverDebit}</div>,
        cell: ({ row }) => (
            <div className="w-full text-right font-medium whitespace-nowrap text-rose-600 dark:text-rose-400">
                -{formatCurrency(row.original.turnoverDebit, row.original.currency || "UAH")}
            </div>
        ),
        meta: {
            label: privat24BalanceLabels.turnoverDebit,
            resourceFieldType: resourceFieldTypes.number,
            filterable: false,
        },
    }),
    createTableColumn<Privat24Balance>({
        accessorKey: "balanceOut",
        header: () => <div className="w-full text-right">{privat24BalanceLabels.balanceOut}</div>,
        cell: ({ row }) => (
            <div className="w-full text-right font-semibold whitespace-nowrap">
                {formatCurrency(row.original.balanceOut, row.original.currency || "UAH")}
            </div>
        ),
        meta: {
            label: privat24BalanceLabels.balanceOut,
            resourceFieldType: resourceFieldTypes.number,
            filterable: false,
        },
    }),
    createTableColumn<Privat24Balance>({
        accessorKey: "isFinalBalance",
        header: privat24BalanceLabels.isFinalBalance,
        cell: ({ row }) => (
            <Badge
                color={row.original.isFinalBalance ? "bg-green-500/10" : "bg-amber-500/10"}
                textColor={
                    row.original.isFinalBalance
                        ? "text-green-600 dark:text-green-400"
                        : "text-amber-600 dark:text-amber-400"
                }
            >
                {row.original.isFinalBalance ? "Фінальний" : "Проміжний"}
            </Badge>
        ),
        meta: {
            label: privat24BalanceLabels.isFinalBalance,
            resourceFieldType: resourceFieldTypes.checkbox,
            filterable: true,
        },
    }),
    createTableColumn<Privat24Balance>({
        accessorKey: "lastMovementDate",
        header: privat24BalanceLabels.lastMovementDate,
        meta: {
            label: privat24BalanceLabels.lastMovementDate,
            resourceFieldType: resourceFieldTypes.text,
            filterable: false,
        },
    }),
];
