import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AdminNavBar() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ FIXED logout function
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <h2 className="logo">🖼️ CanvasVault</h2>

      <p className="brand-sub">
        Welcome back{user?.username ? `, ${user.username}` : ""}. Run your gallery like a pro.
      </p>

      <div className="nav-group">
        <NavLink to="/admin/home" className="nav-btn">📊 Dashboard</NavLink>
        <NavLink to="/admin/addartist" className="nav-btn">✨ Register Artist</NavLink>
        <NavLink to="/admin/viewartists" className="nav-btn">🎨 View Artists</NavLink>
        <NavLink to="/admin/viewvisitors" className="nav-btn">👥 View Visitors</NavLink>
        <NavLink to="/admin/viewartworks" className="nav-btn">🖼️ View Artworks</NavLink>

        {/* ✅ NEW BOOKING LINK */}
        <NavLink to="/admin/viewbookings" className="nav-btn">
          📦 View Bookings
        </NavLink>
      </div>

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </aside>
  );
}

export default AdminNavBar;