import React, { useState } from "react";
import { updateUser } from "../services/adminservices"; // you already have this in service
import "./UpdateUserForm.css";

const UpdateUserForm = ({ user, onClose, onUpdated }) => {
  const [formData, setFormData] = useState({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    password:user.password
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateUser(formData);
      alert("✅ User updated successfully!");
      onUpdated(); // refresh list
      onClose();   // close form
    } catch (err) {
      console.error("Update failed", err);
      alert("❌ Failed to update user");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="update-user-form">
      <h2>Update User</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        <input type="hidden" name="role" value={formData.role} onChange={handleChange} required/>
        <input type="text" name="password" value={formData.password} onChange={handleChange} required/>

          
       
        <div className="form-actions">
          <button type="submit" disabled={loading}>
            {loading ? "Updating..." : "Update"}
          </button>
          <button type="button" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default UpdateUserForm;
