export interface ImportRow {
  code: string;
  title: string;
  category: string;
  status: string;
}

export interface ImportError {
  rowNumber: number;
  row: ImportRow;
  message: string;
}

export interface WorkerProgressMessage {
  type: "progress";
  progress: number;
}

export interface WorkerChunkMessage {
  type: "chunk";
  rows: ImportRow[];
}

export interface WorkerErrorMessage {
  type: "error";
  errors: ImportError[];
}

export interface WorkerDoneMessage {
  type: "done";
}

export type WorkerMessage =
  | WorkerProgressMessage
  | WorkerChunkMessage
  | WorkerErrorMessage
  | WorkerDoneMessage;
