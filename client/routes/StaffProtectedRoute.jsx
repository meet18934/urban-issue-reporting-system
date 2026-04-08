import { Navigate } from "react-router-dom";

function StaffProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) {
    return <Navigate to="/staff" />;
  }

  if (role !== "staff") {
    return <Navigate to="/" />;
  }

  return children;
}

export default StaffProtectedRoute;