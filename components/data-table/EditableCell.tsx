"use client";

import { useEffect, useState } from "react";
import styles from "../../styles/dataTable.module.css";
import { validateCell } from "./validation";

interface Props {
  value: string;

  rowId: string;

  columnId: string;

  updateData: (rowId: string, columnId: string, value: string) => void;
}

export default function EditableCell({
  value,
  rowId,
  columnId,
  updateData,
}: Props) {
  const [localValue, setLocalValue] = useState(value);

  const [error, setError] = useState("");

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const handleBlur = () => {
    const message = validateCell(columnId, localValue);

    setError(message);

    if (message) {
      return;
    }

    updateData(rowId, columnId, localValue);
  };

  return (
    <div className={styles.editableCell}>
      <input
        className={`${styles.input} ${error ? styles.inputError : ""}`}
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        onBlur={handleBlur}
      />

      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}
