"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { DataTable } from "../../components/data-table/DataTable";
import { columns, getColumns } from "../../components/data-table/columns";
import { DocumentList } from "../../components/data-table/types";
import { documentListApi } from "../../src/documentlist.api";
import Pagination from "../../pagination/Pagination";
import ListToolbar from "../../components/ListToolbar/ListToolbar";
import Link from "next/link";
import FilePicker from "../../components/ImportDialog/FilePicker";
import ProgressBar from "../../components/ImportDialog/ProgressBar";
import Summary from "../../components/ImportDialog/Summary";
import ErrorTable from "../../components/ImportDialog/ErrorTable";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useImport } from "../../src/hooks/useImport";

const CATEGORY = [
  {
    label: "IT",
    value: "IT",
  },
  {
    label: "HR",
    value: "HR",
  },
];

export default function DocumentListPage() {
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const [filters, setFilters] = useState({
    keyword: "",
    status: "",
    category: "",
  });

  const [data, setData] = useState<DocumentList[]>([]);
  const { rows, errors, progress, loading, importFile } = useImport();
  const [dirtyRows, setDirtyRows] = useState<Record<string, boolean>>({});

  const [error, setError] = useState("");

  const paginatedData = data.slice((page - 1) * pageSize, page * pageSize);

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const result = await documentListApi.getScreens({
          page,
          pageSize,
          keyword: filters.keyword,
          status: filters.status,
          category: filters.category,
        });

        setData(result);
      } catch (err) {
        setError("Cannot load data");
      } finally {
      }
    };

    fetchDocuments();
  }, [page, filters.category, filters.status, filters.status]);

  const updateData = (rowId: string, columnId: string, value: unknown) => {
    setData((prev) =>
      prev.map((item) =>
        item.id === rowId
          ? {
              ...item,
              [columnId]: value,
            }
          : item,
      ),
    );

    setDirtyRows((prev) => ({
      ...prev,
      [rowId]: true,
    }));
  };

  const handleSaveRow = async (row: DocumentList) => {
    try {
      await documentListApi.update(row.id, row);

      setDirtyRows((prev) => ({
        ...prev,
        [row.id]: false,
      }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveAll = async () => {
    try {
      const changedRows = data.filter((item) => dirtyRows[item.id]);

      await Promise.all(
        changedRows.map((item) => documentListApi.update(item.id, item)),
      );

      setDirtyRows({});
    } catch (err) {
      console.error(err);
    }
  };

  const columns = useMemo(
    () =>
      getColumns({
        dirtyRows,
        onSave: handleSaveRow,
      }),
    [dirtyRows],
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  console.log(filters, "quangke");
  return (
    <div>
      <h1>Screen Management</h1>
      <Link href="/documentlist/create">Create</Link>
      <h2>Import Documents</h2>

      <FilePicker onSelect={importFile} />

      <br />

      {loading && (
        <>
          <ProgressBar value={progress} />

          <br />
        </>
      )}

      <Summary total={rows.length} errors={errors.length} />

      <br />

      <h3>Preview</h3>

      <ListToolbar
        value={filters}
        onChange={setFilters}
        categories={CATEGORY}
      />
      <DataTable
        columns={columns}
        data={paginatedData}
        dirtyRows={dirtyRows}
        updateData={updateData}
      />
      <Pagination
        page={page}
        pageSize={pageSize}
        total={data.length}
        onChange={setPage}
      />
      <div
        style={{
          marginBottom: 16,
        }}
      >
        <h3>Errors</h3>

        <ErrorTable errors={errors} />
        <button
          disabled={!Object.values(dirtyRows).some(Boolean)}
          onClick={handleSaveAll}
        >
          Save All
        </button>
      </div>
    </div>
  );
}
