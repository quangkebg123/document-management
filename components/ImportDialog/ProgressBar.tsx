interface Props {
  value: number;
}

export default function ProgressBar({ value }: Props) {
  return (
    <div
      style={{
        width: "100%",
        border: "1px solid #ddd",
        height: 24,
        borderRadius: 5,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${value}%`,
          background: "#4caf50",
          height: "100%",
          transition: "0.2s",
        }}
      />

      <div
        style={{
          marginTop: 6,
        }}
      >
        {value}%
      </div>
    </div>
  );
}
