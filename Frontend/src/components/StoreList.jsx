import React, { useEffect, useState } from "react";
import { getStore, deleteStore } from "../services/adminservices"; 
import "./StoreList.css";

const StoreList = () => {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const res = await getStore();
        setStores(res.data);
      } catch (err) {
        console.error("Failed to fetch stores", err);
      }
    };
    fetchStores();
  }, []);
  
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this store?")) return;

    try {
      await deleteStore(id);
      alert("🗑️ Store deleted successfully!");
      setStores(stores.filter((s) => s.id !== id));
    } catch (err) {
      console.error("Delete failed", err);
      alert("❌ Failed to delete store");
    }
  };

  return (
    <div className="store-list-wrapper">
      <h2>📍 Stores</h2>
      <table className="store-table">
        <thead>
          <tr>
            <th>Store Name</th>
            <th>Email</th>
            <th>Address</th>
            <th>⭐ Avg Rating</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {stores.length > 0 ? (
            stores.map((store, index) => (
              <tr key={index}>
                <td>{store.name}</td>
                <td>{store.email}</td>
                <td>{store.address}</td>
                <td>{store.avgrating ?? "0.0"}</td>
                <td>
                  <button className="btn-delete" onClick={() => handleDelete(store.id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="no-data">
                No stores available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StoreList;
