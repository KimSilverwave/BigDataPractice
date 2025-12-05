// src/components/CorrelationPage.jsx
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function CorrelationPage({ data }) {
  return (
    <div style={{ width: "90%", margin: "2rem auto" }}>
      <h2 style={{ textAlign: "center" }}>
        🌐 경제력과 문화생활의 상관관계
      </h2>
      <ResponsiveContainer width="100%" height={400}>
        <ScatterChart>
          <CartesianGrid />
          <XAxis dataKey="gdp" name="GDP" />
          <YAxis dataKey="cultureIndex" name="문화생활 지수" />
          <Tooltip cursor={{ strokeDasharray: "3 3" }} />
          <Scatter data={data} fill="#03A9F4" />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CorrelationPage;
