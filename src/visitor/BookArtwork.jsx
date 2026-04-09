import { useEffect, useState } from "react";
import axios from "../api/axiosClient";

function BookArtwork() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchBookings = async () => {
    if (!user) {
      setMessage("Please login first");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get(`/visitorapi/mybookings/${user.id}`);
      setBookings(response.data);
    } catch (error) {
      console.error(error);
      setMessage("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>My Bookings</h1>

      {message && <p style={styles.message}>{message}</p>}

      {loading ? (
        <p style={styles.noData}>Loading bookings...</p>
      ) : bookings.length === 0 ? (
        <p style={styles.noData}>No bookings found.</p>
      ) : (
        <div style={styles.grid}>
          {bookings.map((booking) => (
            <div key={booking.id} style={styles.card}>
              <div style={styles.imageWrapper}>
                <img
                  src={
                    booking.artwork?.imageUrl ||
                    booking.artwork?.imageurl ||
                    "https://via.placeholder.com/250x250?text=Painting"
                  }
                  alt={booking.artwork?.title}
                  style={styles.image}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://via.placeholder.com/250x250?text=Painting";
                  }}
                />
              </div>

              <div style={styles.content}>
                <h2 style={styles.title}>{booking.artwork?.title}</h2>
                <p style={styles.category}>{booking.artwork?.category}</p>
                <p style={styles.price}>₹{booking.finalPrice}</p>
                <p style={styles.status}>Status: {booking.status}</p>
                <p style={styles.date}>Date: {booking.bookingDate}</p>
                <p style={styles.slot}>Slot: {booking.visitSlot}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: "50px 20px",
    background: "linear-gradient(135deg, #0f172a, #1e1b4b, #111827)",
    color: "white",
    fontFamily: "Segoe UI, sans-serif",
  },
  heading: {
    textAlign: "center",
    fontSize: "48px",
    fontWeight: "800",
    marginBottom: "30px",
  },
  message: {
    textAlign: "center",
    color: "#f87171",
    marginBottom: "20px",
    fontWeight: "600",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "28px",
  },
  card: {
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: "22px",
    overflow: "hidden",
    backdropFilter: "blur(16px)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
    paddingBottom: "20px",
  },
  imageWrapper: {
    width: "100%",
    height: "250px",
    background: "#1e293b",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "15px",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
    borderRadius: "14px",
    backgroundColor: "#111827",
  },
  content: {
    padding: "18px",
  },
  title: {
    fontSize: "22px",
    fontWeight: "700",
    marginBottom: "6px",
  },
  category: {
    color: "#c084fc",
    marginBottom: "8px",
    fontSize: "15px",
  },
  price: {
    fontSize: "18px",
    fontWeight: "700",
    marginBottom: "8px",
  },
  status: {
    color: "#86efac",
    fontWeight: "700",
    marginBottom: "6px",
  },
  date: {
    color: "#cbd5e1",
    marginBottom: "4px",
    fontSize: "14px",
  },
  slot: {
    color: "#cbd5e1",
    fontSize: "14px",
  },
  noData: {
    textAlign: "center",
    fontSize: "18px",
    color: "#cbd5e1",
  },
};

export default BookArtwork;