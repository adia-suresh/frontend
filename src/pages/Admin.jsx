import { Routes, Route, Navigate } from "react-router-dom";
import AdminNavBar from "../admin/AdminNavBar";
import AdminHome from "../admin/AdminHome";
import AddArtist from "../admin/AddArtist";
import ViewAllArtists from "../admin/ViewAllArtists";
import ViewAllVisitors from "../admin/ViewAllVisitors";
import ViewAllArtworks from "../admin/ViewAllArtworks";
import "../admin/admin.css";
import ViewBookings from "../admin/ViewBookings";

function Admin() {
  return (
    <div className="admin-layout">
      <AdminNavBar />

      <div className="admin-content">
        <div className="hero-card">
          <div>
            <h1 className="page-title">CanvasVault Admin Studio</h1>
            <p className="page-subtitle">
              Manage artists, visitors, and artworks from one premium control center.
            </p>
          </div>

          <div className="hero-badge">🛡️ Premium Admin Workspace</div>
        </div>

        <Routes>
  <Route path="/" element={<Navigate to="home" />} />
  <Route path="home" element={<AdminHome />} />
  <Route path="addartist" element={<AddArtist />} />
  <Route path="viewartists" element={<ViewAllArtists />} />
  <Route path="viewvisitors" element={<ViewAllVisitors />} />
  <Route path="viewartworks" element={<ViewAllArtworks />} />
  <Route path="viewbookings" element={<ViewBookings />} />  {/* ✅ ADD THIS */}
</Routes>
      </div>
    </div>
  );
}

export default Admin;