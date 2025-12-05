// src/components/Header.jsx
function Header() {
  return (
    <header
      style={{
        backgroundColor: "#111",
        color: "white",
        textAlign: "center",
        padding: "1.2rem 0",
        width: "100%",
      }}
    >
      <h1 style={{ margin: 0, fontSize: "2rem" }}>
        🌍 World Economy Level & Cultural Engagment Level
      </h1>
      <p style={{ color: "#aaa", marginTop: "0.3rem" }}>
        An Analytical Visualization of the Relationship Between Economic Growth and Cultural Engagement Levels
      </p>
    </header>
  );
}

export default Header;
