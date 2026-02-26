import { useNavigate } from "react-router-dom";

function Explore() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.title}>About ArtVerse</h1>

        <p style={styles.text}>
          ArtVerse was founded with a vision to bridge the gap between
          traditional art galleries and the digital world. Our platform
          allows artists, curators, and visitors to experience art in
          immersive virtual spaces.
        </p>

        <p style={styles.text}>
          From classical paintings to modern digital creations,
          ArtVerse celebrates creativity across generations. We host
          curated exhibitions, support emerging artists, and bring
          global audiences together through technology.
        </p>

        <button
          style={styles.button}
          onClick={() => navigate("/login")}
        >
          Go to Login
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    width: "100%",
    background: "linear-gradient(135deg, #2c3e50, #4ca1af)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px",
  },
  content: {
    maxWidth: "800px",
    color: "white",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  title: {
    fontSize: "42px",
    fontWeight: "700",
  },
  text: {
    fontSize: "18px",
    lineHeight: "1.6",
  },
  button: {
    marginTop: "20px",
    padding: "14px 28px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "white",
    color: "#2c3e50",
    fontWeight: "600",
    cursor: "pointer",
  },
};

export default Explore;