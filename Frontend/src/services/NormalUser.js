import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:7000/api/normaluser", // backend base URL
});

export const registerService = (uname, email, address, password) => {
  return api.post("/register", { uname, email, address, password });
};

export const getShops = () => {
  return api.get("/getShops");
};

export const addShopRating = async (shopId, rating) => {
  try {
    const token = localStorage.getItem("token"); // get token from localStorage
    if (!token) {
      throw new Error("No token found, please login again.");
    }

    const response = await api.post(
      "/addShopRating", // ✅ correct path
      { shopId, rating }, // no userId required, backend extracts from token
      {
        headers: {
          Authorization: `Bearer ${token}`, // ✅ attach token
        },
      }
    );

    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Server error" };
  }
};

export const changePassword=(email,oldPassword, newPassword)=>{
    return api.post("/changePassword",{email,oldPassword, newPassword})
}
