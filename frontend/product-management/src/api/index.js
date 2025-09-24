import axios from "axios";

const API_URL = "http://localhost:5000";

export const categoryAPI = {
  getAll: () => axios.get(`${API_URL}/categories`),
  get: (id) => axios.get(`${API_URL}/categories/${id}`),
  create: (data) => axios.post(`${API_URL}/categories`, data),
  update: (id, data) => axios.put(`${API_URL}/categories/${id}`, data),
  delete: (id) => axios.delete(`${API_URL}/categories/${id}`),
};

export const productAPI = {
  getAll: () => axios.get(`${API_URL}/products`),
  get: (id) => axios.get(`${API_URL}/products/${id}`),
  create: (data) => axios.post(`${API_URL}/products`, data),
  update: (id, data) => axios.put(`${API_URL}/products/${id}`, data),
  delete: (id) => axios.delete(`${API_URL}/products/${id}`),
};
