import { useState } from "react";
import axiosClient from "../api/axiosClient";

function AddArtist() {
  const [artist, setArtist] = useState({
    username: "",
    password: "",
    name: "",
    email: "",
    contact: "",
    gender: "",
    specialization: "",
    bio: "",
  });

  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setArtist({ ...artist, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const payload = {
      username: artist.username.trim(),
      password: artist.password.trim(),
      name: artist.name.trim(),
      email: artist.email.trim(),
      contact: artist.contact.trim(),
      gender: artist.gender.trim(),
      specialization: artist.specialization.trim(),
      bio: artist.bio.trim(),
    };

    console.log("Payload being sent:", payload);

    if (
      !payload.username ||
      !payload.password ||
      !payload.name ||
      !payload.email ||
      !payload.contact ||
      !payload.gender ||
      !payload.specialization ||
      !payload.bio
    ) {
      setIsSuccess(false);
      setMessage("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);

      const response = await axiosClient.post("/adminapi/addartist", payload);

      setIsSuccess(true);
      setMessage(response.data || "Artist Added Successfully");

      setArtist({
        username: "",
        password: "",
        name: "",
        email: "",
        contact: "",
        gender: "",
        specialization: "",
        bio: "",
      });
    } catch (error) {
      console.error("Full Axios Error:", error);
      console.error("Backend Response:", error.response?.data);

      setIsSuccess(false);
      setMessage(
        error.response?.data?.message ||
          error.response?.data ||
          "Failed to register artist"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Register Artist</h1>
            <p style={styles.subtitle}>
              Add a new artist to your gallery network.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.grid}>
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={artist.username}
              onChange={handleChange}
              style={styles.input}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={artist.password}
              onChange={handleChange}
              style={styles.input}
              required
            />

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={artist.name}
              onChange={handleChange}
              style={styles.input}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={artist.email}
              onChange={handleChange}
              style={styles.input}
              required
            />

            <input
              type="text"
              name="contact"
              placeholder="Contact Number"
              value={artist.contact}
              onChange={handleChange}
              style={styles.input}
              required
            />

            <select
  name="gender"
  value={artist.gender}
  onChange={handleChange}
  style={{
    ...styles.input,
    color: artist.gender ? "white" : "rgba(255,255,255,0.35)",
    appearance: "none",
    WebkitAppearance: "none",
    MozAppearance: "none",
    cursor: "pointer",
  }}
  required
>
  <option value="" disabled hidden>
    Select Gender
  </option>
  <option value="Male" style={{ color: "white", backgroundColor: "#374151" }}>
    Male
  </option>
  <option value="Female" style={{ color: "white", backgroundColor: "#374151" }}>
    Female
  </option>
  <option value="Other" style={{ color: "white", backgroundColor: "#374151" }}>
    Other
  </option>
</select>
          </div>

          <input
            type="text"
            name="specialization"
            placeholder="Specialization (e.g. Abstract, Portrait, Digital Art)"
            value={artist.specialization}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <textarea
            name="bio"
            placeholder="Short Bio"
            value={artist.bio}
            onChange={handleChange}
            style={styles.textarea}
            rows="5"
            required
          />

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Adding Artist..." : "Add Artist"}
          </button>

          {message && (
            <div
              style={{
                ...styles.message,
                ...(isSuccess ? styles.successMessage : styles.errorMessage),
              }}
            >
              {message}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    width: "100%",
    padding: "30px",
    background:
      "radial-gradient(circle at top left, rgba(124,58,237,0.18), transparent 28%), radial-gradient(circle at top right, rgba(59,130,246,0.18), transparent 30%), linear-gradient(135deg, #0b1020 0%, #111827 50%, #0f172a 100%)",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    boxSizing: "border-box",
  },

  card: {
    width: "100%",
    maxWidth: "980px",
    borderRadius: "28px",
    padding: "36px",
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.12)",
    boxShadow: "0 25px 60px rgba(0,0,0,0.35)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "28px",
    flexWrap: "wrap",
    gap: "16px",
  },

  title: {
    margin: 0,
    fontSize: "clamp(32px, 4vw, 48px)",
    fontWeight: "800",
    color: "#f8fafc",
    letterSpacing: "-1px",
  },

  subtitle: {
    margin: "10px 0 0 0",
    color: "rgba(255,255,255,0.72)",
    fontSize: "17px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "18px",
  },

  input: {
    width: "100%",
    padding: "16px 18px",
    borderRadius: "18px",
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.09)",
    color: "white",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box",
    backdropFilter: "blur(10px)",
    opacity: 0.96,
    letterSpacing: "0.2px",
  },

  select: {
    width: "100%",
    padding: "16px 18px",
    borderRadius: "18px",
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.09)",
    color: "white",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box",
    backdropFilter: "blur(10px)",
    appearance: "none",
    WebkitAppearance: "none",
    MozAppearance: "none",
    opacity: 0.96,
  },

  textarea: {
    width: "100%",
    padding: "18px",
    borderRadius: "20px",
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.09)",
    color: "white",
    fontSize: "15px",
    outline: "none",
    resize: "vertical",
    minHeight: "140px",
    boxSizing: "border-box",
    backdropFilter: "blur(10px)",
    opacity: 0.96,
    letterSpacing: "0.2px",
  },

  button: {
    width: "100%",
    padding: "17px",
    borderRadius: "18px",
    border: "none",
    background: "linear-gradient(135deg, #7c3aed, #3b82f6)",
    color: "white",
    fontSize: "18px",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 18px 35px rgba(59,130,246,0.25)",
    transition: "0.25s ease",
    marginTop: "4px",
  },

  message: {
    padding: "15px 18px",
    borderRadius: "16px",
    fontSize: "15px",
    fontWeight: "500",
    border: "1px solid",
  },

  successMessage: {
    background: "rgba(34,197,94,0.12)",
    color: "#86efac",
    borderColor: "rgba(34,197,94,0.35)",
  },

  errorMessage: {
    background: "rgba(239,68,68,0.10)",
    color: "#fca5a5",
    borderColor: "rgba(239,68,68,0.35)",
  },
};

export default AddArtist;