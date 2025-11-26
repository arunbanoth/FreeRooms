import { useEffect, useState } from "react";
import { getAllProperties } from "../services/propertyService";

export default function HomePage() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    city: "",
    propertyType: "",
    minRent: "",
    maxRent: "",
  });

  useEffect(() => {
    loadProperties();
  }, []);

  async function loadProperties(customFilters = {}) {
    try {
      setLoading(true);
      const res = await getAllProperties(customFilters);
      setProperties(res.data.properties);
    } catch (err) {
      console.log("Error fetching properties:", err);
    } finally {
      setLoading(false);
    }
  }

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    loadProperties(filters);
  };

  const handleClear = () => {
    const cleared = { city: "", propertyType: "", minRent: "", maxRent: "" };
    setFilters(cleared);
    loadProperties(cleared);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Available Rooms & Floors</h1>

      {/* Filter bar */}
      <form
        onSubmit={handleFilterSubmit}
        style={{
          display: "flex",
          gap: 10,
          marginTop: 15,
          marginBottom: 20,
          flexWrap: "wrap",
        }}
      >
        <input
          name="city"
          placeholder="City (Hyderabad, Warangal...)"
          value={filters.city}
          onChange={handleChange}
        />

        <select
          name="propertyType"
          value={filters.propertyType}
          onChange={handleChange}
        >
          <option value="">Any Type</option>
          <option value="private_room">Private Room</option>
          <option value="shared_room">Shared Room</option>
          <option value="entire_floor">Entire Floor</option>
        </select>

        <input
          name="minRent"
          type="number"
          placeholder="Min Rent"
          value={filters.minRent}
          onChange={handleChange}
          style={{ width: 100 }}
        />

        <input
          name="maxRent"
          type="number"
          placeholder="Max Rent"
          value={filters.maxRent}
          onChange={handleChange}
          style={{ width: 100 }}
        />

        <button type="submit">Search</button>
        <button type="button" onClick={handleClear}>
          Clear
        </button>
      </form>

      {loading && <h3>Loading...</h3>}

      {!loading && properties.length === 0 && <p>No properties found!</p>}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 20,
          marginTop: 10,
        }}
      >
        {properties.map((p) => (
          <div
            key={p._id}
            style={{
              border: "1px solid #ccc",
              padding: 15,
              borderRadius: 5,
            }}
          >
            <h2>{p.title}</h2>
            <p>
              {p.city}, {p.state}
            </p>
            <p>
              <strong>Rent:</strong> ₹{p.rent}
            </p>
            <p>
              <strong>Type:</strong> {p.propertyType}
            </p>
            <a href={`/property/${p._id}`}>View Details</a>
          </div>
        ))}
      </div>
    </div>
  );
}
