import * as XLSX from "xlsx";
import { ImportRow } from "../types/import";

export async function parseExcel(file: File): Promise<ImportRow[]> {
  const buffer = await file.arrayBuffer();

  const workbook = XLSX.read(buffer);

  const sheet = workbook.Sheets[workbook.SheetNames[0]];

  return XLSX.utils.sheet_to_json<ImportRow>(sheet);
}
