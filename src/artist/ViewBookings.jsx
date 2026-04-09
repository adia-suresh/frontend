import { useEffect, useState } from "react";
import axios from "../api/axiosClient";

function ViewBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/artistapi/mybookings/${user.id}`);
      setBookings(response.data);
    } catch (error) {
      console.error(error);
      setMessage("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.id) {
      fetchBookings();
    }
  }, []);

  return (
    <div>
      <h2 className="page-title" style={{ fontSize: "1.8rem" }}>Artwork Bookings</h2>
      <p className="page-subtitle">See who booked your artworks.</p>

      {message && <p className="error-msg">{message}</p>}

      <div className="table-card">
        <div className="table-wrap">
          {loading ? (
            <div className="empty-state">Loading bookings...</div>
          ) : bookings.length === 0 ? (
            <div className="empty-state">No one has booked your artworks yet.</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Artwork</th>
                  <th>Visitor Name</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Quantity</th>
                  <th>Booking Date</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id}>
                    <td>{booking.id}</td>
                    <td>{booking.artwork?.title}</td>
                    <td>{booking.visitor?.name}</td>
                    <td>{booking.visitor?.username}</td>
                    <td>{booking.visitor?.email}</td>
                    <td>{booking.quantity ?? "-"}</td>
                    <td>{booking.bookingDate ?? "-"}</td>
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

export default ViewBookings;