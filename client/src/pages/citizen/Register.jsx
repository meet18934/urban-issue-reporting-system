/* eslint-disable react-hooks/exhaustive-deps */
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import axios from "axios";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (localStorage.getItem("token")) {
      navigate("/dashboard");
    }
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const { name, email, password, confirmPassword } = formData;

  if (!name || !email || !password || !confirmPassword) {
    setError("All fields are required");
    return;
  }

  if (password !== confirmPassword) {
    setError("Passwords do not match");
    return;
  }

  try {
    const res = await axios.post(
      "http://127.0.0.1:5000/api/auth/register",
      { name, email, password }
    );

    // localStorage.setItem("token", "real-token");
    localStorage.setItem("user", JSON.stringify(res.data.user));

    // navigate("/");
    setSuccess("Register successful! Redirecting to login...");

    // Clear form (optional)
    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

    // Redirect after 2 seconds
    setTimeout(() => {
      navigate("/");
    }, 2000);
  } catch (err) {
    setError(err.response?.data?.message || "Error");
  }
};

  return (
    <>
      <Navbar />

      <div className="container d-flex justify-content-center align-items-center mt-5">
        <div className="col-md-6 col-lg-5">
          <div className="card glass">
            <div className="card-body">
              <div className="text-center mb-3">
                <h4>Create Account</h4>
                <p className="muted-text">
                  Register to report and track issues
                </p>
              </div>

              

              {error && (
                <div className="alert alert-danger py-2">{error}</div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label>Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    placeholder="Enter full name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label>Email</label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label>Password</label>
                  <input
                    type="password"
                    className="form-control"
                    name="password"
                    placeholder="Minimum 6 characters"
                    value={formData.password}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label>Confirm Password</label>
                  <input
                    type="password"
                    className="form-control"
                    name="confirmPassword"
                    placeholder="Re-enter password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />
                </div>

                <div className="d-grid">
                  <button className="btn btn-accent">Register</button>
                </div>

                {success && (
                  <div className="alert alert-success py-2 mt-2">
                    {success}
                  </div>
                )}

                <div className="text-center mt-3">
                  <small className="muted-text">
                    Already have an account?{" "}
                    <Link to="/">Login</Link>
                  </small>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Register;