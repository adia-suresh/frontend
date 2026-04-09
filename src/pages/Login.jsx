import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axiosClient";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [role, setRole] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async () => {
    setError("");

    if (!role) {
      setError("Please select a role");
      return;
    }

    if (!username || !password) {
      setError("Please enter username and password");
      return;
    }

   try {
  const payload = {
    login: username,
    password: password,
    role: "ROLE_" + role.toUpperCase(), // FIXED
  };

  const response = await axios.post("/auth/login", payload);

      if (response.data && response.data.token) {
        login({
          token: response.data.token,
          role: response.data.role,
          user: response.data.user,
        });

        // handle both ROLE_ADMIN and ADMIN safely
        const returnedRole = response.data.role?.replace("ROLE_", "");

        if (returnedRole === "ADMIN") {
          navigate("/admin");
        } else if (returnedRole === "ARTIST") {
          navigate("/artist");
        } else if (returnedRole === "VISITOR") {
          navigate("/visitor");
        } else {
          setError("Unknown role received from server");
        }
      } else {
        setError("Invalid credentials");
      }
    } catch (err) {
      console.error(err);

      const errorMessage =
        err.response?.data?.message ||
        err.response?.data?.error ||
        (typeof err.response?.data === "string"
          ? err.response.data
          : "Login failed. Please check your credentials.");

      setError(errorMessage);
    }
  };

  return (
    <div style={styles.container}>
      <video autoPlay muted loop playsInline style={styles.video}>
        <source src="/starrynight.mp4" type="video/mp4" />
      </video>

      <div style={styles.overlay}></div>

      <div style={styles.navbar}>
        <div style={styles.logo}>🖼️ CanvasVault</div>
        <div style={styles.navLinks}>
          <span style={styles.link} onClick={() => navigate("/")}>
            Home
          </span>
          <span style={styles.link} onClick={() => navigate("/explore")}>
            Explore
          </span>
        </div>
      </div>

      <div style={styles.centerWrapper}>
        <div style={styles.card}>
          <p style={styles.badge}>Creative Access Portal</p>
          <h2 style={styles.title}>Welcome to CanvasVault</h2>
          <p style={styles.subtitle}>
            Sign in to access your personalized gallery space
          </p>

          <input
            style={styles.input}
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            style={styles.input}
            type="password"
            placeholder="Enter password"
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
          </select>

          <button style={styles.button} onClick={handleLogin}>
            Enter CanvasVault
          </button>

          {error && (
  <>
    <p style={styles.error}>{String(error)}</p>

    {role === "visitor" && (
      <p style={styles.registerText}>
        New visitor?{" "}
        <span
          style={styles.registerLink}
          onClick={() => navigate("/visitor/register")}
        >
          Register here
        </span>
      </p>
    )}
  </>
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
    fontFamily: "'Poppins', sans-serif",
  },
  video: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    zIndex: -2,
  },
  overlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(135deg, rgba(12,10,25,0.82), rgba(31,20,55,0.72), rgba(10,10,20,0.82))",
    zIndex: -1,
  },
  navbar: {
    position: "absolute",
    top: 0,
    width: "100%",
    padding: "22px 60px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "white",
    zIndex: 2,
  },
  logo: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#fbbf24",
  },
  navLinks: {
    display: "flex",
    gap: "30px",
    fontSize: "15px",
    fontWeight: "500",
  },
  link: {
    cursor: "pointer",
    color: "#f3f4f6",
  },
  centerWrapper: {
    height: "100%",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    paddingTop: "40px",
  },
  card: {
    width: "420px",
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.18)",
    backdropFilter: "blur(22px)",
    WebkitBackdropFilter: "blur(22px)",
    borderRadius: "26px",
    padding: "42px 34px",
    color: "white",
    boxShadow: "0 20px 60px rgba(0,0,0,0.45)",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  badge: {
    display: "inline-block",
    alignSelf: "center",
    background: "rgba(251,191,36,0.16)",
    color: "#fbbf24",
    padding: "7px 14px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: "600",
    marginBottom: "8px",
  },
  title: {
    textAlign: "center",
    fontSize: "30px",
    fontWeight: "700",
  },
  subtitle: {
    textAlign: "center",
    fontSize: "14px",
    color: "rgba(255,255,255,0.78)",
    marginBottom: "12px",
  },
  input: {
    padding: "15px 16px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.92)",
    fontSize: "14px",
    outline: "none",
  },
  select: {
    padding: "15px 16px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.92)",
    fontSize: "14px",
    outline: "none",
  },
  button: {
    padding: "15px",
    borderRadius: "14px",
    border: "none",
    background: "linear-gradient(135deg, #7c3aed, #3b82f6)",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "15px",
    marginTop: "4px",
    boxShadow: "0 10px 25px rgba(124,58,237,0.35)",
  },
  error: {
    color: "#f87171",
    textAlign: "center",
    fontSize: "14px",
    fontWeight: "500",
  },
  registerText: {
  textAlign: "center",
  marginTop: "10px",
  color: "#cbd5e1",
  fontSize: "14px",
},

registerLink: {
  color: "#c084fc",
  cursor: "pointer",
  fontWeight: "600",
},
};

export default Login;