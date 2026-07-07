import { useVirtualizer } from "@tanstack/react-virtual";
import { useRef } from "react";

interface Props {
  rows: ImportRow[];
}

export default function PreviewTable({ rows }: Props) {
  const parentRef = useRef<HTMLDivElement>(null);

  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 40,
    overscan: 10,
  });

  return (
    <div
      ref={parentRef}
      style={{
        height: 500,
        overflow: "auto",
      }}
    >
      <div
        style={{
          height: rowVirtualizer.getTotalSize(),
          position: "relative",
        }}
      >
        {rowVirtualizer.getVirtualItems().map((item) => {
          const row = rows[item.index];

          return (
            <div
              key={item.key}
              style={{
                position: "absolute",
                transform: `translateY(${item.start}px)`,
                height: item.size,
                display: "flex",
                width: "100%",
              }}
            >
              <div style={{ width: 150 }}>{row.code}</div>
              <div style={{ width: 300 }}>{row.title}</div>
              <div style={{ width: 120 }}>{row.category}</div>
              <div>{row.status}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
