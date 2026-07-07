"use client";

import { ColumnDef } from "@tanstack/react-table";
import EditableCell from "./EditableCell";
import { DocumentItem } from "./types";

interface Props {
  dirtyRows: Record<string, boolean>;

  onSave: (row: DocumentItem) => void;
}

export const getColumns = ({
  dirtyRows,
  onSave,
}: Props): ColumnDef<DocumentItem>[] => [
  {
    accessorKey: "code",
    header: "Code",
    cell: ({ getValue, row, column, table }) => (
      <EditableCell
        value={String(getValue() ?? "")}
        rowId={row.original.id}
        columnId={column.id}
        updateData={table.options.meta!.updateData}
      />
    ),
  },

  {
    accessorKey: "title",
    header: "Title",
    cell: ({ getValue, row, column, table }) => (
      <EditableCell
        value={String(getValue() ?? "")}
        rowId={row.original.id}
        columnId={column.id}
        updateData={table.options.meta!.updateData}
      />
    ),
  },

  {
    accessorKey: "category",
    header: "Category",
    cell: ({ getValue, row, column, table }) => (
      <EditableCell
        value={String(getValue() ?? "")}
        rowId={row.original.id}
        columnId={column.id}
        updateData={table.options.meta!.updateData}
      />
    ),
  },

  {
    accessorKey: "status",
    header: "Status",
    cell: ({ getValue, row, column, table }) => (
      <EditableCell
        value={String(getValue() ?? "")}
        rowId={row.original.id}
        columnId={column.id}
        updateData={table.options.meta!.updateData}
      />
    ),
  },

  {
    accessorKey: "createdBy",
    header: "Created By",
    cell: ({ getValue, row, column, table }) => (
      <EditableCell
        value={String(getValue() ?? "")}
        rowId={row.original.id}
        columnId={column.id}
        updateData={table.options.meta!.updateData}
      />
    ),
  },

  {
    accessorKey: "createdDate",
    header: "Created Date",
  },

  {
    id: "actions",
    header: "Actions",

    cell: ({ row }) => {
      const dirty = dirtyRows[row.original.id] ?? false;

      return (
        <button
          type="button"
          disabled={!dirty}
          onClick={() => onSave(row.original)}
        >
          Save
        </button>
      );
    },
  },
];
