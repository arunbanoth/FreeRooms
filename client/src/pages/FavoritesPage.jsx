import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { getFavorites, removeFavorite } from "../services/favoriteService";

export default function FavoritesPage() {
  const { token } = useContext(AuthContext);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    loadFavorites();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function loadFavorites() {
    const res = await getFavorites(token);
    setFavorites(res.data.favorites);
  }

  async function handleRemove(propertyId) {
    await removeFavorite(propertyId, token);
    setFavorites((prev) => prev.filter((f) => f.property._id !== propertyId));
  }

  return (
    <div className="favorites-wrapper">
      <h1 className="page-title favorite-title">My Favorite Properties</h1>

      {favorites.length === 0 && (
        <p style={{ textAlign: "center" }}>No favorites yet.</p>
      )}

      <div className="favorite-list">
        {favorites.map((f) => (
          <div key={f._id} className="property-card favorite-card">
            <div className="favorite-content">
              <div className="property-title">{f.property.title}</div>
              <div className="property-location">
                {f.property.city}, {f.property.state}
              </div>
              <div className="property-meta">
                <strong>Rent:</strong> ₹{f.property.rent}
              </div>
            </div>

            <button
              className="favorite-remove-btn"
              onClick={() => handleRemove(f.property._id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
