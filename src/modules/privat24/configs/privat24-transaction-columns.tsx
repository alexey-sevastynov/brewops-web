import { ColumnDef } from "@tanstack/react-table";
import { resourceFieldTypes } from "@/shared/enums/resource-field-type";
import {
    createDateTableColumn,
    createTableColumn,
} from "@/shared/lib/react-table/column/create-table-column";
import { Badge } from "@/shared/ui/badge/Badge";
import { formatCurrency } from "@/shared/utils/currency";
import { formatDateToDateTime } from "@/shared/utils/date";
import {
    Privat24Transaction,
    Privat24TransactionDirection,
    Privat24TransactionStatus,
} from "@/modules/privat24/types/privat24";
import { privat24TransactionLabels } from "@/modules/privat24/constants/privat24-labels";

const directionConfig: Record<
    Privat24TransactionDirection,
    { label: string; bg: string; text: string; sign: string }
> = {
    incoming: {
        label: "Надходження",
        bg: "bg-green-500/10",
        text: "text-green-600 dark:text-green-400",
        sign: "+",
    },
    outgoing: {
        label: "Списання",
        bg: "bg-rose-500/10",
        text: "text-rose-600 dark:text-rose-400",
        sign: "-",
    },
};

const statusConfig: Record<Privat24TransactionStatus, { label: string; bg: string; text: string }> = {
    completed: {
        label: "Проведено",
        bg: "bg-green-500/10",
        text: "text-green-600 dark:text-green-400",
    },
    pending: {
        label: "В обробці",
        bg: "bg-amber-500/10",
        text: "text-amber-600 dark:text-amber-400",
    },
    reversed: {
        label: "Сторновано",
        bg: "bg-slate-500/10",
        text: "text-slate-600 dark:text-slate-400",
    },
    rejected: {
        label: "Відхилено",
        bg: "bg-rose-500/10",
        text: "text-rose-600 dark:text-rose-400",
    },
    unknown: {
        label: "Невідомо",
        bg: "bg-muted",
        text: "text-muted-foreground",
    },
};

export const privat24TransactionColumns: ColumnDef<Privat24Transaction>[] = [
    createDateTableColumn<Privat24Transaction>({
        accessorKey: "date",
        accessorFn: (row) => {
            if (!row.date) return null;

            const parsed = new Date(row.date);

            return Number.isNaN(parsed.getTime()) ? null : parsed;
        },
        header: privat24TransactionLabels.date,
        filterable: true,
        formatter: (value) => (value ? formatDateToDateTime(value as Date | string) : ""),
    }),
    createTableColumn<Privat24Transaction>({
        accessorKey: "direction",
        header: privat24TransactionLabels.direction,
        cell: ({ row }) => {
            const cfg = directionConfig[row.original.direction];

            return (
                <Badge color={cfg.bg} textColor={cfg.text}>
                    {cfg.label}
                </Badge>
            );
        },
        meta: {
            label: privat24TransactionLabels.direction,
            resourceFieldType: resourceFieldTypes.text,
            filterable: true,
            exportFormatter: (value) =>
                directionConfig[value as Privat24TransactionDirection]?.label ?? String(value ?? ""),
        },
    }),
    createTableColumn<Privat24Transaction>({
        accessorKey: "counterpartyName",
        header: privat24TransactionLabels.counterpartyName,
        meta: {
            label: privat24TransactionLabels.counterpartyName,
            resourceFieldType: resourceFieldTypes.text,
            filterable: true,
        },
    }),
    createTableColumn<Privat24Transaction>({
        accessorKey: "purpose",
        header: privat24TransactionLabels.purpose,
        cell: ({ row }) => (
            <div className="max-w-md truncate" title={row.original.purpose}>
                {row.original.purpose || "—"}
            </div>
        ),
        meta: {
            label: privat24TransactionLabels.purpose,
            resourceFieldType: resourceFieldTypes.text,
            filterable: true,
        },
    }),
    createTableColumn<Privat24Transaction>({
        accessorKey: "amount",
        header: () => <div className="w-full text-right">{privat24TransactionLabels.amount}</div>,
        cell: ({ row }) => {
            const cfg = directionConfig[row.original.direction];
            const formatted = formatCurrency(row.original.amount, row.original.currency || "UAH");

            return (
                <div className={`w-full text-right font-semibold whitespace-nowrap ${cfg.text}`}>
                    {cfg.sign}
                    {formatted}
                </div>
            );
        },
        meta: {
            label: privat24TransactionLabels.amount,
            resourceFieldType: resourceFieldTypes.number,
            filterable: false,
        },
    }),
    createTableColumn<Privat24Transaction>({
        accessorKey: "status",
        header: privat24TransactionLabels.status,
        cell: ({ row }) => {
            const cfg = statusConfig[row.original.status];

            return (
                <Badge color={cfg.bg} textColor={cfg.text}>
                    {cfg.label}
                </Badge>
            );
        },
        meta: {
            label: privat24TransactionLabels.status,
            resourceFieldType: resourceFieldTypes.text,
            filterable: true,
            exportFormatter: (value) =>
                statusConfig[value as Privat24TransactionStatus]?.label ?? String(value ?? ""),
        },
    }),
    createTableColumn<Privat24Transaction>({
        accessorKey: "counterpartyEdrpou",
        header: privat24TransactionLabels.counterpartyEdrpou,
        meta: {
            label: privat24TransactionLabels.counterpartyEdrpou,
            resourceFieldType: resourceFieldTypes.text,
            filterable: true,
        },
    }),
    createTableColumn<Privat24Transaction>({
        accessorKey: "counterpartyAccount",
        header: privat24TransactionLabels.counterpartyAccount,
        cell: ({ row }) => (
            <span className="font-mono text-xs whitespace-nowrap">
                {row.original.counterpartyAccount || "—"}
            </span>
        ),
        meta: {
            label: privat24TransactionLabels.counterpartyAccount,
            resourceFieldType: resourceFieldTypes.text,
            filterable: true,
        },
    }),
    createTableColumn<Privat24Transaction>({
        accessorKey: "docNumber",
        header: privat24TransactionLabels.docNumber,
        meta: {
            label: privat24TransactionLabels.docNumber,
            resourceFieldType: resourceFieldTypes.text,
            filterable: true,
        },
    }),
    createTableColumn<Privat24Transaction>({
        accessorKey: "ref",
        header: privat24TransactionLabels.ref,
        cell: ({ row }) => <span className="font-mono text-xs">{row.original.ref || "—"}</span>,
        meta: {
            label: privat24TransactionLabels.ref,
            resourceFieldType: resourceFieldTypes.text,
            filterable: true,
        },
    }),
];
