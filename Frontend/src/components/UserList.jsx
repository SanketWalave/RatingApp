import React, { useEffect, useState } from "react";
import { getUserList, getDatatoupdateUser, deleteUser } from "../services/adminservices"; 
import UpdateUserForm from "./UpdateUserForm";
import "./UserList.css";

const UsersList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null); // to store the user to edit

  const fetchUsers = async () => {
    try {
      const res = await getUserList();
      setUsers(res.data);
    } catch (err) {
      console.error("Failed to fetch users", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 🔹 When update button clicked
  const handleUpdate = async (id) => {
  try {
    const res = await getDatatoupdateUser(id);

    // check if your API returns array or object
    console.log("API response for update user:", res.data);

    const userData = Array.isArray(res.data) ? res.data[0] : res.data;

    setSelectedUser(userData); // this triggers showing the form
  } catch (err) {
    console.error("Failed to load user for update", err);
  }
};


  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await deleteUser(id);
      alert("🗑️ User deleted successfully!");
      setUsers(users.filter((u) => u.id !== id));
    } catch (err) {
      console.error("Delete failed", err);
      alert("❌ Failed to delete user");
    }
  };

  if (loading) return <p>Loading users...</p>;

  return (
    <div className="users-wrapper">
      <h2>Users List</h2>

      {/* 🔹 If a user is selected, show the update form */}
      {selectedUser ? (
  <UpdateUserForm 
    user={selectedUser}
    onClose={() => setSelectedUser(null)} 
    onUpdated={fetchUsers} 
  />
) : (
        <table className="users-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td>
                    <button className="btn-update" onClick={() => handleUpdate(u.id)}>Update</button>
                    <button className="btn-delete" onClick={() => handleDelete(u.id)}>Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">No users found</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default UsersList;
