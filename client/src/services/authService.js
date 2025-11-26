import axios from "axios";

const API = "http://localhost:5000/api/auth";

export async function registerUser(data) {
  return axios.post(`${API}/register`, data);
}

export async function loginUser(data) {
  return axios.post(`${API}/login`, data);
}
