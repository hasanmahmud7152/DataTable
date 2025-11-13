"use client";

import { createColumnHelper } from "@tanstack/react-table";
import { ColumnMetaWithCellStyle, DataTable, useDataTable } from "./DataTable";

const data = [
  { id: 1, name: "John Doe", email: "john@example.com", role: "Admin" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", role: "Editor" },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "Viewer" },
];

const colHelper = createColumnHelper<{
  id: number;
  name: string;
  email: string;
  role: string;
}>();

const tableColumns = [
  colHelper.display({
    id: "select",
    meta: {
      cellStyle: { width: "100px" },
    } satisfies ColumnMetaWithCellStyle,
    header: ({ table }) => (
      <div className="flex items-center justify-center w-18 gap-2 outline">
        <input
          type="checkbox"
          checked={table.getIsAllPageRowsSelected()} // || (table.getIsSomePageRowsSelected() && "indeterminate")
          onChange={(e) =>
            table.toggleAllPageRowsSelected(!!e.currentTarget.checked)
          }
          aria-label="Select all"
        />
        <span>No</span>
      </div>
    ),
    cell: ({ row }) => (
      <div className="flex items-center justify-center w-18 gap-2 outline">
        <input
          type="checkbox"
          checked={row.getIsSelected()}
          onChange={(e) => row.toggleSelected(!!e.currentTarget.checked)}
          aria-label="Select row"
        />
        <span>{row.index + 1}</span>
      </div>
    ),
    enableSorting: false,
    enableHiding: false,
  }),

  colHelper.display({
    header: "Name",
    cell: ({ row }) => row.original?.name,
  }),
  colHelper.display({
    header: "Email",
    cell: ({ row }) => row.original?.email,
  }),
];

export default function Demo() {
  const { table } = useDataTable(data, tableColumns);

  return (
    <div>
      <DataTable table={table} />
    </div>
  );
}
