// src/components/NavBar.jsx
import { Link, useLocation } from "react-router-dom";

function NavBar() {
  const { pathname } = useLocation();

  const linkStyle = (path) => ({
    textDecoration: "none",
    color: pathname === path ? "#FFD700" : "white",
    fontWeight: pathname === path ? "bold" : "normal",
    margin: "0 1.5rem",
  });

  return (
    <nav
      style={{
        backgroundColor: "#1b1b1b",
        padding: "1rem 0",
        textAlign: "center",
        borderBottom: "1px solid #333",
      }}
    >
      <Link to="/economy" style={linkStyle("/economy")}>
        Economy
      </Link>
      <Link to="/culture" style={linkStyle("/culture")}>
        Cultural
      </Link>
      <Link to="/" style={linkStyle("/")}>
        Corelation
      </Link>
    </nav>
  );
}

export default NavBar;
