import { ColumnDef, ColumnFiltersState, SortingState, VisibilityState } from "@tanstack/react-table";
import { localStorageKeys } from "@/shared/enums/local-storage-key";
import { DateRange } from "@/shared/types/date-range/date-range-type";
import { isBoolean, isDate, isDateRange, isNullish, isObject, isString } from "@/shared/utils/guards";
import { parseJSON, stringifyJSON } from "@/shared/utils/json";
import { getLocalStorageItem, removeLocalStorageItem, setLocalStorageItem } from "@/shared/utils/local-storage";

export const tableStateStorageVersion = 1;

export interface TableStateSnapshot {
    version: number;
    sorting: SortingState;
    columnFilters: ColumnFiltersState;
    columnVisibility: VisibilityState;
}

export interface TableStateColumnDescriptor {
    id: string;
    canHide: boolean;
}

const tableStateSeparator = ":";

export function getTableStateColumnDescriptors<TData>(columns: ColumnDef<TData>[]) {
    return columns.map((column) => ({
        id: resolveColumnId(column),
        canHide: column.enableHiding ?? true,
    }));
}

export function getTableStateStorageKey(coffeeShopId: string | undefined, tableKey: string) {
    return [localStorageKeys.tableState, coffeeShopId ?? "global", tableKey].join(tableStateSeparator);
}

function resolveColumnId<TData>(column: ColumnDef<TData>) {
    if (column.id) return column.id;

    if ("accessorKey" in column && column.accessorKey) {
        return String(column.accessorKey).replaceAll(".", "_");
    }

    if (typeof column.header === "string") return column.header;

    return "";
}

export function readTableState(
    storageKey: string,
    columns: TableStateColumnDescriptor[],
): Partial<TableStateSnapshot> | null {
    const rawItem = getLocalStorageItem(storageKey);

    if (!isString(rawItem)) return null;

    const snapshot = parseTableStateSnapshot(rawItem);

    if (!snapshot) {
        removeLocalStorageItem(storageKey);

        return null;
    }

    return {
        sorting: validateSorting(snapshot.sorting, columns),
        columnFilters: validateColumnFilters(snapshot.columnFilters, columns),
        columnVisibility: validateColumnVisibility(snapshot.columnVisibility, columns),
    };
}

export function writeTableState(storageKey: string, snapshot: Omit<TableStateSnapshot, "version">) {
    const tableStateSnapshot: TableStateSnapshot = { version: tableStateStorageVersion, ...snapshot };

    setLocalStorageItem(storageKey, stringifyJSON(tableStateSnapshot));
}

function parseTableStateSnapshot(rawItem: string): TableStateSnapshot | null {
    try {
        const parsed = parseJSON<Partial<TableStateSnapshot>>(rawItem);

        if (!isObject(parsed) || parsed.version !== tableStateStorageVersion) return null;

        return {
            version: tableStateStorageVersion,
            sorting: Array.isArray(parsed.sorting) ? parsed.sorting : [],
            columnFilters: Array.isArray(parsed.columnFilters) ? parsed.columnFilters : [],
            columnVisibility: isObject(parsed.columnVisibility) ? parsed.columnVisibility : {},
        };
    } catch {
        return null;
    }
}

function validateSorting(
    sorting: SortingState,
    columns: TableStateColumnDescriptor[],
): SortingState {
    return sorting.filter(
        (sortItem) =>
            isObject(sortItem) &&
            isString(sortItem.id) &&
            columns.some((column) => column.id === sortItem.id) &&
            (isNullish(sortItem.desc) || isBoolean(sortItem.desc)),
    );
}

function validateColumnFilters(
    columnFilters: ColumnFiltersState,
    columns: TableStateColumnDescriptor[],
): ColumnFiltersState {
    return columnFilters.reduce<ColumnFiltersState>((validFilters, filterItem) => {
        if (!isObject(filterItem) || !isString(filterItem.id)) return validFilters;

        if (!columns.some((column) => column.id === filterItem.id)) return validFilters;

        const normalizedValue = normalizeFilterValue(filterItem.value);

        if (isNullish(normalizedValue)) return validFilters;

        validFilters.push({ id: filterItem.id, value: normalizedValue });

        return validFilters;
    }, []);
}

function validateColumnVisibility(
    columnVisibility: VisibilityState,
    columns: TableStateColumnDescriptor[],
): VisibilityState {
    const validVisibility: VisibilityState = {};

    columns.forEach((column) => {
        const value = columnVisibility[column.id];

        if (isBoolean(value)) validVisibility[column.id] = value;
    });

    return validVisibility;
}

function normalizeFilterValue(value: unknown): unknown {
    if (isString(value)) return value || undefined;

    if (isDateRange(value)) return normalizeDateRange(value);

    if (Array.isArray(value)) return value.length ? value : undefined;

    return value ?? undefined;
}

function normalizeDateRange(dateRange: DateRange): DateRange | undefined {
    const from = parseDateRangeBoundary(dateRange.from);
    const to = parseDateRangeBoundary(dateRange.to);

    if (!from && !to) return undefined;

    return { from, to };
}

function parseDateRangeBoundary(value: unknown): Date | undefined {
    if (isNullish(value) || value === "") return undefined;

    const date = isDate(value) ? value : new Date(String(value));

    return Number.isNaN(date.getTime()) ? undefined : date;
}
