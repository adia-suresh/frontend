import { useState, useEffect } from "react";

function Artist() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState("");
  const [artworks, setArtworks] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("artworks")) || [];
    setArtworks(stored);
  }, []);

  // Convert image to Base64
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result);
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const addArtwork = () => {
    if (!title || !price || !image || !stock) return;

    const newArtwork = {
      id: Date.now(),
      title,
      price: Number(price),
      stock: Number(stock), // 🔥 Stock added
      image
    };

    const updated = [...artworks, newArtwork];
    setArtworks(updated);
    localStorage.setItem("artworks", JSON.stringify(updated));

    setTitle("");
    setPrice("");
    setStock("");
    setImage("");
  };

  const deleteArtwork = (id) => {
    const updated = artworks.filter((art) => art.id !== id);
    setArtworks(updated);
    localStorage.setItem("artworks", JSON.stringify(updated));
  };

  return (
    <div style={styles.container}>
      <h1>Artist Dashboard</h1>

      <div style={styles.card}>
        <input
          placeholder="Artwork Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={styles.input}
        />

        <input
          type="number"
          placeholder="Number of Pieces Available"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          style={styles.input}
        />

        <input type="file" accept="image/*" onChange={handleImageUpload} />

        <button onClick={addArtwork} style={styles.button}>
          Upload Artwork
        </button>
      </div>

      <h3 style={{ marginTop: "40px" }}>My Artworks</h3>

      <div style={styles.gallery}>
        {artworks.map((art) => (
          <div key={art.id} style={styles.artCard}>
            <img src={art.image} alt={art.title} style={styles.image} />
            <h4>{art.title}</h4>
            <p>₹{art.price}</p>
            <p>
              {art.stock > 0 ? (
                <span style={{ color: "green" }}>
                  Available: {art.stock}
                </span>
              ) : (
                <span style={{ color: "red" }}>
                  Out of Stock ❌
                </span>
              )}
            </p>
            <button onClick={() => deleteArtwork(art.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "40px" },

  card: {
    width: "300px",
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },

  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc"
  },

  button: {
    padding: "10px",
    background: "#1e1e2f",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },

  gallery: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap"
  },

  artCard: {
    width: "200px",
    padding: "10px",
    background: "#f5f5f5",
    borderRadius: "10px"
  },

  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "8px"
  }
};

export default Artist;