import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      
      {/* Background Video */}
      <video autoPlay muted loop playsInline style={styles.video}>
        <source src="/gallery.mp4" type="video/mp4" />
      </video>

      {/* Navbar */}
      <nav style={styles.navbar}>
        <h2 style={styles.logo}>CanvasVault</h2>

        <div style={styles.navLinks}>
          <button style={styles.navButton} onClick={() => navigate("/login")}>
            Login
          </button>

          <button style={styles.navButton} onClick={() => navigate("/explore")}>
            Explore
          </button>
        </div>
      </nav>

      {/* Dark Overlay */}
      <div style={styles.overlay}></div>

      {/* Main Content */}
      <div style={styles.content}>

        {/* Cursive Artistic Line */}
        <p style={styles.cursiveText}>
          "Where imagination finds its canvas."
        </p>

        <h1 style={styles.title}>Discover Art Beyond Walls</h1>

        <p style={styles.subtitle}>
          Explore virtual exhibitions, connect with artists,
          and experience timeless masterpieces in a modern digital gallery.
        </p>

        <div style={styles.buttonGroup}>
          <button
            style={styles.primaryButton}
            onClick={() => navigate("/login")}
          >
            Get Started
          </button>

          <button
            style={styles.secondaryButton}
            onClick={() => navigate("/explore")}
          >
            Know More
          </button>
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
    zIndex: 0,
  },

  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0, 0, 0, 0.6)",
    zIndex: 1,
  },

  navbar: {
    position: "absolute",
    top: 0,
    width: "100%",
    padding: "20px 60px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "white",
    zIndex: 3,
  },

  logo: {
    fontSize: "24px",
    fontWeight: "700",
    letterSpacing: "1px",
  },

  navLinks: {
    display: "flex",
    gap: "20px",
  },

  navButton: {
    background: "transparent",
    border: "1px solid white",
    color: "white",
    padding: "8px 18px",
    borderRadius: "20px",
    cursor: "pointer",
    fontSize: "14px",
  },

  content: {
    position: "relative",
    zIndex: 2,
    color: "white",
    textAlign: "center",
    top: "50%",
    transform: "translateY(-50%)",
    padding: "20px",
  },

  cursiveText: {
    fontFamily: "'Great Vibes', cursive",
    fontSize: "42px",
    marginBottom: "15px",
    letterSpacing: "1px",
  },

  title: {
    fontSize: "56px",
    fontWeight: "700",
  },

  subtitle: {
    marginTop: "20px",
    fontSize: "18px",
    maxWidth: "600px",
    marginInline: "auto",
    lineHeight: "1.6",
  },

  buttonGroup: {
    marginTop: "30px",
    display: "flex",
    justifyContent: "center",
    gap: "20px",
  },

  primaryButton: {
    padding: "14px 30px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "white",
    color: "black",
    fontWeight: "600",
    cursor: "pointer",
  },

  secondaryButton: {
    padding: "14px 30px",
    borderRadius: "8px",
    border: "1px solid white",
    backgroundColor: "transparent",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
  },
};

export default Home;