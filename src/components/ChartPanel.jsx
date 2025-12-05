// src/components/ChartPanel.jsx
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ScatterChart,
  Scatter,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function ChartPanel({ data }) {
  if (!data.length)
    return <p style={{ textAlign: "center" }}>데이터를 불러오는 중...</p>;

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        gap: "3rem",
        width: "100%",
        margin: "2rem 0",
      }}
    >
      {/* ✅ ResponsiveContainer로 그래프 자동 크기 조정 */}
      <div style={{ flex: "1 1 500px", minWidth: "300px", height: "400px" }}>
        <h3 style={{ textAlign: "center" }}>경제력 순위 (GDP 기준)</h3>
        <ResponsiveContainer width="100%" height="90%">
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="gdp" fill="#4CAF50" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ flex: "1 1 500px", minWidth: "300px", height: "400px" }}>
        <h3 style={{ textAlign: "center" }}>경제력과 문화생활의 상관관계</h3>
        <ResponsiveContainer width="100%" height="90%">
          <ScatterChart>
            <CartesianGrid />
            <XAxis dataKey="gdp" name="GDP" />
            <YAxis dataKey="cultureIndex" name="문화생활지수" />
            <Tooltip cursor={{ strokeDasharray: "3 3" }} />
            <Scatter name="국가" data={data} fill="#FF9800" />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ChartPanel;

