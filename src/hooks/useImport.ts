import { useEffect, useRef, useState } from "react";

export function useImport() {
  const workerRef = useRef<Worker>();

  const [rows, setRows] = useState<any[]>([]);

  const [errors, setErrors] = useState<any[]>([]);

  const [progress, setProgress] = useState(0);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const worker = new Worker(
      new URL("../workers/import.worker.ts", import.meta.url),
    );

    workerRef.current = worker;

    worker.onmessage = (event) => {
      switch (event.data.type) {
        case "chunk":
          setRows((prev) => [...prev, ...event.data.rows]);
          break;

        case "progress":
          setProgress(event.data.progress);
          break;

        case "error":
          setErrors(event.data.errors);
          break;

        case "done":
          setLoading(false);
          break;
      }
    };

    return () => worker.terminate();
  }, []);

  function importFile(file: File) {
    setRows([]);
    setErrors([]);
    setProgress(0);
    setLoading(true);

    workerRef.current?.postMessage(file);
  }

  return {
    rows,
    errors,
    progress,
    loading,
    importFile,
  };
}
