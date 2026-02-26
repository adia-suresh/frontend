import { useState, useEffect } from "react";

function Admin() {
  const [users, setUsers] = useState([]);
  const [artworks, setArtworks] = useState([]);
  const [purchases, setPurchases] = useState([]);

  useEffect(() => {
    setUsers(JSON.parse(localStorage.getItem("users")) || []);
    setArtworks(JSON.parse(localStorage.getItem("artworks")) || []);
    setPurchases(JSON.parse(localStorage.getItem("purchases")) || []);
  }, []);

  const deleteArtwork = (id) => {
    const updated = artworks.filter(a => a.id !== id);
    setArtworks(updated);
    localStorage.setItem("artworks", JSON.stringify(updated));
  };

 const totalRevenue = purchases.reduce((sum, item) => {
  const cleanPrice = parseInt(item.price.toString().replace(/[^0-9]/g, ""));
  return sum + (cleanPrice || 0);
}, 0);

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Admin Dashboard</h1>

      {/* USERS */}
      <h3 style={{ marginTop: "30px" }}>All Users</h3>
      {users.length === 0 ? (
        <p>No users found</p>
      ) : (
        users.map((u, i) => (
          <div key={i}>
            {u.name} — {u.role}
          </div>
        ))
      )}

      {/* ARTWORKS */}
      <h3 style={{ marginTop: "30px" }}>All Artworks</h3>
      {artworks.length === 0 ? (
        <p>No artworks available</p>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {artworks.map(a => (
            <div
              key={a.id}
              style={{
                border: "1px solid #ccc",
                padding: "15px",
                width: "220px",
                borderRadius: "8px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
              }}
            >
              <img
                src={a.image}
                alt={a.title}
                style={{
                  width: "100%",
                  height: "150px",
                  objectFit: "cover",
                  borderRadius: "5px"
                }}
              />

              <h4 style={{ margin: "10px 0 5px" }}>{a.title}</h4>
              <p>₹{a.price}</p>

              <button
                onClick={() => deleteArtwork(a.id)}
                style={{
                  backgroundColor: "red",
                  color: "white",
                  border: "none",
                  padding: "6px 10px",
                  borderRadius: "4px",
                  cursor: "pointer"
                }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      {/* PURCHASES */}
      <h3 style={{ marginTop: "30px" }}>Purchases</h3>
      {purchases.length === 0 ? (
        <p>No purchases yet</p>
      ) : (
        purchases.map((p, i) => (
          <div key={i}>
            {p.title} — ₹{p.price}
          </div>
        ))
      )}

      {/* TOTAL REVENUE */}
      <h3 style={{ marginTop: "20px" }}>
        Total Revenue: ₹{totalRevenue}
      </h3>
    </div>
  );
}

export default Admin;