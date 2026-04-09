import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function VisitorRegister() {
  const navigate = useNavigate();

  const [visitor, setVisitor] = useState({
    name: "",
    email: "",
    username: "",
    password: "",
    contact: "",
    gender: "",
    location: "",
  });

  const [msg, setMsg] = useState("");
  const [isError, setIsError] = useState(false);

  const handleChange = (e) => {
    setVisitor({ ...visitor, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setIsError(false);

    try {
      const res = await axios.post(
        "http://localhost:2000/visitorapi/register",
        visitor
      );

      setMsg(typeof res.data === "string" ? res.data : "Registration Successful!");
      setIsError(false);

      setVisitor({
        name: "",
        email: "",
        username: "",
        password: "",
        contact: "",
        gender: "",
        location: "",
      });

      setTimeout(() => {
        navigate("/visitor/login");
      }, 1500);
    } catch (error) {
      console.error("Registration Error:", error);

      let errorMessage = "Registration Failed";

      if (error.response && error.response.data) {
        if (typeof error.response.data === "string") {
          errorMessage = error.response.data;
        } else if (error.response.data.message) {
          errorMessage = error.response.data.message;
        } else if (error.response.data.error) {
          errorMessage = error.response.data.error;
        }
      } else if (error.message) {
        errorMessage = error.message;
      }

      setMsg(errorMessage);
      setIsError(true);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.glow1}></div>
      <div style={styles.glow2}></div>

      <div style={styles.card}>
        <h1 style={styles.title}>Visitor Register</h1>
        <p style={styles.subtitle}>Create your premium gallery account</p>

        {msg && (
          <p
            style={{
              ...styles.msg,
              color: isError ? "#f87171" : "#86efac",
              background: isError
                ? "rgba(248,113,113,0.12)"
                : "rgba(134,239,172,0.12)",
              border: isError
                ? "1px solid rgba(248,113,113,0.25)"
                : "1px solid rgba(134,239,172,0.25)",
            }}
          >
            {msg}
          </p>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            name="name"
            placeholder="Enter Full Name"
            value={visitor.name}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={visitor.email}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            type="text"
            name="username"
            placeholder="Choose Username"
            value={visitor.username}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={visitor.password}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            type="text"
            name="contact"
            placeholder="Enter Contact"
            value={visitor.contact}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <select
            name="gender"
            value={visitor.gender}
            onChange={handleChange}
            style={styles.select}
            required
          >
            <option value="" disabled style={styles.optionPlaceholder}>
              Select Gender
            </option>
            <option value="Male" style={styles.option}>Male</option>
            <option value="Female" style={styles.option}>Female</option>
            <option value="Other" style={styles.option}>Other</option>
          </select>

          <input
            type="text"
            name="location"
            placeholder="Enter Location"
            value={visitor.location}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <button type="submit" style={styles.button}>
            Register
          </button>
        </form>

        <p style={styles.bottomText}>
          Already have an account?{" "}
          <Link to="/visitor/login" style={styles.link}>
            Login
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
    width: "430px",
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
    fontSize: "34px",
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
    marginBottom: "18px",
    fontWeight: "600",
    padding: "12px 14px",
    borderRadius: "12px",
    fontSize: "14px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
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
  select: {
    padding: "14px 16px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.15)",
    background: "rgba(255,255,255,0.08)",
    color: "white",
    outline: "none",
    fontSize: "15px",
    appearance: "none",
    WebkitAppearance: "none",
    MozAppearance: "none",
    cursor: "pointer",
  },
  option: {
    backgroundColor: "#1e1b4b",
    color: "white",
  },
  optionPlaceholder: {
    backgroundColor: "#1e1b4b",
    color: "#cbd5e1",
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
    transition: "0.3s ease",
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

export default VisitorRegister;