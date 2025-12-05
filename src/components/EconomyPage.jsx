// src/components/EconomyPage.jsx
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

function EconomyPage({ data }) {
  return (
    <div style={{ width: "90%", margin: "2rem auto" }}>
      <h2 style={{ textAlign: "center" }}>World Economy Level Status (GDP 기준)</h2>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="gdp" fill="#4CAF50" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default EconomyPage;
