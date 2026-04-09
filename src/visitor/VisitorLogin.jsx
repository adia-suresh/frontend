import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function VisitorLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");

    try {
      const res = await axios.post(
        "http://localhost:8080/visitor/checkvisitorlogin",
        formData
      );

      if (res.data) {
        localStorage.setItem("visitor", JSON.stringify(res.data));
        setMsg("Login Successful!");
        setTimeout(() => navigate("/visitor/viewartworks"), 1000);
      } else {
        setMsg("Invalid Email or Password");
      }
    } catch (error) {
      console.error(error);
      setMsg("Login Failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.glow1}></div>
      <div style={styles.glow2}></div>

      <div style={styles.card}>
        <h1 style={styles.title}>Visitor Login</h1>
        <p style={styles.subtitle}>Step into the premium digital art world</p>

        {msg && <p style={styles.msg}>{msg}</p>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <button type="submit" style={styles.button}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p style={styles.bottomText}>
          Don’t have an account?{" "}
          <Link to="/visitor/register" style={styles.link}>
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0f172a, #1e1b4b, #111827)",
    fontFamily: "Segoe UI, sans-serif",
    position: "relative",
    overflow: "hidden",
  },
  glow1: {
    position: "absolute",
    width: "300px",
    height: "300px",
    background: "rgba(168,85,247,0.18)",
    filter: "blur(100px)",
    borderRadius: "50%",
    top: "40px",
    left: "-60px",
  },
  glow2: {
    position: "absolute",
    width: "300px",
    height: "300px",
    background: "rgba(59,130,246,0.18)",
    filter: "blur(100px)",
    borderRadius: "50%",
    bottom: "40px",
    right: "-60px",
  },
  card: {
    width: "400px",
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: "24px",
    padding: "40px",
    backdropFilter: "blur(20px)",
    boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
    color: "white",
    zIndex: 2,
  },
  title: {
    textAlign: "center",
    fontSize: "36px",
    fontWeight: "800",
    marginBottom: "10px",
  },
  subtitle: {
    textAlign: "center",
    color: "#cbd5e1",
    marginBottom: "25px",
  },
  msg: {
    textAlign: "center",
    marginBottom: "15px",
    color: "#f9a8d4",
    fontWeight: "600",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  input: {
    padding: "14px 16px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.15)",
    background: "rgba(255,255,255,0.08)",
    color: "white",
    outline: "none",
    fontSize: "15px",
  },
  button: {
    padding: "14px",
    borderRadius: "14px",
    border: "none",
    background: "linear-gradient(90deg, #7c3aed, #ec4899)",
    color: "white",
    fontWeight: "700",
    cursor: "pointer",
    fontSize: "16px",
  },
  bottomText: {
    marginTop: "20px",
    textAlign: "center",
    color: "#cbd5e1",
  },
  link: {
    color: "#c084fc",
    textDecoration: "none",
    fontWeight: "700",
  },
};

export default VisitorLogin;