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
    <div>
      <h1 className="page-title">Available Rooms & Floors</h1>
      <p className="page-subtitle">
        Search verified owner-listed rooms and floors across Indian cities.
      </p>

      {/* Filter bar */}
      <form className="filter-bar" onSubmit={handleFilterSubmit}>
        <input
          className="filter-input"
          name="city"
          placeholder="City (Hyderabad, Warangal...)"
          value={filters.city}
          onChange={handleChange}
        />

        <select
          className="filter-select"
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
          className="filter-input"
          name="minRent"
          type="number"
          placeholder="Min Rent"
          value={filters.minRent}
          onChange={handleChange}
        />

        <input
          className="filter-input"
          name="maxRent"
          type="number"
          placeholder="Max Rent"
          value={filters.maxRent}
          onChange={handleChange}
        />

        <div className="filter-actions">
          <button type="submit" className="btn">
            Search
          </button>
          <button type="button" className="btn secondary" onClick={handleClear}>
            Clear
          </button>
        </div>
      </form>

      {loading && <p>Loading...</p>}

      {!loading && properties.length === 0 && <p>No properties found.</p>}

      <div className="property-list">
        {properties.map((p) => (
          <div key={p._id} className="property-card">
            <div>
              <div className="property-title">{p.title}</div>
              <div className="property-location">
                {p.city}, {p.state}
              </div>
              <div className="property-meta">
                <strong>Rent:</strong> ₹{p.rent}
              </div>
              <div className="property-meta">
                <strong>Type:</strong> {p.propertyType}
              </div>
            </div>
            <div style={{ marginTop: 8 }}>
              <a className="property-link" href={`/property/${p._id}`}>
                View Details
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
