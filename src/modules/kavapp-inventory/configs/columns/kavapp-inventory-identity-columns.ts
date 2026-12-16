import { ColumnDef } from "@tanstack/react-table";
import { resourceFieldTypes } from "@/shared/enums/resource-field-type";
import { createTableColumn } from "@/shared/lib/react-table/column/create-table-column";
import { KavappInventoryItem } from "@/modules/kavapp-inventory/types/kavapp-inventory-item";
import { kavappInventoryProps } from "@/modules/kavapp-inventory/constants/kavapp-inventory-props";
import { kavappInventoryLabels } from "@/modules/kavapp-inventory/constants/kavapp-inventory-labels";

export const kavappInventoryIdentityColumns: ColumnDef<KavappInventoryItem>[] = [
    createTableColumn<KavappInventoryItem>({
        accessorKey: kavappInventoryProps.name,
        header: kavappInventoryLabels.name,
        meta: {
            label: kavappInventoryLabels.name,
            resourceFieldType: resourceFieldTypes.text,
            filterable: true,
        },
    }),
];
