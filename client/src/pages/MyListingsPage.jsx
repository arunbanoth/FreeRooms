import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import {
  getMyProperties,
  deleteProperty,
  updateProperty,
} from "../services/propertyService";

export default function MyListingsPage() {
  const { token } = useContext(AuthContext);
  const [properties, setProperties] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadMyProperties();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function loadMyProperties() {
    try {
      const res = await getMyProperties(token);
      setProperties(res.data.properties);
    } catch (err) {
      console.log("Error loading my properties:", err);
    }
  }

  function startEdit(property) {
    setEditingId(property._id);
    setEditForm({
      title: property.title || "",
      description: property.description || "",
      city: property.city || "",
      state: property.state || "",
      locality: property.locality || "",
      pincode: property.pincode || "",
      rent: property.rent || "",
      deposit: property.deposit || "",
      propertyType: property.propertyType || "private_room",
      furnishing: property.furnishing || "unfurnished",
      preferredTenants: property.preferredTenants || "any",
    });
    setMessage("");
  }

  function handleEditChange(e) {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  }

  async function saveEdit(id) {
    try {
      const res = await updateProperty(id, editForm, token);
      setMessage("Listing updated successfully.");
      setEditingId(null);
      setProperties((prev) =>
        prev.map((p) => (p._id === id ? res.data.property : p))
      );
    } catch (err) {
      console.log(err);
      setMessage("Error updating listing.");
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this listing permanently?")) return;
    try {
      await deleteProperty(id, token);
      setMessage("Listing deleted.");
      setProperties((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.log(err);
      setMessage("Error deleting listing.");
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setEditForm({});
  }

  return (
    <div className="mylist-wrapper">
      <h1 className="page-title mylist-title">My Listings</h1>
      {message && (
        <p style={{ textAlign: "center", marginBottom: 12 }}>{message}</p>
      )}

      {properties.length === 0 && (
        <p style={{ textAlign: "center" }}>
          You have not added any listings yet.
        </p>
      )}

      <div className="mylist-list">
        {properties.map((p) => (
          <div key={p._id} className="property-card">
            {editingId === p._id ? (
              /* ---------- EDIT MODE ---------- */
              <div>
                <h2 style={{ marginTop: 0, marginBottom: 12 }}>Edit Listing</h2>

                <div style={{ marginBottom: 8 }}>
                  <label>
                    Title:
                    <br />
                    <input
                      name="title"
                      value={editForm.title}
                      onChange={handleEditChange}
                      style={{ width: "100%" }}
                    />
                  </label>
                </div>

                <div style={{ marginBottom: 8 }}>
                  <label>
                    Description:
                    <br />
                    <textarea
                      name="description"
                      value={editForm.description}
                      onChange={handleEditChange}
                      rows={3}
                      style={{ width: "100%" }}
                    />
                  </label>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 8,
                    marginBottom: 8,
                  }}
                >
                  <div>
                    <label>
                      City:
                      <br />
                      <input
                        name="city"
                        value={editForm.city}
                        onChange={handleEditChange}
                        style={{ width: "100%" }}
                      />
                    </label>
                  </div>
                  <div>
                    <label>
                      State:
                      <br />
                      <input
                        name="state"
                        value={editForm.state}
                        onChange={handleEditChange}
                        style={{ width: "100%" }}
                      />
                    </label>
                  </div>
                  <div>
                    <label>
                      Locality:
                      <br />
                      <input
                        name="locality"
                        value={editForm.locality}
                        onChange={handleEditChange}
                        style={{ width: "100%" }}
                      />
                    </label>
                  </div>
                  <div>
                    <label>
                      Pincode:
                      <br />
                      <input
                        name="pincode"
                        value={editForm.pincode}
                        onChange={handleEditChange}
                        style={{ width: "100%" }}
                      />
                    </label>
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 8,
                    marginBottom: 8,
                  }}
                >
                  <div>
                    <label>
                      Rent (₹):
                      <br />
                      <input
                        name="rent"
                        type="number"
                        value={editForm.rent}
                        onChange={handleEditChange}
                        style={{ width: "100%" }}
                      />
                    </label>
                  </div>
                  <div>
                    <label>
                      Deposit (₹):
                      <br />
                      <input
                        name="deposit"
                        type="number"
                        value={editForm.deposit}
                        onChange={handleEditChange}
                        style={{ width: "100%" }}
                      />
                    </label>
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    gap: 8,
                    marginBottom: 12,
                  }}
                >
                  <div>
                    <label>
                      Property Type:
                      <br />
                      <select
                        name="propertyType"
                        value={editForm.propertyType}
                        onChange={handleEditChange}
                        style={{ width: "100%" }}
                      >
                        <option value="private_room">Private Room</option>
                        <option value="shared_room">Shared Room</option>
                        <option value="entire_floor">Entire Floor</option>
                      </select>
                    </label>
                  </div>
                  <div>
                    <label>
                      Furnishing:
                      <br />
                      <select
                        name="furnishing"
                        value={editForm.furnishing}
                        onChange={handleEditChange}
                        style={{ width: "100%" }}
                      >
                        <option value="unfurnished">Unfurnished</option>
                        <option value="semi">Semi</option>
                        <option value="fully">Fully</option>
                      </select>
                    </label>
                  </div>
                  <div>
                    <label>
                      Preferred Tenants:
                      <br />
                      <select
                        name="preferredTenants"
                        value={editForm.preferredTenants}
                        onChange={handleEditChange}
                        style={{ width: "100%" }}
                      >
                        <option value="any">Any</option>
                        <option value="family">Family</option>
                        <option value="bachelors">Bachelors</option>
                        <option value="students">Students</option>
                      </select>
                    </label>
                  </div>
                </div>

                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    className="mylist-btn"
                    type="button"
                    onClick={() => saveEdit(p._id)}
                  >
                    Save
                  </button>
                  <button
                    className="mylist-btn secondary"
                    type="button"
                    onClick={cancelEdit}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              /* ---------- VIEW MODE ---------- */
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <div>
                  <h2 style={{ marginTop: 0 }}>{p.title}</h2>
                  <p>
                    {p.city}, {p.state}
                  </p>
                  <p>
                    <b>Rent:</b> ₹{p.rent}
                  </p>
                </div>

                <div className="mylist-actions">
                  <button
                    className="mylist-btn"
                    type="button"
                    onClick={() => startEdit(p)}
                  >
                    Edit
                  </button>
                  <button
                    className="mylist-btn danger"
                    type="button"
                    onClick={() => handleDelete(p._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
