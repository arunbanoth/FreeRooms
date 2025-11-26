import axios from "axios";

const API = "http://localhost:5000/api/favorites";

export function addFavorite(propertyId, token) {
  return axios.post(
    API,
    { propertyId },
    { headers: { Authorization: `Bearer ${token}` } }
  );
}

export function getFavorites(token) {
  return axios.get(API, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function removeFavorite(propertyId, token) {
  return axios.delete(`${API}/${propertyId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
