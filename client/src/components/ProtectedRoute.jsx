import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, ownerOnly = false }) {
  const { user } = useContext(AuthContext);

  if (!user) return <Navigate to="/login" />;

  if (ownerOnly && user.role !== "owner") {
    return <Navigate to="/" />;
  }

  return children;
}
