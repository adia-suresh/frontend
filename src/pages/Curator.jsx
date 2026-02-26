import { useState, useEffect } from "react";

function Curator() {
  const [name, setName] = useState("");
  const [insight, setInsight] = useState("");
  const [exhibitions, setExhibitions] = useState([]);
  const [artworks, setArtworks] = useState([]);
  const [selectedArt, setSelectedArt] = useState("");

  useEffect(() => {
    const storedEx =
      JSON.parse(localStorage.getItem("exhibitions")) || [];
    const storedArt =
      JSON.parse(localStorage.getItem("artworks")) || [];

    setExhibitions(storedEx);
    setArtworks(storedArt);
  }, []);

  const addExhibition = () => {
    if (!name || !insight) return;

    const newEx = {
      id: Date.now(),
      name,
      insight,
      artwork: selectedArt
    };

    const updated = [...exhibitions, newEx];

    setExhibitions(updated);
    localStorage.setItem(
      "exhibitions",
      JSON.stringify(updated)
    );

    setName("");
    setInsight("");
    setSelectedArt("");
  };

  const deleteExhibition = (id) => {
    const updated = exhibitions.filter(ex => ex.id !== id);
    setExhibitions(updated);
    localStorage.setItem(
      "exhibitions",
      JSON.stringify(updated)
    );
  };

  return (
    <div style={styles.container}>
      <h1>Curator Panel</h1>

      {/* Create Exhibition */}
      <div style={styles.formCard}>
        <input
          placeholder="Exhibition Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
        />

        <textarea
          placeholder="Cultural Insight / Description"
          value={insight}
          onChange={(e) => setInsight(e.target.value)}
          style={styles.textarea}
        />

        <select
          value={selectedArt}
          onChange={(e) => setSelectedArt(e.target.value)}
          style={styles.input}
        >
          <option value="">Select Artwork</option>
          {artworks.map((art) => (
            <option key={art.id} value={art.title}>
              {art.title}
            </option>
          ))}
        </select>

        <button onClick={addExhibition} style={styles.button}>
          Create Exhibition
        </button>
      </div>

      {/* Exhibition List */}
      <h2 style={{ marginTop: "50px" }}>
        Organized Exhibitions
      </h2>

      <div style={styles.grid}>
        {exhibitions.map((ex) => (
          <div key={ex.id} style={styles.card}>
            <h3>{ex.name}</h3>
            <p>{ex.insight}</p>
            {ex.artwork && (
              <p>
                <strong>Featured Artwork:</strong> {ex.artwork}
              </p>
            )}

            <button
              onClick={() => deleteExhibition(ex.id)}
              style={styles.deleteButton}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
  },

  formCard: {
    width: "400px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    background: "#f5f5f5",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
  },

  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },

  textarea: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    minHeight: "80px"
  },

  button: {
    padding: "10px",
    background: "#1e1e2f",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },

  grid: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    marginTop: "20px"
  },

  card: {
    width: "280px",
    background: "#ffffff",
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
  },

  deleteButton: {
    marginTop: "10px",
    padding: "6px 12px",
    background: "crimson",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default Curator;