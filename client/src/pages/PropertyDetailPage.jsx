import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { getPropertyById } from "../services/propertyService";
import { AuthContext } from "../context/AuthContext";
import { addFavorite } from "../services/favoriteService";

export default function PropertyDetailPage() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [favMessage, setFavMessage] = useState("");
  const { user, token } = useContext(AuthContext);

  useEffect(() => {
    loadProperty();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function loadProperty() {
    try {
      const res = await getPropertyById(id);
      setProperty(res.data);
    } catch (err) {
      console.log("Error loading property", err);
    }
  }

  async function handleAddFavorite() {
    try {
      await addFavorite(id, token);
      setFavMessage("Saved to favorites");
    } catch (err) {
      setFavMessage("Error saving to favorites");
    }
  }

  if (!property) return <h2 style={{ padding: 20 }}>Loading...</h2>;

  return (
    <div style={{ padding: 20, maxWidth: 800, margin: "0 auto" }}>
      <h1>{property.title}</h1>
      <p>{property.description}</p>
      <p><strong>City:</strong> {property.city}</p>
      <p><strong>Rent:</strong> ₹{property.rent}</p>
      <p><strong>Deposit:</strong> ₹{property.deposit}</p>
      <p><strong>Furnishing:</strong> {property.furnishing}</p>
      <p><strong>Preferred Tenants:</strong> {property.preferredTenants}</p>

      <h3>Owner Details</h3>
      <p><strong>Name:</strong> {property.owner.name}</p>
      <p><strong>Phone:</strong> {property.owner.phone}</p>
      <p><strong>Email:</strong> {property.owner.email}</p>

      {/* Only tenants see the favorites button */}
      {user && user.role === "tenant" && (
        <div style={{ marginTop: 16 }}>
          <button onClick={handleAddFavorite}>Add to Favorites</button>
          {favMessage && <p>{favMessage}</p>}
        </div>
      )}
    </div>
  );
}
