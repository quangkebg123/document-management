import { ImportError } from "../../src/types/import";

interface Props {
  errors: ImportError[];
}

export default function ErrorTable({ errors }: Props) {
  return (
    <table border={1}>
      <thead>
        <tr>
          <th>Row</th>
          <th>Error</th>
        </tr>
      </thead>

      <tbody>
        {errors.map((item) => (
          <tr key={item.rowNumber}>
            <td>{item.rowNumber}</td>
            <td>{item.message}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
