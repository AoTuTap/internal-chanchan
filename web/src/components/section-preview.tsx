type Preview = {
  title: string;
  subtitle: string;
  columns: string[];
  rows: string[][];
};

export function SectionPreview({ title, subtitle, columns, rows }: Preview) {
  return (
    <main className="main-content">
      <h1>{title}</h1>
      <p className="demo-status">Dữ liệu mẫu · Bản xem trước</p>
      <section className="panel section-preview" aria-labelledby="section-heading">
        <h2 id="section-heading">{subtitle}</h2>
        <div className="table-scroll">
          <table>
            <thead><tr>{columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
            <tbody>{rows.map((row) => (
              <tr key={row[0]}>{row.map((cell, index) => <td key={columns[index]}>{cell}</td>)}</tr>
            ))}</tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
