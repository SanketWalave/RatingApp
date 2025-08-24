import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:7000/api/storeowner",
});

// Get store ratings + avg rating
export const getStoreRatings = (storeOwnerId) => {
  const token = localStorage.getItem("token");
  return api.get(`/ratings/${storeOwnerId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};
