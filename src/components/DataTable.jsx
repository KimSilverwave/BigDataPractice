// src/components/DataTable.jsx
function DataTable({ data }) {
  return (
    <div style={{ margin: "2rem auto", width: "80%", color: "white" }}>
      <h3>📊 국가별 경제력 & 문화생활 지표</h3>
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "1rem" }}>
        <thead>
          <tr style={{ backgroundColor: "#333" }}>
            <th style={{ padding: "0.5rem" }}>국가</th>
            <th style={{ padding: "0.5rem" }}>GDP (달러)</th>
            <th style={{ padding: "0.5rem" }}>문화생활지수</th>
          </tr>
        </thead>
        <tbody>
          {data.map((c) => (
            <tr key={c.name} style={{ borderBottom: "1px solid #444", textAlign: "center" }}>
              <td>{c.name}</td>
              <td>{c.gdp.toLocaleString()}</td>
              <td>{c.cultureIndex}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;
