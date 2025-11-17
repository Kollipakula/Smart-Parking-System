import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api/admin" });

// For attaching token automatically
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("adminToken");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export const adminLogin = (data) => API.post("/login", data);
export const getDashboard = () => API.get("/dashboard");
