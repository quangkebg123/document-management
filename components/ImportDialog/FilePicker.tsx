interface Props {
  onSelect(file: File): void;
}

export default function FilePicker({ onSelect }: Props) {
  return (
    <input
      type="file"
      accept=".csv,.xlsx"
      onChange={(e) => {
        const file = e.target.files?.[0];

        if (file) {
          onSelect(file);
        }
      }}
    />
  );
}
