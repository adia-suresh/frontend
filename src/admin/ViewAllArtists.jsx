import { useEffect, useState } from "react";
import axios from "../api/axiosClient";

function ViewAllArtists() {
  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchArtists = async () => {
    try {
      setLoading(true);
      const response = await axios.get("/adminapi/viewartists");
      setArtists(response.data);
    } catch (error) {
      console.error(error);
      setMessage("Failed to load artists");
    } finally {
      setLoading(false);
    }
  };

  const deleteArtist = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this artist?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`/adminapi/deleteartist/${id}`);
      setMessage("Artist deleted successfully");
      fetchArtists();
    } catch (error) {
      console.error(error);
      setMessage("Failed to delete artist");
    }
  };

  useEffect(() => {
    fetchArtists();
  }, []);

  return (
    <div>
      <h2 className="page-title" style={{ fontSize: "1.8rem" }}>All Artists</h2>
      <p className="page-subtitle">Manage all registered artists from one place.</p>

      {message && <p className="success-msg">{message}</p>}

      <div className="table-card">
        <div className="table-wrap">
          {loading ? (
            <div className="empty-state">Loading artists...</div>
          ) : artists.length === 0 ? (
            <div className="empty-state">No artists found.</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Username</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Contact</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {artists.map((artist) => (
                  <tr key={artist.id}>
                    <td>{artist.id}</td>
                    <td>{artist.username}</td>
                    <td>{artist.name}</td>
                    <td>{artist.email}</td>
                    <td>{artist.contact}</td>
                    <td>
                      <button className="delete-btn" onClick={() => deleteArtist(artist.id)}>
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
    </div>
  );
}

export default ViewAllArtists;