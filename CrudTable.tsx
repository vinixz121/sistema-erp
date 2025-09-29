export default function CrudTable({ columns, data }: any) {
  return (
    <table className="min-w-full divide-y">
      <thead>
        <tr>{columns.map((c: any) => <th key={c}>{c}</th>)}</tr>
      </thead>
      <tbody>
        {data.map((row: any) => (
          <tr key={row.id}>{columns.map((c: any) => <td key={c}>{row[c]}</td>)}</tr>
        ))}
      </tbody>
    </table>
  )
}
