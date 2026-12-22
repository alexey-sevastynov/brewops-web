// TODO : Remove max-lines-per-function eslint-disable when the component is refactored into smaller components
/* eslint-disable max-lines-per-function */
/* eslint-disable complexity */
import { useMemo } from "react";
import { FieldValues, DefaultValues } from "react-hook-form";
import {
    ColumnDef,
    useReactTable,
    getCoreRowModel,
    getSortedRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
} from "@tanstack/react-table";
import { useResourceTable } from "@/shared/lib/react-table/use-resource-table";
import {
    useTableStatePersistence,
    useTableStateStorageKey,
} from "@/shared/lib/react-table/use-table-state-persistence";
import { getTableStateColumnDescriptors } from "@/shared/lib/react-table/table-state-persistence";
import { Title } from "@/shared/ui/typography/title/Title";
import { TableToolbox } from "@/shared/ui/table-toolbox/TableToolbox";
import { Table } from "@/shared/ui/table/Table";
import { TablePager } from "@/shared/ui/table-pager/TablePager";
import { createTableConfig } from "@/shared/lib/react-table/table-config";
import { ResourceFormModal } from "@/shared/ui/form/resource-form-modal/ResourceFormModal";
import { DeleteConfirmModal } from "@/shared/ui/modal-window/delete-confirm-modal/DeleteConfirmModal";
import { FormMode, formModes } from "@/shared/ui/form/form-mode";
import { ResourceField } from "@/shared/types/resource-field";
import { textPositions } from "@/shared/ui/typography/text-position";
import {
    executeCreate,
    executeDelete,
    executeUpdate,
    getResourceTableColumns,
} from "@/shared/ui/resource-table/ResourceTable.funcs";
import { defaultTablePageSize } from "@/shared/lib/react-table/constants";
import { TableExportFormat } from "@/shared/lib/react-table/export/table-export-format";
import { isNotNullish } from "@/shared/utils/guards";

interface ResourceTableFormModalProps<T extends FieldValues> {
    formMode: FormMode;
    defaultValues?: DefaultValues<T>;
    onSubmit: (data: T) => Promise<void>;
    onClose?: () => void;
    loading: boolean;
}

export type CreateActionsColumn<T> = (
    onDelete: (id: string) => void,
    onEdit: (item: T) => void,
) => ColumnDef<T>;

interface ResourceTableProps<T extends FieldValues> {
    title: string;
    data: T[];
    isLoading?: boolean;
    columns: ColumnDef<T>[];
    formFields?: ResourceField<T>[];
    renderFormModal?: (props: ResourceTableFormModalProps<T>) => React.ReactNode;
    defaultValues?: DefaultValues<T>;
    addButtonLabel?: string;
    createTitle?: string;
    editTitle?: string;
    deleteConfirmDescription?: string;
    onCreate?: (data: T) => Promise<void>;
    onUpdate?: (data: T) => Promise<void>;
    onDelete?: (id: string) => Promise<void>;
    createActionsColumn?: CreateActionsColumn<T>;
    exportConfig?: {
        fileName: string;
        sheetName: string;
    };
    aiAnalysisProfile?: string;
    coffeeShopId?: string;
    tableKey?: string;
    stickyHeader?: boolean;
    children?: React.ReactNode;
    showPagination?: boolean;
    showExport?: boolean;
    showAiAnalysis?: boolean;
    exportFormats?: TableExportFormat[];
    showFilters?: boolean;
    showColumnVisibility?: boolean;
    preventSwipeBack?: boolean;
}

