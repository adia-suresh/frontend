import { useEffect, useState } from "react";
import axios from "../api/axiosClient";

function ViewMyArtwork() {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchArtworks = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/artistapi/myartworks/${user.id}`);
      setArtworks(response.data);
    } catch (error) {
      console.error(error);
      setMessage("Failed to load artworks");
    } finally {
      setLoading(false);
    }
  };

  const deleteArtwork = async (id) => {
    const confirmDelete = window.confirm("Delete this artwork?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`/artistapi/deleteartwork/${id}`);
      setMessage("Artwork deleted successfully");
      fetchArtworks();
    } catch (error) {
      console.error(error);
      setMessage("Failed to delete artwork");
    }
  };

  useEffect(() => {
    if (user?.id) {
      fetchArtworks();
    }
  }, []);

  return (
    <div>
      <h1 className="page-title">My Artworks</h1>

      {message && <p className="success-msg">{message}</p>}

      <div className="table-card">
        {loading ? (
          <p>Loading artworks...</p>
        ) : artworks.length === 0 ? (
          <p>No artworks found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Image</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {artworks.map((art) => (
                <tr key={art.id}>
                  <td>{art.id}</td>
                  <td>{art.title}</td>
                  <td>{art.category}</td>
                  <td>₹{art.price}</td>
                  <td>{art.stock}</td>
                  <td>
                    <img
                      src={art.imageUrl || "https://via.placeholder.com/70x70?text=No+Image"}
                      alt={art.title}
                      style={{
                        width: "70px",
                        height: "70px",
                        objectFit: "cover",
                        borderRadius: "8px",
                      }}
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/70x70?text=No+Image";
                      }}
                    />
                  </td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => deleteArtwork(art.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default ViewMyArtwork;