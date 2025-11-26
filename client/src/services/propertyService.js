import axios from "axios";

const API = "http://localhost:5000/api/properties";

export async function getAllProperties(filters = {}) {
  return axios.get(API, { params: filters });
}

export async function getPropertyById(id) {
  return axios.get(`${API}/${id}`);
}

export async function getMyProperties(token) {
  return axios.get(`${API}/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateProperty(id, data, token) {
  return axios.put(`${API}/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function deleteProperty(id, token) {
  return axios.delete(`${API}/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}