import { useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

export default function AddPropertyPage() {
  const { token } = useContext(AuthContext);

  const [form, setForm] = useState({
    title: "",
    description: "",
    city: "",
    state: "",
    locality: "",
    pincode: "",
    rent: "",
    deposit: "",
    propertyType: "private_room",
    furnishing: "unfurnished",
    preferredTenants: "any",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await axios.post("http://localhost:5000/api/properties", form, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setMessage("Property added successfully!");

      // clear form
      setForm({
        title: "",
        description: "",
        city: "",
        state: "",
        locality: "",
        pincode: "",
        rent: "",
        deposit: "",
        propertyType: "private_room",
        furnishing: "unfurnished",
        preferredTenants: "any",
      });
    } catch (err) {
      console.log(err);
      setMessage(
        err.response?.data?.message || "Error adding property. Try again."
      );
    }
  };

  return (
    <div
      style={{
        maxWidth: 900,
        margin: "20px auto",
        padding: "0 16px",
      }}
    >
      <h1 style={{ marginBottom: 16 }}>Add Property</h1>
      {message && <p style={{ marginBottom: 12 }}>{message}</p>}

      <form onSubmit={handleSubmit}>
        {/* Title */}
        <div style={{ marginBottom: 8 }}>
          <label>
            Title:
            <br />
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              style={{ width: "100%" }}
              placeholder="e.g. 1BHK for rent in Ameerpet"
              required
            />
          </label>
        </div>

        {/* Description */}
        <div style={{ marginBottom: 8 }}>
          <label>
            Description:
            <br />
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              style={{ width: "100%" }}
              placeholder="Short description (balcony, ventilation, etc.)"
            />
          </label>
        </div>

        {/* City / State / Locality / Pincode */}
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
                value={form.city}
                onChange={handleChange}
                style={{ width: "100%" }}
                required
              />
            </label>
          </div>

          <div>
            <label>
              State:
              <br />
              <input
                name="state"
                value={form.state}
                onChange={handleChange}
                style={{ width: "100%" }}
                required
              />
            </label>
          </div>

          <div>
            <label>
              Locality:
              <br />
              <input
                name="locality"
                value={form.locality}
                onChange={handleChange}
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
                value={form.pincode}
                onChange={handleChange}
                style={{ width: "100%" }}
              />
            </label>
          </div>
        </div>

        {/* Rent / Deposit */}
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
                value={form.rent}
                onChange={handleChange}
                style={{ width: "100%" }}
                required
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
                value={form.deposit}
                onChange={handleChange}
                style={{ width: "100%" }}
              />
            </label>
          </div>
        </div>

        {/* PropertyType / Furnishing / PreferredTenants */}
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
                value={form.propertyType}
                onChange={handleChange}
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
                value={form.furnishing}
                onChange={handleChange}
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
                value={form.preferredTenants}
                onChange={handleChange}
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

        <button type="submit" style={{ width: "100%", marginTop: 8 }}>
          Add Property
        </button>
      </form>
    </div>
  );
}
