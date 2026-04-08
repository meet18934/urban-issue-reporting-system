import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function StaffLogin() {

  const navigate = useNavigate();

  const [staff, setStaff] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setStaff({
      ...staff,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!staff.email || !staff.password) {
      setError("All fields are required");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email: staff.email,
          password: staff.password,
        }
      );

      // ✅ ONLY ALLOW STAFF
      if (res.data.role !== "staff") {
        setError("Access denied. Not a staff member.");
        return;
      }

      // ✅ STORE JWT
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      navigate("/staff/dashboard");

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
                <i className="bi bi-person-badge fs-1 mb-2"></i>
                <h3 className="fw-bold">Staff Portal</h3>
                <p className="muted-text mb-0">
                  Urban Issue Resolution Panel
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
                    placeholder="Enter staff email"
                    value={staff.email}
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
                    value={staff.password}
                    onChange={handleChange}
                  />
                </div>

                <div className="d-grid">
                  <button className="btn btn-accent">
                    Login as Staff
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

export default StaffLogin;