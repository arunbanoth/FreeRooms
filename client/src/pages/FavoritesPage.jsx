import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { getFavorites, removeFavorite } from "../services/favoriteService";

export default function FavoritesPage() {
  const { token } = useContext(AuthContext);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    loadFavorites();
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
    <div style={{ maxWidth: 900, margin: "20px auto", padding: "0 16px" }}>
      <h1>My Favorite Properties</h1>

      {favorites.length === 0 && <p>No favorites yet.</p>}

      <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 16 }}>
        {favorites.map((f) => (
          <div
            key={f._id}
            style={{
              border: "1px solid #ccc",
              padding: 12,
              borderRadius: 4,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <div>
              <h2>{f.property.title}</h2>
              <p>
                {f.property.city}, {f.property.state}
              </p>
              <p>Rent: ₹{f.property.rent}</p>
            </div>
            <button onClick={() => handleRemove(f.property._id)}>Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
}
