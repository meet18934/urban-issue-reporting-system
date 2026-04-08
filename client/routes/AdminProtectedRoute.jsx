import { Navigate } from "react-router-dom";

function AdminProtectedRoute({ children }) {
  const token = localStorage.getItem("token");   // ✅ FIXED
  const role = localStorage.getItem("role");     // ✅ ADDED

  if (!token) {
    return <Navigate to="/admin" replace />;
  }

  if (role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default AdminProtectedRoute;