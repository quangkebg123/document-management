import { ImportError, ImportRow } from "../types/import";

const CATEGORY = ["IT", "HR"];

const STATUS = ["Active", "Inactive"];

export function validateRows(rows: ImportRow[]): ImportError[] {
  const errors: ImportError[] = [];

  rows.forEach((row, index) => {
    if (!row.code?.trim()) {
      errors.push({
        rowNumber: index + 2,
        row,
        message: "Code is required",
      });

      return;
    }

    if (!row.title?.trim()) {
      errors.push({
        rowNumber: index + 2,
        row,
        message: "Title is required",
      });

      return;
    }

    if (!CATEGORY.includes(row.category)) {
      errors.push({
        rowNumber: index + 2,
        row,
        message: "Invalid category",
      });

      return;
    }

    if (!STATUS.includes(row.status)) {
      errors.push({
        rowNumber: index + 2,
        row,
        message: "Invalid status",
      });
    }
  });

  return errors;
}
