import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || "http://localhost:8000",
});

export const signUpUser = async (userData) => {
  const res = await API.post("/signup", userData);
  return res.data;
};

export const loginUser = async (credentials) => {
  const res = await API.post("/api/token/", credentials);
  return res.data;
};
