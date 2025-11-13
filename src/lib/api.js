// src/lib/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000/api", // ✅ Adjust if your backend runs elsewhere
});

// Automatically attach JWT from localStorage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
