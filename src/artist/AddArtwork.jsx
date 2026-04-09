import { useState } from "react";
import axios from "../api/axiosClient";

function AddArtwork() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [status, setStatus] = useState("Available");
  const [stock, setStock] = useState("");
  const [message, setMessage] = useState("");

  const artistData = JSON.parse(localStorage.getItem("user"));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!artistData || !artistData.id) {
      setMessage("Please login again");
      return;
    }

    if (Number(stock) <= 0) {
      setMessage("Stock must be greater than 0");
      return;
    }

    try {
      const artworkData = {
        title,
        category,
        description,
        price: Number(price),
        imageUrl,
        status,
        stock: Number(stock),
        artist: {
          id: artistData.id,
        },
      };

      console.log("Sending artwork:", artworkData);

      const response = await axios.post("/artistapi/addartwork", artworkData);

      setMessage(response.data || "Artwork added successfully");

      // Clear form
      setTitle("");
      setCategory("");
      setDescription("");
      setPrice("");
      setImageUrl("");
      setStatus("Available");
      setStock("");
    } catch (error) {
      console.error("Error adding artwork:", error.response?.data || error.message);
      setMessage("Failed to add artwork");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Add New Artwork</h1>

        {message && <p style={styles.message}>{message}</p>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Artwork Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={styles.input}
            required
          />

          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={styles.input}
            required
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={styles.textarea}
            required
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            style={styles.input}
            required
          />

          <input
            type="text"
            placeholder="Image URL"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            style={styles.input}
            required
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={styles.input}
          >
            <option value="Available">Available</option>
            <option value="Sold">Sold</option>
          </select>

          <input
            type="number"
            placeholder="Stock"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            style={styles.input}
            required
            min="1"
          />

          <button type="submit" style={styles.button}>
            Add Artwork
          </button>
        </form>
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
    padding: "30px",
    fontFamily: "Segoe UI, sans-serif",
  },
  card: {
    width: "100%",
    maxWidth: "600px",
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: "24px",
    padding: "35px",
    backdropFilter: "blur(16px)",
    boxShadow: "0 12px 35px rgba(0,0,0,0.30)",
  },
  heading: {
    textAlign: "center",
    color: "white",
    fontSize: "38px",
    fontWeight: "800",
    marginBottom: "20px",
  },
  message: {
    textAlign: "center",
    color: "#86efac",
    marginBottom: "20px",
    fontWeight: "700",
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
    fontSize: "16px",
  },
  textarea: {
    padding: "14px 16px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.15)",
    background: "rgba(255,255,255,0.08)",
    color: "white",
    outline: "none",
    fontSize: "16px",
    minHeight: "120px",
    resize: "vertical",
  },
  button: {
    padding: "14px",
    borderRadius: "14px",
    border: "none",
    background: "linear-gradient(90deg, #7c3aed, #ec4899)",
    color: "white",
    fontWeight: "700",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "10px",
  },
};

export default AddArtwork;