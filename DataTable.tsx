"use client";

import React from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  Row,
  RowData,
  SortingState,
  Table as TableData,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table";

interface UseReactTableOption<TData extends RowData> {
  getRowId?: (originalRow: TData, index: number, parent?: Row<TData>) => string;
}

export function useDataTable<TData, TCols extends ColumnDef<TData>[]>(
  initialData: TData[],
  columns: TCols,
  options?: UseReactTableOption<TData>,
) {
  const [data, setData] = React.useState(() => initialData);
  const [rowSelection, setRowSelection] = React.useState({});
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize: 10,
  });

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnVisibility,
      rowSelection,
      columnFilters,
      pagination,
    },
    getRowId: options?.getRowId,
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
  });

  return {
    table,
  };
}

interface DataTableProps<TData> {
  table: TableData<TData>;
}

export function DataTable<TData>({ table }: DataTableProps<TData>) {
  // <table className="min-w-full bg-white border border-gray-200 rounded-lg">
  return (
    // table-auto min-w-max
    <table className="w-full bg-white border border-gray-200 rounded-lg">
      <thead className="bg-[#F8FAFB]">
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => {
              return (
                <th
                  className="text-left py-2 px-4 border-b border-[#ECEFF3]"
                  key={header.id}
                  colSpan={header.colSpan}
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </th>
              );
            })}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows?.length ? (
          table
            .getRowModel()
            .rows.map((row) => <TableRow key={row.id} row={row} />)
        ) : (
          <tr>
            <td
              colSpan={table.getRowModel().rows?.length}
              className="h-24 text-center"
            >
              No results.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

export interface ColumnMetaWithCellStyle {
  cellStyle?: React.CSSProperties;
}

function TableRow<T>({ row }: { row: Row<T> }) {
  return (
    <tr data-state={row.getIsSelected() && "selected"}>
      {row.getVisibleCells().map(({ id, column, getContext }) => (
        <td
          key={id}
          style={(column.columnDef.meta as ColumnMetaWithCellStyle)?.cellStyle}
          className="py-2 px-4 border-b border-[#ECEFF3]"
        >
          {flexRender(column.columnDef.cell, getContext())}
        </td>
      ))}
    </tr>
  );
}
