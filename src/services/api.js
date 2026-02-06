import axios from "axios";

// Determine the API base URL
// let baseURL = import.meta.env.VITE_API_URL;

// If not set in env, determine dynamically based on current location
// if (!baseURL) {
//   const protocol = window.location.protocol; // http: or https:
//   const hostname = window.location.hostname; // localhost, 127.0.0.1, or domain
//   const port = 8000; // Backend always runs on port 8000
//   baseURL = `${protocol}//${hostname}:${port}`;
// }

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Attach JWT if exists
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
