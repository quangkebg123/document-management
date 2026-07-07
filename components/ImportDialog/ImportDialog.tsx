"use client";

import FilePicker from "./FilePicker";
import ProgressBar from "./ProgressBar";
import PreviewTable from "./PreviewTable";
import Summary from "./Summary";
import ErrorTable from "./ErrorTable";
import { useImport } from "../../src/hooks/useImport";

export default function ImportDialog() {
  const { rows, errors, progress, loading, importFile } = useImport();

  return (
    <div
      style={{
        padding: 24,
      }}
    >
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

      <PreviewTable rows={rows} />

      <br />

      <h3>Errors</h3>

      <ErrorTable errors={errors} />
    </div>
  );
}
