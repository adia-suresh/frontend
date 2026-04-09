import { useEffect, useState } from "react";
import axios from "../api/axiosClient";

function ViewAllArtworks() {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArtworks = async () => {
      try {
        const response = await axios.get("/adminapi/viewartworks");
        setArtworks(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchArtworks();
  }, []);

  return (
    <div>
      <h2 className="page-title" style={{ fontSize: "1.8rem" }}>All Artworks</h2>
      <p className="page-subtitle">Browse every uploaded artwork across your platform.</p>

      <div className="table-card">
        <div className="table-wrap">
          {loading ? (
            <div className="empty-state">Loading artworks...</div>
          ) : artworks.length === 0 ? (
            <div className="empty-state">No artworks found.</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Artist</th>
                </tr>
              </thead>
              <tbody>
                {artworks.map((artwork) => (
                  <tr key={artwork.id}>
                    <td>{artwork.id}</td>
                    <td>{artwork.title}</td>
                    <td>{artwork.category}</td>
                    <td>₹{artwork.price}</td>
                    <td>{artwork.artist?.name || artwork.artist?.username}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default ViewAllArtworks;