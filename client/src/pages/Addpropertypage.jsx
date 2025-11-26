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
    <div className="addprop-wrapper">
      <h1 className="page-title addprop-title">Add Property</h1>

      <div className="addprop-card">
        <form className="addprop-form" onSubmit={handleSubmit}>
          {/* Title */}
          <div>
            <div className="addprop-label">Title:</div>
            <input
              className="addprop-input"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. 1BHK for rent in Ameerpet"
              required
            />
          </div>

          {/* Description */}
          <div>
            <div className="addprop-label">Description:</div>
            <textarea
              className="addprop-textarea"
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              placeholder="Short description (balcony, ventilation, etc.)"
            />
          </div>

          {/* City / State / Locality / Pincode */}
          <div className="addprop-row-2">
            <div>
              <div className="addprop-label">City:</div>
              <input
                className="addprop-input"
                name="city"
                value={form.city}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <div className="addprop-label">State:</div>
              <input
                className="addprop-input"
                name="state"
                value={form.state}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <div className="addprop-label">Locality:</div>
              <input
                className="addprop-input"
                name="locality"
                value={form.locality}
                onChange={handleChange}
              />
            </div>
            <div>
              <div className="addprop-label">Pincode:</div>
              <input
                className="addprop-input"
                name="pincode"
                value={form.pincode}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Rent / Deposit */}
          <div className="addprop-row-2">
            <div>
              <div className="addprop-label">Rent (₹):</div>
              <input
                className="addprop-input"
                name="rent"
                type="number"
                value={form.rent}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <div className="addprop-label">Deposit (₹):</div>
              <input
                className="addprop-input"
                name="deposit"
                type="number"
                value={form.deposit}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* PropertyType / Furnishing / PreferredTenants */}
          <div className="addprop-row-3">
            <div>
              <div className="addprop-label">Property Type:</div>
              <select
                className="addprop-select"
                name="propertyType"
                value={form.propertyType}
                onChange={handleChange}
              >
                <option value="private_room">Private Room</option>
                <option value="shared_room">Shared Room</option>
                <option value="entire_floor">Entire Floor</option>
              </select>
            </div>
            <div>
              <div className="addprop-label">Furnishing:</div>
              <select
                className="addprop-select"
                name="furnishing"
                value={form.furnishing}
                onChange={handleChange}
              >
                <option value="unfurnished">Unfurnished</option>
                <option value="semi">Semi</option>
                <option value="fully">Fully</option>
              </select>
            </div>
            <div>
              <div className="addprop-label">Preferred Tenants:</div>
              <select
                className="addprop-select"
                name="preferredTenants"
                value={form.preferredTenants}
                onChange={handleChange}
              >
                <option value="any">Any</option>
                <option value="family">Family</option>
                <option value="bachelors">Bachelors</option>
                <option value="students">Students</option>
              </select>
            </div>
          </div>

          <button type="submit" className="addprop-button">
            Add Property
          </button>
        </form>

        {message && <p className="addprop-message">{message}</p>}
      </div>
    </div>
  );
}
