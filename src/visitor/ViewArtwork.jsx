import { useEffect, useState } from "react";
import axios from "../api/axiosClient";

function ViewArtwork() {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [bookingId, setBookingId] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchArtworks = async () => {
    try {
      setLoading(true);
      const response = await axios.get("/visitorapi/viewartworks");
      setArtworks(response.data);
      setMessage("");
    } catch (error) {
      console.error("Error fetching artworks:", error);
      setMessage("Failed to load artworks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArtworks();
  }, []);

  const handleBook = async (art) => {
    if (!user || !user.id) {
      setMessage("Please login again");
      return;
    }

    try {
      setBookingId(art.id);

      const bookingData = {
        visitorId: user.id,
        artworkId: art.id,
        bookingDate: new Date().toISOString().split("T")[0],
        visitSlot: "General Slot",
        remarks: "Booked from visitor portal",
        finalPrice: art.price || 0,
        status: "BOOKED",
      };

      console.log("Sending booking NEW:", bookingData);

      const response = await axios.post("/visitorapi/book", bookingData);

      setMessage(response.data || "Artwork booked successfully");
    } catch (error) {
      console.error("Booking error:", error.response?.data || error.message);
      setMessage(error.response?.data || "Failed to book artwork");
    } finally {
      setBookingId(null);
    }
  };

  const filteredArtworks = artworks.filter((art) =>
    art.title?.toLowerCase().includes(search.toLowerCase()) ||
    art.category?.toLowerCase().includes(search.toLowerCase()) ||
    art.artistName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>Explore Artworks</h1>
      <p style={styles.subheading}>
        Browse stunning digital masterpieces curated for you
      </p>

      {message && <p style={styles.message}>{message}</p>}

      <input
        type="text"
        placeholder="Search artworks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      <div style={styles.grid}>
        {loading ? (
          <p style={styles.noData}>Loading artworks...</p>
        ) : filteredArtworks.length === 0 ? (
          <p style={styles.noData}>No artworks found.</p>
        ) : (
          filteredArtworks.map((art) => (
            <div key={art.id} style={styles.card}>
              <div style={styles.imageWrapper}>
                <img
                  src={
                    art.imageUrl ||
                    art.imageurl ||
                    "https://via.placeholder.com/250x250?text=No+Image"
                  }
                  alt={art.title}
                  style={styles.image}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://via.placeholder.com/250x250?text=Painting";
                  }}
                />
              </div>

              <div style={styles.content}>
                <h2 style={styles.title}>{art.title}</h2>
                <p style={styles.category}>{art.category || "Uncategorized"}</p>
                <p style={styles.price}>₹{art.price}</p>
                <p style={styles.stock}>Stock: {art.stock ?? 0}</p>

                <button
                  style={{
                    ...styles.button,
                    ...(bookingId === art.id ? styles.buttonDisabled : {}),
                  }}
                  onClick={() => handleBook(art)}
                  disabled={bookingId === art.id}
                >
                  {bookingId === art.id ? "Booking..." : "Book Painting"}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: "40px 20px",
    background: "linear-gradient(135deg, #0f172a, #1e1b4b, #111827)",
    color: "white",
    fontFamily: "Segoe UI, sans-serif",
  },
  heading: {
    textAlign: "center",
    fontSize: "50px",
    fontWeight: "800",
    marginBottom: "10px",
  },
  subheading: {
    textAlign: "center",
    color: "#cbd5e1",
    marginBottom: "25px",
    fontSize: "20px",
  },
  message: {
    textAlign: "center",
    color: "#86efac",
    marginBottom: "20px",
    fontWeight: "700",
    fontSize: "20px",
  },
  search: {
    display: "block",
    margin: "0 auto 40px auto",
    width: "60%",
    padding: "14px 18px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.15)",
    background: "rgba(255,255,255,0.08)",
    color: "white",
    outline: "none",
    fontSize: "16px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "30px",
    justifyContent: "center",
  },
  card: {
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: "26px",
    overflow: "hidden",
    backdropFilter: "blur(16px)",
    boxShadow: "0 12px 35px rgba(0,0,0,0.30)",
    maxWidth: "360px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
  },
  imageWrapper: {
    width: "100%",
    height: "280px",
    background: "#1e293b",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "18px",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
    borderRadius: "18px",
    backgroundColor: "#111827",
  },
  content: {
    padding: "22px",
  },
  title: {
    fontSize: "20px",
    fontWeight: "800",
    marginBottom: "8px",
  },
  category: {
    color: "#c084fc",
    marginBottom: "10px",
    fontSize: "15px",
  },
  price: {
    fontSize: "18px",
    fontWeight: "700",
    marginBottom: "8px",
  },
  stock: {
    color: "#cbd5e1",
    marginBottom: "18px",
    fontSize: "14px",
  },
  button: {
    width: "100%",
    padding: "14px",
    borderRadius: "14px",
    border: "none",
    background: "linear-gradient(90deg, #7c3aed, #ec4899)",
    color: "white",
    fontWeight: "700",
    cursor: "pointer",
    fontSize: "16px",
    transition: "0.3s ease",
  },
  buttonDisabled: {
    opacity: 0.7,
    cursor: "not-allowed",
  },
  noData: {
    textAlign: "center",
    width: "100%",
    fontSize: "18px",
    color: "#cbd5e1",
  },
};

export default ViewArtwork;