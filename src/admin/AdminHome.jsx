function AdminHome() {
  return (
    <div>
      {/* SECTION ONLY (no hero, no cards) */}
      <h2 className="section-title">Dashboard Overview</h2>

      <p className="page-subtitle">
        Welcome back, admin 👋 <br />
        Use the sidebar to manage artists, visitors, artworks, and bookings.
      </p>

      {/* OPTIONAL NICE CARD (not required but looks good) */}
      <div className="table-card" style={{ padding: "30px", marginTop: "20px" }}>
        <h3 style={{ marginBottom: "10px" }}>Quick Tip</h3>
        <p style={{ color: "#cbd5e1" }}>
          Select any option from the left sidebar to start managing your platform.
        </p>
      </div>
    </div>
  );
}

export default AdminHome;