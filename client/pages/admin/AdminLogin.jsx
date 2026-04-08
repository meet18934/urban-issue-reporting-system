import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AdminLogin() {

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (token && role === "admin") {
      navigate("/admin/dashboard");
    }
  }, []);

  // const handleSubmit = (e) => {
  //   e.preventDefault();

  //   if (!formData.email || !formData.password) {
  //     setError("All fields are required");
  //     return;
  //   }

  //   if (
  //     formData.email === "admin@urban.com" &&
  //     formData.password === "admin123"
  //   ) {
  //     localStorage.setItem("adminToken", "admin-authenticated");
  //     navigate("/admin/dashboard");
  //   } else {
  //     setError("Invalid credentials");
  //   }
  // };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.email || !formData.password) {
    setError("All fields are required");
    return;
  }

  // ✅ FRONTEND CHECK (only allow admin credentials)
  if (
    formData.email !== "admin@urban.com" ||
    formData.password !== "admin123"
  ) {
    setError("Only admin can login here");
    return;
  }

  try {
    const res = await axios.post(
      "http://localhost:5000/api/auth/login",
      {
        email: formData.email,
        password: formData.password,
      }
    );

    // ✅ BACKEND ROLE CHECK (IMPORTANT)
    if (res.data.role !== "admin") {
      setError("Access denied. Not an admin.");
      return;
    }

    // ✅ STORE TOKEN
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("role", res.data.role);

    navigate("/admin/dashboard");

  } catch (err) {
    setError(err.response?.data?.message || "Login failed");
  }
};

  return (
    <div className="container d-flex align-items-center justify-content-center min-vh-100">

      <div className="row w-100 justify-content-center">

        <div className="col-md-5 col-lg-4">

          <div className="card glass shadow-lg">
            <div className="card-body p-4">


              


              {/* Title */}
              <div className="text-center mb-4">
                <i className="bi bi-shield-lock fs-1 mb-2"></i>
                <h3 className="fw-bold">Admin Portal</h3>
                <p className="muted-text mb-0">
                  Login to manage Urban complaints
                </p>
              </div>

              {error && (
                <div className="alert alert-danger py-2">
                  {error}
                </div>
              )}

              {/* Login Form */}
              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter admin email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                  />
                </div>

                <div className="d-grid">
                  <button className="btn btn-accent">
                    Login as Admin
                  </button>
                </div>

              </form>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminLogin;