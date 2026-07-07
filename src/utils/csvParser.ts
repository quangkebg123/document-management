import Papa from "papaparse";
import { ImportRow } from "../types/import";

export function parseCSV(file: File): Promise<ImportRow[]> {
  return new Promise((resolve, reject) => {
    Papa.parse<ImportRow>(file, {
      header: true,
      skipEmptyLines: true,

      complete(result) {
        resolve(result.data);
      },

      error(error) {
        reject(error);
      },
    });
  });
}
