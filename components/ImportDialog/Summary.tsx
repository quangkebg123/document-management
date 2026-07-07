interface Props {
  total: number;
  errors: number;
}

export default function Summary({ total, errors }: Props) {
  return (
    <table>
      <tbody>
        <tr>
          <td>Total Rows</td>
          <td>{total}</td>
        </tr>

        <tr>
          <td>Valid Rows</td>
          <td>{total - errors}</td>
        </tr>

        <tr>
          <td>Invalid Rows</td>
          <td>{errors}</td>
        </tr>
      </tbody>
    </table>
  );
}
