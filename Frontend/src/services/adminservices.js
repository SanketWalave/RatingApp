import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:7000/api", // backend base URL
});

export const loginService = (email, password) => {
  return api.post("/admin/login", { email, password });
};




export const getRatingsWithShopName = () => {
  return api.get("/admin/getRatingsWithShopName");  // make sure your backend route is correct
};

export const addAdmin = (formData) => {
  return api.post("/admin/addAdmin", formData);  // ✅ send plain object
};

export const getUserList = () => {
  return api.get("/admin/getUsers");  // make sure your backend route is correct
};

export const addStore = (formData) => {
  return api.post("/admin/addStore", formData);  // ✅ send plain object
};

export const getStore = () => {
  return api.get("/admin/getStore");  // make sure your backend route is correct
};
export const getDatatoupdateUser = (id) => {
  console.log("Sending ID:", id);
  return api.get(`/admin/getDatatoupdateUser?id=${id}`);
};

export const updateUser=(formData)=>{
  console.log(formData);
  return api.post("/admin/updateUser",formData)
}
export const deleteUser = (id) => {
  console.log(id);
  return api.post("/admin/deleteUser", { id});
};

export const deleteStore = (storeId) => {
  return api.post("/admin/deleteStore", { storeId });  // send as { storeId }
};

