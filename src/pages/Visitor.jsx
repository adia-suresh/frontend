import { useEffect, useState } from "react";

function Visitor() {
  const [artworks, setArtworks] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const storedArt = JSON.parse(localStorage.getItem("artworks")) || [];
    const storedPurchases =
      JSON.parse(localStorage.getItem("purchases")) || [];

    setArtworks(storedArt);
    setPurchases(storedPurchases);
  }, []);

  const buy = (art) => {
    const updatedArtworks = artworks.map((a) => {
      if (a.id === art.id) {
        const currentStock =
          a.stock !== undefined ? a.stock : 1;

        if (currentStock <= 0) return a;

        return { ...a, stock: currentStock - 1 };
      }
      return a;
    });

    localStorage.setItem(
      "artworks",
      JSON.stringify(updatedArtworks)
    );
    setArtworks(updatedArtworks);

    const updatedPurchases = [...purchases, art];
    localStorage.setItem(
      "purchases",
      JSON.stringify(updatedPurchases)
    );
    setPurchases(updatedPurchases);

    alert("Purchase Successful!");
  };

  const filteredArtworks = artworks.filter((art) =>
    art.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h1>Visitor Gallery</h1>

      {/* Search */}
      <input
        placeholder="Search artworks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      {/* Artwork Grid */}
      <div style={styles.gallery}>
        {filteredArtworks.length === 0 ? (
          <p>No artworks available.</p>
        ) : (
          filteredArtworks.map((art) => {
            const stock =
              art.stock !== undefined ? art.stock : 1;

            return (
              <div key={art.id} style={styles.card}>
                <img
                  src={art.image}
                  alt={art.title}
                  style={styles.image}
                />

                <h3>{art.title}</h3>
                <p>₹{art.price}</p>

                <p>
                  Stock: <strong>{stock}</strong>
                </p>

                {stock === 0 ? (
                  <span style={{ color: "red" }}>
                    Out of Stock
                  </span>
                ) : (
                  <button
                    onClick={() => buy(art)}
                    style={styles.button}
                  >
                    Buy
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Purchase History */}
      <h2 style={{ marginTop: "50px" }}>
        My Purchase History
      </h2>

      {purchases.length === 0 ? (
        <p>No purchases yet.</p>
      ) : (
        purchases.map((p, i) => (
          <div key={i} style={styles.historyCard}>
            <img
              src={p.image}
              alt={p.title}
              style={styles.historyImage}
            />
            <div>
              <strong>{p.title}</strong>
              <p>₹{p.price}</p>
            </div>
          </div>
        ))
      )}

      {/* Virtual Tour */}
      <h2 style={{ marginTop: "50px" }}>
        Virtual Tour
      </h2>

      <iframe
        width="100%"
        height="400"
        src="https://www.youtube.com/embed/oxHnRfhDmrk"
        title="Virtual Tour"
        style={{ borderRadius: "12px" }}
      />
    </div>
  );
}

/* ================== STYLES ================== */

const styles = {
  container: {
    padding: "40px",
    fontFamily: "Arial"
  },

  search: {
    padding: "10px",
    width: "300px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    marginBottom: "20px"
  },

  gallery: {
    display: "flex",
    flexWrap: "wrap",
    gap: "25px"
  },

  card: {
    width: "250px",
    background: "#f5f5f5",
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    textAlign: "center"
  },

  image: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
    borderRadius: "10px",
    marginBottom: "10px"
  },

  button: {
    marginTop: "10px",
    padding: "8px 15px",
    background: "#1e1e2f",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },

  historyCard: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginTop: "15px",
    background: "#f0f0f0",
    padding: "10px",
    borderRadius: "10px"
  },

  historyImage: {
    width: "80px",
    height: "80px",
    objectFit: "cover",
    borderRadius: "8px"
  }
};

export default Visitor;