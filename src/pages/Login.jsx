import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [role, setRole] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
const handleLogin = () => {

  // Admin strict login
  if (role === "admin") {
    if (username === "admin" && password === "admin") {
      setError("");
      navigate("/admin");
    } else {
      setError("Invalid Admin Credentials ❌");
    }
  }

  // Curator strict login
  else if (role === "curator") {
    if (username === "curator" && password === "curator") {
      setError("");
      navigate("/curator");
    } else {
      setError("Invalid Curator Credentials ❌");
    }
  }

  // Artist → allow anything
  else if (role === "artist") {
    setError("");
    navigate("/artist");
  }

  // Visitor → allow anything
  else if (role === "visitor") {
    setError("");
    navigate("/visitor");
  }

  else {
    setError("Please select a role ⚠");
  }
};

  return (
    <div style={styles.container}>

      {/* Background Video */}
      <video autoPlay muted loop playsInline style={styles.video}>
        <source src="/starrynight.mp4" type="video/mp4" />
      </video>

      {/* 🔹 NAVBAR */}
      <div style={styles.navbar}>
        <div style={styles.logo}>CanvasVault</div>
        <div style={styles.navLinks}>
          <span style={styles.link} onClick={() => navigate("/")}>Home</span>
          <span style={styles.link} onClick={() => navigate("/about")}>
            Know More
          </span>
        </div>
      </div>

      {/* Overlay */}
      <div style={styles.overlay}>
        <div style={styles.card}>
          <h2 style={styles.title}>Login to CanvasVault</h2>

          <input
            style={styles.input}
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <select
            style={styles.select}
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="">Select Role</option>
            <option value="admin">Admin</option>
            <option value="artist">Artist</option>
            <option value="visitor">Visitor</option>
            <option value="curator">Curator</option>
          </select>

          <button style={styles.button} onClick={handleLogin}>
            Login
          </button>

          {error && (
            <p style={{ color: "red", textAlign: "center" }}>{error}</p>
          )}
        </div>
      </div>

    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    width: "100vw",
    position: "relative",
    overflow: "hidden",
  },

  video: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    zIndex: -1,
  },

  navbar: {
    position: "absolute",
    top: 0,
    width: "100%",
    padding: "20px 60px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "rgba(0,0,0,0.4)",
    backdropFilter: "blur(10px)",
    color: "white",
    zIndex: 2,
  },

  logo: {
    fontSize: "22px",
    fontWeight: "700",
    letterSpacing: "1px",
  },

  navLinks: {
    display: "flex",
    gap: "30px",
    fontSize: "15px",
    cursor: "pointer",
  },

  link: {
    transition: "0.3s",
  },

  overlay: {
    backgroundColor: "rgba(0, 0, 0, 0.65)",
    height: "100%",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    background: "rgba(20, 20, 35, 0.6)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    padding: "45px",
    borderRadius: "18px",
    width: "380px",
    color: "white",
    boxShadow: "0 15px 50px rgba(0,0,0,0.7)",
    display: "flex",
    flexDirection: "column",
    gap: "18px",
    border: "1px solid rgba(255,255,255,0.2)",
  },

  title: {
    textAlign: "center",
    marginBottom: "15px",
    fontSize: "30px",
    fontWeight: "700",
    letterSpacing: "1px",
  },

  input: {
    padding: "14px",
    borderRadius: "10px",
    border: "none",
    background: "rgba(255,255,255,0.9)",
    fontSize: "14px",
  },

  select: {
    padding: "14px",
    borderRadius: "10px",
    border: "none",
    background: "rgba(255,255,255,0.9)",
    fontSize: "14px",
  },

  button: {
    padding: "14px",
    borderRadius: "10px",
    border: "none",
    boxShadow: "0 0 15px rgba(100, 120, 255, 0.6)",
    background: "linear-gradient(135deg, #6a11cb, #2575fc)",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "15px",
  },
};

export default Login;