import axios from "axios";

// Vite proxies "/api" to the backend (see vite.config.js)
const api = axios.create({ baseURL: "/api" });

export const fetchItems = () => api.get("/items").then((r) => r.data);
export const createItem = (data) => api.post("/items", data).then((r) => r.data);
export const updateItem = (id, data) =>
  api.put(`/items/${id}`, data).then((r) => r.data);
export const deleteItem = (id) =>
  api.delete(`/items/${id}`).then((r) => r.data);
