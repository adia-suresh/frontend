import { Link, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import AddArtwork from "../artist/AddArtwork";
import ViewMyArtwork from "../artist/ViewMyArtwork";
import ViewBookings from "../artist/ViewBookings";
import "../artist/artist.css";

function Artist() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="artist-container">
      <aside className="sidebar">
        <h2>🎨 Artist Panel</h2>
        <p className="brand-sub">
          Welcome back{user?.name ? `, ${user.name}` : ""}. Manage your creative space beautifully.
        </p>

        <div className="nav-group">
          <Link to="/artist/myartworks">🖼️ My Artworks</Link>
          <Link to="/artist/add">✨ Add Artwork</Link>
          <Link to="/artist/bookings">📦 View Bookings</Link>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <main className="content">
        <div className="hero-card">
          <div>
            <h1 className="page-title">CanvasVault Studio</h1>
            <p className="page-subtitle">
              Upload, manage, and track your artwork bookings in one premium workspace.
            </p>
          </div>

          <div className="hero-badge">🌈 Premium Artist Workspace</div>
        </div>

        <Routes>
          <Route path="/" element={<Navigate to="/artist/myartworks" />} />
          <Route path="myartworks" element={<ViewMyArtwork />} />
          <Route path="add" element={<AddArtwork />} />
          <Route path="bookings" element={<ViewBookings />} />
        </Routes>
      </main>
    </div>
  );
}

export default Artist;