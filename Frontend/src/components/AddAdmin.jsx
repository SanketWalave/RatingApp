import React, { useState } from "react";
import { addAdmin } from "../services/adminservices"; // ✅ match service name
import "./AddAdmin.css";

const AddAdmin = () => {
  const [formData, setFormData] = useState({
    uname: "",
    email: "",
    password: "",
    role: "admin",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const res = await addAdmin(formData); // ✅ call service
      setMessage(res.data.message || "Admin added successfully ✅");
      setFormData({ uname: "", email: "", password: "", role: "admin" });
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to add admin ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-admin-wrapper">
      <div className="add-admin-box">
        <h2>Add New Admin</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="uname"
            placeholder="Username"
            value={formData.uname}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        
          <select name="role" value={formData.role} onChange={handleChange}>
            <option value="admin">Admin</option>
            <option value="normaluser">Normal user</option>
          </select>

          <button type="submit" disabled={loading}>
            {loading ? "Adding..." : "Add Admin"}
          </button>
        </form>

        {message && <p className={`msg ${message.includes("❌") ? "error" : "success"}`}>{message}</p>}
      </div>
    </div>
  );
};

export default AddAdmin;
