import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./AdminDashboard.css"; // 👈 import css file

const AdminDashboard = () => {
  const [openBox, setOpenBox] = useState(null);

  const toggleBox = (box) => {
    setOpenBox(openBox === box ? null : box);
  };

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Admin Dashboard</h1>

      <div className="dashboard-grid">
        {/* Box 1 */}
        <div className="dashboard-box" onClick={() => toggleBox("box1")}>
          <h2>Users</h2>
          {openBox === "box1" && (
            <div className="dropdown-links">
              <Link to="/addAdmin">➕ Add User</Link>
              <Link to="/userList">👁 View Users</Link>
            </div>
          )}
        </div>

        {/* Box 2 */}
        <div className="dashboard-box" onClick={() => toggleBox("box2")}>
          <h2>Stores</h2>
          {openBox === "box2" && (
            <div className="dropdown-links">
              <Link to="/addStore">➕ Add Store</Link>
              <Link to="/getStore">👁 View Stores</Link>
            </div>
          )}
        </div>

        {/* Box 3 */}
        <div className="dashboard-box" onClick={() => toggleBox("box3")}>
          <h2>Ratings</h2>
          {openBox === "box3" && (
            <div className="dropdown-links">
              <Link to="/ratings/add">➕ Add Rating</Link>
              <Link to="/shopRatings">👁 View Ratings</Link>
            </div>
          )}
        </div>

        {/* Box 4 */}
        <div className="dashboard-box" onClick={() => toggleBox("box4")}>
          <h2>Reports</h2>
          {openBox === "box4" && (
            <div className="dropdown-links">
              <Link to="/reports/add">➕ Add Report</Link>
              <Link to="/reports/view">👁 View Reports</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
