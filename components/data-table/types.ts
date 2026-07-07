// types.ts

export interface DocumentItem {
  id: string;
  code: string;
  title: string;
  category: string;
  status: "ACTIVE" | "INACTIVE";
  createdBy: string;
  createdDate: string;
}

export interface CellError {
  [key: string]: string;
}

export interface DirtyRows {
  [rowId: string]: boolean;
}
