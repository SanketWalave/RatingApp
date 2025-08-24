import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getStoreRatings } from "../services/StoreOwner"; // 👈 service to fetch ratings
import { changePassword } from "../services/NormalUser"; // 👈 reuse same service
import "./StoreOwnerDashboard.css"; // optional for styling

const StoreOwnerDashboard = () => {
  const navigate = useNavigate();
  const [ratings, setRatings] = useState([]);
  const [avgRating, setAvgRating] = useState(0);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  // For password change
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [changing, setChanging] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  // Fetch ratings on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getStoreRatings(user.id); // 👈 storeOwner id
        setRatings(response.data.ratings);
        setAvgRating(response.data.avgRating);
      } catch (err) {
        setMessage(err.response?.data?.message || "Error fetching ratings");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user.id]);

  // Handle password change
  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setMessage("");

    if (newPassword !== confirmPassword) {
      setMessage("❌ New passwords do not match!");
      return;
    }

    try {
      setChanging(true);
      const response = await changePassword(user.email, oldPassword, newPassword);
      setMessage(`✅ ${response.data.message}`);
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setMessage(err.response?.data?.message || "❌ Error changing password");
    } finally {
      setChanging(false);
    }
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/"); // back to login
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2>Welcome, {user?.email}</h2>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </header>

      <section className="ratings-section">
        <h3>Your Store Ratings</h3>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <>
            <p>
              ⭐ Average Rating:{" "}
              <strong>{avgRating ? avgRating.toFixed(1) : "0"}</strong>
            </p>
            <table className="ratings-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Rating</th>
                </tr>
              </thead>
              <tbody>
                {ratings.length > 0 ? (
                  ratings.map((r, index) => (
                    <tr key={index}>
                      <td>{r.userName || "Anonymous"}</td>
                      <td>{r.rating} ⭐</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="2">No ratings yet</td>
                  </tr>
                )}
              </tbody>
            </table>
          </>
        )}
      </section>

      <section className="password-section">
        <h3>Change Password</h3>
        <form onSubmit={handlePasswordChange} className="password-form">
          <input
            type="password"
            placeholder="Old Password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Confirm New Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          <button type="submit" disabled={changing}>
            {changing ? "Changing..." : "Change Password"}
          </button>
        </form>
      </section>

      {message && <p className="message">{message}</p>}
    </div>
  );
};

export default StoreOwnerDashboard;
