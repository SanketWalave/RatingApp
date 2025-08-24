import React from "react";
import { Link } from "react-router-dom";
const Home = () => {
  
  return (
    <div>
      {/* Navbar */}
      

      {/* Hero Section */}
      <section style={styles.hero}>
        <h1>Welcome to RatingApp</h1>
        <p>Rate shops, check reviews, and discover the best places near you.</p>
        <Link to="/login" style={styles.ctaBtn}>Get Started</Link>
      </section>
    </div>
  );
};

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    background: "#1e1e1e",
    color: "#fff",
  },
  logo: {
    fontSize: "20px",
    fontWeight: "bold",
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    fontSize: "16px",
    fontWeight: "500",
  },
  hero: {
    textAlign: "center",
    padding: "100px 20px",
    background: "#f4f4f4",
  },
  ctaBtn: {
    display: "inline-block",
    marginTop: "20px",
    padding: "10px 20px",
    background: "#1e1e1e",
    color: "#fff",
    borderRadius: "5px",
    textDecoration: "none",
  },
};

export default Home;
