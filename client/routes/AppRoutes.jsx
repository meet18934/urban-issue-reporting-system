import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import AdminProtectedRoute from "./AdminProtectedRoute";
import StaffProtectedRoute from "./StaffProtectedRoute";

// Citizen Pages
import Login from "../pages/citizen/Login";
import Register from "../pages/citizen/Register";
import Dashboard from "../pages/citizen/Dashboard";
import ReportIssue from "../pages/citizen/ReportIssue";
import MyIssues from "../pages/citizen/MyIssues";
import Profile from "../pages/citizen/Profile";
import Contact from "../pages/citizen/Contact";

// Admin Pages
import AdminLogin from "../pages/admin/AdminLogin";
import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageIssues from "../pages/admin/ManageIssues";
import AddStaff from "../pages/admin/AddStaff";
import ManageStaff from "../pages/admin/ManageStaff";

// Staff Pages
import StaffLogin from "../pages/staff/StaffLogin";
import StaffDashboard from "../pages/staff/StaffDashboard";
import AssignedIssues from "../pages/staff/AssignedIssues";

// <Route element={<ProtectedRoute />}>
//   <Route path="/dashboard" element={<Dashboard />} />
//   <Route path="/report" element={<ReportIssue />} />
//   <Route path="/my-issues" element={<MyIssues />} />
// </Route>

function AppRoutes() {
  return (
    <Routes>

      {/* Public Routes */}
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />


      {/* Citizen */}
      {/* <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} /> */}
       {/* Protected Citizen Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/report" element={<ReportIssue />} />
        <Route path="/my-issues" element={<MyIssues />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      {/* Admin */}
      <Route path="/admin" element={<AdminLogin />} />

      <Route path="/admin/dashboard" element={
        <AdminProtectedRoute>
          <AdminDashboard />
        </AdminProtectedRoute>
      }
      />

      <Route
        path="/admin/manage"
        element={
          <AdminProtectedRoute>
            <ManageIssues />
          </AdminProtectedRoute>
        }
      />

      <Route
        path="/admin/add-staff"
        element={
          <AdminProtectedRoute>
            <AddStaff />
          </AdminProtectedRoute>
        }
      />

      <Route
        path="/admin/staff"
        element={
          <AdminProtectedRoute>
            <ManageStaff />
          </AdminProtectedRoute>
        }
      />

      {/* Staff */}
      <Route path="/staff" element={<StaffLogin />} />
      {/* <Route path="/staff/dashboard" element={<StaffDashboard />} />
      <Route path="/staff/issues" element={<AssignedIssues />} /> */}

      <Route
        path="/staff/dashboard"
        element={
          <StaffProtectedRoute>
            <StaffDashboard />
          </StaffProtectedRoute>
        }
      />

      <Route
        path="/staff/issues"
        element={
          <StaffProtectedRoute>
            <AssignedIssues />
          </StaffProtectedRoute>
        }
      />


    </Routes>
  );
}

export default AppRoutes;