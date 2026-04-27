import React from "react";
import { Link, Routes, Route, useNavigate, Navigate } from "react-router-dom";
import ViewArtwork from "../visitor/ViewArtwork";
import BookArtwork from "../visitor/BookArtwork";

function Visitor() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("auth");
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div style={styles.page}>
      <nav style={styles.nav}>
        <div style={styles.logo}>Virtual Gallery</div>

        <div style={styles.links}>
          <Link to="/visitor/viewartworks" style={styles.link}>Artworks</Link>
          <Link to="/visitor/bookartworks" style={styles.link}>My Bookings</Link>
          <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
        </div>
      </nav>

      <Routes>
        <Route index element={<Navigate to="viewartworks" replace />} />
        <Route path="viewartworks" element={<ViewArtwork />} />
        <Route path="bookartworks" element={<BookArtwork />} />
      </Routes>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f172a, #111827, #1e1b4b)",
    color: "white",
    fontFamily: "Segoe UI, sans-serif",
  },
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 40px",
    background: "rgba(15,23,42,0.85)",
    backdropFilter: "blur(18px)",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  logo: {
    margin: 0,
    fontSize: "26px",
    fontWeight: "800",
    background: "linear-gradient(90deg, #ffffff, #c084fc, #60a5fa)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  links: {
    display: "flex",
    gap: "18px",
    alignItems: "center",
    flexWrap: "wrap",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "15px",
  },
  logoutBtn: {
    padding: "10px 16px",
    border: "none",
    borderRadius: "12px",
    background: "linear-gradient(90deg, #ef4444, #f97316)",
    color: "white",
    fontWeight: "700",
    cursor: "pointer",
    fontSize: "14px",
  },
};

export default Visitor;