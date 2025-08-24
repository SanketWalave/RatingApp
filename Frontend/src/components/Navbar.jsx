import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{ 
      display: "flex", 
      justifyContent: "space-between", 
      alignItems: "center",
      padding: "12px 24px", 
      background: "#282c34", 
      color: "white" 
    }}>
      {/* Logo */}
      <div style={{ fontWeight: "bold", fontSize: "20px" }}>
        <h1>⭐ RatingApp</h1>
      </div>

      {/* Links */}
      <div>
        <Link to="/" style={{ color: "white", marginRight: "20px", textDecoration: "none" }}>
         Logout
        </Link>
        
        <Link to="/login" style={{ color: "white", textDecoration: "none" }}>
          Login
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
