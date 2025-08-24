import { useEffect, useState } from "react";
import { getRatingsWithShopName } from "../services/adminservices";

function ShopRatings() {
  const [ratings, setRatings] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getRatingsWithShopName()
      .then((res) => {
        setRatings(res.data);
      })
      .catch((err) => {
        console.error("Error fetching ratings:", err);
        setError("Failed to load ratings ❌");
      });
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Shop Ratings</h2>
      {error && <p style={styles.error}>{error}</p>}

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Shop Name</th>
            <th style={styles.th}>Address</th>
            <th style={styles.th}>Rating ⭐</th>
          </tr>
        </thead>
        <tbody>
          {ratings.map((item, index) => (
            <tr key={index}>
              <td style={styles.td}>{item.name}</td>
              <td style={styles.td}>{item.address}</td>
              <td style={styles.td}>{item.rating}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Simple CSS-in-JS
const styles = {
  container: {
    maxWidth: "700px",
    margin: "40px auto",
    padding: "20px",
    background: "#1e1e1e",
    borderRadius: "10px",
    color: "#fff",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  th: {
    borderBottom: "2px solid #444",
    padding: "10px",
    textAlign: "left",
  },
  td: {
    borderBottom: "1px solid #444",
    padding: "10px",
  },
  error: {
    color: "red",
    textAlign: "center",
    marginBottom: "10px",
  },
};

export default ShopRatings;
