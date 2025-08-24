import React, { useState } from "react";
import { addStore } from "../services/adminservices"; // ✅ you already have this
import "./AddStore.css"; // optional styling

const AddStore = () => {
  const [formData, setFormData] = useState({
    storename: "",
    email: "",
    password: "",
    address: "",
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
      const res = await addStore(formData); // 👈 call service
      setMessage(res.data.message);
      setFormData({ storename: "", email: "", password: "", address: "" });
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to add store ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-store-wrapper">
      <div className="add-store-box">
        <h2>Add New Store</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="storename"
            placeholder="Store Name"
            value={formData.storename}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Store Email"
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
          <input
            type="text"
            name="address"
            placeholder="Store Address"
            value={formData.address}
            onChange={handleChange}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? "Adding..." : "Add Store"}
          </button>
        </form>

        {message && <p className="msg">{message}</p>}
      </div>
    </div>
  );
};

export default AddStore;
