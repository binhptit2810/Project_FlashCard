import { Link } from "react-router-dom";

export function Navbar() {
  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      height: 64,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 24px",
      backgroundColor: "#ffffff",
      boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
      zIndex: 50,
    }}>
      <div style={{ fontWeight: 700 }}>VocabApp</div>
      <div style={{ display: "flex", gap: 12 }}>
        <Link to="/login" style={{
          backgroundColor: "#3B82F6",
          color: "#fff",
          padding: "8px 16px",
          borderRadius: 6,
          textDecoration: "none",
          fontWeight: 600,
        }}>Login</Link>
        <Link to="/register" style={{
          backgroundColor: "#22C55E",
          color: "#fff",
          padding: "8px 16px",
          borderRadius: 6,
          textDecoration: "none",
          fontWeight: 600,
        }}>Register</Link>
      </div>
    </div>
  );
}


