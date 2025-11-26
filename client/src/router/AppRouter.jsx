import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useContext } from "react";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import AddPropertyPage from "../pages/AddPropertypage";
import PropertyDetailPage from "../pages/PropertyDetailPage";
import MyListingsPage from "../pages/MyListingsPage";
import FavoritesPage from "../pages/FavoritesPage";
import ProtectedRoute from "../components/ProtectedRoute";
import { AuthContext } from "../context/AuthContext";

function Layout() {
  const { user, logout } = useContext(AuthContext);

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        borderBottom: "1px solid #ddd",
      }}
    >
      <h2>FreeRooms</h2>

      <nav style={{ display: "flex", gap: 12 }}>
        <Link to="/">Home</Link>

        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

        {user && user.role === "owner" && (
          <>
            <Link to="/add-property">Add Property</Link>
            <Link to="/my-listings">My Listings</Link>
          </>
        )}

        {user && user.role === "tenant" && (
          <Link to="/favorites">Favorites</Link>
        )}

        {user && (
          <button onClick={logout}>Logout</button>
        )}
      </nav>
    </header>
  );
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Layout />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/add-property"
          element={
            <ProtectedRoute ownerOnly={true}>
              <AddPropertyPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-listings"
          element={
            <ProtectedRoute ownerOnly={true}>
              <MyListingsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/favorites"
          element={
            <ProtectedRoute>
              <FavoritesPage />
            </ProtectedRoute>
          }
        />

        <Route path="/property/:id" element={<PropertyDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}
