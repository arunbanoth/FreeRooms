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
    <header className="navbar">
      <div className="navbar-brand">FreeRooms</div>

      <nav className="navbar-links">
        <Link className="navbar-link" to="/">
          Home
        </Link>

        {!user && (
          <>
            <Link className="navbar-link" to="/login">
              Login
            </Link>
            <Link className="navbar-link" to="/register">
              Register
            </Link>
          </>
        )}

        {user && user.role === "owner" && (
          <>
            <Link className="navbar-link" to="/add-property">
              Add Property
            </Link>
            <Link className="navbar-link" to="/my-listings">
              My Listings
            </Link>
          </>
        )}

        {user && user.role === "tenant" && (
          <Link className="navbar-link" to="/favorites">
            Favorites
          </Link>
        )}

        {user && (
          <button className="navbar-btn" onClick={logout}>
            Logout
          </button>
        )}
      </nav>
    </header>
  );
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Layout />
      <div className="app-container">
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
      </div>
    </BrowserRouter>
  );
}
