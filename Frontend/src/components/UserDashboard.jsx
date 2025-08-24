import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getShops } from "../services/NormalUser";
import RatingComponent from "./RatingComponent"; // 👈 import component
import "./UserDashboard.css";

const UserDashboard = () => {
  const [shops, setShops] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchShops = async () => {
      try {
        const res = await getShops();
        setShops(res.data.shops);
      } catch (err) {
        console.error("Error fetching shops:", err);
      }
    };
    fetchShops();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const filteredShops = shops.filter(
    (shop) =>
      shop.name.toLowerCase().includes(search.toLowerCase()) ||
      shop.address.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="user-dashboard">
      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">User Dashboard</h1>
        <div className="nav-right">
          <div
            className="profile-menu"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            Profile ⬇
            {dropdownOpen && (
              <div className="dropdown">
                <p onClick={() => navigate("/changePassword")}>Reset Password</p>
                <p onClick={() => navigate("/profileInfo")}>
                  View Profile Info
                </p>
              </div>
            )}
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      {/* 🔍 Search Bar */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search by store name or address..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Shops Table */}
      <div className="shop-table-container">
        <table className="shop-table">
          <thead>
            <tr>
              <th>Store Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>⭐ Avg Rating</th>
              <th>📝 Your Rating</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredShops.length > 0 ? (
              filteredShops.map((shop) => (
                <tr key={shop.id}>
                  <td>{shop.name}</td>
                  <td>{shop.email}</td>
                  <td>{shop.address}</td>
                  <td>{shop.avgrating}</td>
                  <td>
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        style={{
                          color: i < shop.yourRating ? "gold" : "lightgray",
                          fontSize: "1.2rem",
                        }}
                      >
                        ★
                      </span>
                    ))}
                  </td>

                  <td>
                    <button
                      className="view-btn"
                      onClick={() => navigate(`/shop/${shop.id}/ratings`)}
                    >
                      View Ratings
                    </button>

                    {/* 👇 Directly render RatingComponent here */}
                    <RatingComponent
                      shopId={shop.id}
                      onSuccess={() => {
                        // Refresh shop list after rating submitted
                        getShops().then((res) => setShops(res.data.shops));
                      }}
                    />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={{ textAlign: "center", color: "gray" }}>
                  No shops found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserDashboard;
