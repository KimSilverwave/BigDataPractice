import React from "react";

function CulturePage() {
  return (
    <div style={{ width: "90%", margin: "2rem auto" }}>
      <h2 style={{ textAlign: "center" }}>Cultural Engagement Level</h2>

      {/* 첫 번째 히트맵 */}
      <div
        style={{
          marginTop: "2rem",
          border: "1px solid #444",
          borderRadius: "8px",
          overflow: "hidden",
          backgroundColor: "#fff",
        }}
      >
        <iframe
          src="/flight_per_capita_heatmap.html"  // ✅ 반드시 public 폴더 기준 경로
          title="문화생활 히트맵"
          style={{
            width: "100%",
            height: "700px",
            border: "none",
          }}
        />
      </div>

      {/* 두 번째 HTML 시각화 */}
      <div
        style={{
          marginTop: "3rem",
          border: "1px solid #444",
          borderRadius: "8px",
          overflow: "hidden",
          backgroundColor: "#fff",
        }}
      >
        <iframe
          src="/culture_country_total_bar.html"  // ✅ 두 번째 파일 (public 폴더에 있어야 함)
          title="문화생활 추가 시각화"
          style={{
            width: "100%",
            height: "700px",
            border: "none",
          }}
        />
      </div>
    </div>
  );
}

export default CulturePage;

