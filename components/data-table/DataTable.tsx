"use client";

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  TableMeta,
  useReactTable,
} from "@tanstack/react-table";

import { useVirtualizer } from "@tanstack/react-virtual";
import { useRef } from "react";

import styles from "../../styles/dataTable.module.css";

export interface EditableRow {
  id: string;
}

interface Props<T extends EditableRow> {
  columns: ColumnDef<T>[];
  data: T[];
  dirtyRows: Record<string, boolean>;
  updateData: (rowId: string, columnId: string, value: unknown) => void;
}

export function DataTable<T extends EditableRow>({
  columns,
  data,
  dirtyRows,
  updateData,
}: Props<T>) {
  const table = useReactTable({
    data,
    columns,

    getCoreRowModel: getCoreRowModel(),

    meta: {
      updateData,
    } satisfies TableMeta<T>,
  });

  const parentRef = useRef<HTMLDivElement>(null);

  const rows = table.getRowModel().rows;

  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 48,
    overscan: 10,
  });

  return (
    <div
      ref={parentRef}
      className={styles.tableWrapper}
      style={{
        height: 600,
        overflow: "auto",
      }}
    >
      <table className={styles.table}>
        <thead className={styles.thead}>
          {table.getHeaderGroups().map((group) => (
            <tr key={group.id}>
              {group.headers.map((header) => (
                <th key={header.id}>
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody
          style={{
            height: rowVirtualizer.getTotalSize(),
            position: "relative",
          }}
        >
          {rowVirtualizer.getVirtualItems().map((virtualRow) => {
            const row = rows[virtualRow.index];

            const isDirty = dirtyRows[row.original.id] ?? false;

            return (
              <tr
                key={row.id}
                className={`${styles.row} ${isDirty ? styles.dirtyRow : ""}`}
                style={{
                  position: "absolute",
                  transform: `translateY(${virtualRow.start}px)`,
                  width: "100%",
                  display: "table",
                  tableLayout: "fixed",
                }}
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className={styles.td}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
