/// <reference lib="webworker" />

import Papa from "papaparse";
import * as XLSX from "xlsx";

const CATEGORY = ["IT", "HR"];

const STATUS = ["Active", "Inactive"];

self.onmessage = async (event) => {
  const file: File = event.data;

  let rows: any[] = [];

  if (file.name.endsWith(".csv")) {
    rows = await parseCSV(file);
  } else {
    rows = await parseExcel(file);
  }

  processRows(rows);
};

async function parseCSV(file: File) {
  return new Promise<any[]>((resolve) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,

      complete(result) {
        resolve(result.data as any[]);
      },
    });
  });
}

async function parseExcel(file: File) {
  const buffer = await file.arrayBuffer();

  const workbook = XLSX.read(buffer);

  const sheet = workbook.Sheets[workbook.SheetNames[0]];

  return XLSX.utils.sheet_to_json(sheet);
}

function processRows(rows: any[]) {
  const chunkSize = 500;

  const total = rows.length;

  const errors: any[] = [];

  for (let start = 0; start < total; start += chunkSize) {
    const chunk = rows.slice(start, start + chunkSize);

    chunk.forEach((row, index) => {
      const line = start + index + 2;

      if (!row.code) {
        errors.push({
          rowNumber: line,
          row,
          message: "Missing Code",
        });
      }

      if (!row.title) {
        errors.push({
          rowNumber: line,
          row,
          message: "Missing Title",
        });
      }

      if (!CATEGORY.includes(row.category)) {
        errors.push({
          rowNumber: line,
          row,
          message: "Invalid Category",
        });
      }

      if (!STATUS.includes(row.status)) {
        errors.push({
          rowNumber: line,
          row,
          message: "Invalid Status",
        });
      }
    });

    self.postMessage({
      type: "chunk",
      rows: chunk,
    });

    self.postMessage({
      type: "progress",
      progress: Math.round(((start + chunk.length) / total) * 100),
    });
  }

  self.postMessage({
    type: "error",
    errors,
  });

  self.postMessage({
    type: "done",
  });
}
