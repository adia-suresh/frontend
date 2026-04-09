import { useEffect, useState } from "react";
import axios from "../api/axiosClient";

function ViewBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchBookings = async () => {
    try {
      const res = await axios.get("/adminapi/allbookings");
      setBookings(res.data);
    } catch (err) {
      console.error(err);
      setMessage("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div>
      <h1 className="page-title">All Bookings</h1>

      {message && <p className="error-msg">{message}</p>}

      <div className="table-card">
        {loading ? (
          <p>Loading...</p>
        ) : bookings.length === 0 ? (
          <p>No bookings found</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Artwork</th>
                <th>Artist</th>
                <th>Visitor</th>
                <th>Price</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td>{b.id}</td>
                  <td>{b.artwork?.title}</td>
                  <td>{b.artwork?.artist?.username}</td>
                  <td>{b.visitor?.username}</td>
                  <td>₹{b.artwork?.price}</td>
                  <td>{b.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default ViewBookings;