export function ResourceTable<T extends FieldValues>({
    title,
    data,
    isLoading,
    columns: baseColumns,
    formFields,
    renderFormModal,
    defaultValues,
    addButtonLabel,
    createTitle,
    editTitle,
    deleteConfirmDescription = "Ви дійсно хочете видалити цей запис?",
    onCreate,
    onUpdate,
    onDelete,
    createActionsColumn,
    exportConfig,
    aiAnalysisProfile,
    coffeeShopId,
    tableKey,
    stickyHeader = false,
    children,
    showPagination = true,
    showExport = true,
    showAiAnalysis = true,
    exportFormats,
    showFilters = true,
    showColumnVisibility = true,
    preventSwipeBack = true,
}: ResourceTableProps<T>) {
    const resourceTable = useResourceTable<T>();
    const { setDeletingItemId, setIsDeleteModalOpen, setEditingItem } = resourceTable.crud;

    const columns = useMemo(() => {
        return getResourceTableColumns<T>({
            baseColumns,
            createActionsColumn,
            onDelete: (id: string) => {
                setDeletingItemId(id);
                setIsDeleteModalOpen(true);
            },
            onEdit: (item: T) => setEditingItem(item),
        });
    }, [baseColumns, createActionsColumn, setDeletingItemId, setIsDeleteModalOpen, setEditingItem]);

    const persistableColumns = useMemo(() => getTableStateColumnDescriptors(columns), [columns]);
    const storageKey = useTableStateStorageKey(coffeeShopId, tableKey ?? exportConfig?.fileName);

    useTableStatePersistence({
        storageKey,
        columns: persistableColumns,
        tableState: resourceTable.tableViewState,
        onHydrate: resourceTable.setTableViewState,
        enabled: showFilters || showColumnVisibility,
    });

    const hasCreateHandler = isNotNullish(onCreate);
    const hasDeleteHandler = isNotNullish(onDelete);
    const hasUpdateHandler = isNotNullish(onUpdate);
    const hasEditingItem = isNotNullish(resourceTable.crud.editingItem);

    const exportFileName = exportConfig?.fileName;
    const exportSheetName = exportConfig?.sheetName;

    const tableMeta = useMemo(
        () => ({
            exportFileName: exportFileName ?? "table-export",
            exportSheetName: exportSheetName ?? title,
            tableTitle: title,
            aiAnalysisProfile,
            coffeeShopId,
        }),
        [exportFileName, exportSheetName, title, aiAnalysisProfile, coffeeShopId],
    );

    const reactTable = useReactTable({
        data,
        columns,
        state: resourceTable.tableState,
        onSortingChange: resourceTable.setSorting,
        onColumnFiltersChange: resourceTable.setColumnFilters,
        onColumnVisibilityChange: resourceTable.setColumnVisibility,
        onPaginationChange: resourceTable.setPagination,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        enableSorting: true,
        enableColumnResizing: true,
        columnResizeMode: "onChange",
        meta: tableMeta,
    });

    return (
        <div className="w-full">
            <Title textPosition={textPositions.left}>{title}</Title>
            <TableToolbox
                reactTable={reactTable}
                showExport={showExport}
                showAiAnalysis={showAiAnalysis}
                exportFormats={exportFormats}
                showFilters={showFilters}
                showColumnVisibility={showColumnVisibility}
            >
                {children}
                {hasCreateHandler &&
                    (renderFormModal ? (
                        renderFormModal({
                            formMode: formModes.create,
                            defaultValues,
                            onSubmit: (values) =>
                                executeCreate<T>(values, resourceTable.crud.setIsCreating, onCreate),
                            loading: resourceTable.crud.isCreating,
                        })
                    ) : formFields ? (
                        <ResourceFormModal<T>
                            fields={formFields}
                            onSubmit={(values) =>
                                executeCreate<T>(values, resourceTable.crud.setIsCreating, onCreate)
                            }
                            formMode={formModes.create}
                            addButtonLabel={addButtonLabel}
                            createTitle={createTitle}
                            defaultValues={defaultValues}
                            loading={resourceTable.crud.isCreating}
                            preventSwipeBack={preventSwipeBack}
                        />
                    ) : null)}
            </TableToolbox>
            {hasDeleteHandler && (
                <DeleteConfirmModal
                    open={resourceTable.crud.isDeleteModalOpen}
                    onOpenChange={(open) => {
                        resourceTable.crud.setIsDeleteModalOpen(open);

                        if (!open) {
                            resourceTable.crud.setDeletingItemId(null);
                        }
                    }}
                    onConfirm={() =>
                        executeDelete(
                            resourceTable.crud.deletingItemId,
                            resourceTable.crud.setIsDeleting,
                            () => resourceTable.crud.setIsDeleteModalOpen(false),
                            () => resourceTable.crud.setDeletingItemId(null),
                            onDelete,
                        )
                    }
                    description={deleteConfirmDescription}
                    loading={resourceTable.crud.isDeleting}
                    preventSwipeBack={preventSwipeBack}
                />
            )}
            {hasUpdateHandler &&
                hasEditingItem &&
                (renderFormModal ? (
                    renderFormModal({
                        formMode: formModes.edit,
                        defaultValues: resourceTable.crud.editingItem as DefaultValues<T>,
                        onSubmit: (values) =>
                            executeUpdate<T>(
                                values,
                                resourceTable.crud.setIsUpdating,
                                () => resourceTable.crud.setEditingItem(null),
                                onUpdate,
                            ),
                        onClose: () => resourceTable.crud.setEditingItem(null),
                        loading: resourceTable.crud.isUpdating,
                    })
                ) : formFields ? (
                    <ResourceFormModal<T>
                        fields={formFields}
                        onSubmit={(values) =>
                            executeUpdate<T>(
                                values,
                                resourceTable.crud.setIsUpdating,
                                () => resourceTable.crud.setEditingItem(null),
                                onUpdate,
                            )
                        }
                        formMode={formModes.edit}
                        onClose={() => resourceTable.crud.setEditingItem(null)}
                        editTitle={editTitle}
                        defaultValues={resourceTable.crud.editingItem as DefaultValues<T>}
                        loading={resourceTable.crud.isUpdating}
                        preventSwipeBack={preventSwipeBack}
                    />
                ) : null)}
            <Table
                config={createTableConfig({
                    reactTable: reactTable,
                    isLoading: isLoading ?? false,
                    noDataMessage: "Немає даних для відображення",
                    stickyHeader,
                    preventSwipeBack,
                })}
            />
            {showPagination && (
                <TablePager
                    currentPage={reactTable.getState().pagination.pageIndex + 1}
                    pageSize={reactTable.getState().pagination.pageSize}
                    totalRows={reactTable.getFilteredRowModel().rows.length}
                    pageCount={reactTable.getPageCount()}
                    canNext={reactTable.getCanNextPage()}
                    canPrevious={reactTable.getCanPreviousPage()}
                    pageSizeOptions={[defaultTablePageSize, 50, 100]}
                    onPageChange={(page) => reactTable.setPageIndex(page - 1)}
                    onPageSizeChange={(size) => reactTable.setPageSize(size)}
                />
            )}
        </div>
    );
}
