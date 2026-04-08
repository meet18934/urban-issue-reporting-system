import { useState } from "react";
import axios from "axios";

function AddStaff() {

  const [formData, setFormData] = useState({
    name:"",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/users/add-staff",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage("✅ Staff added successfully");
      setFormData({name:"", email: "", password: "" });

    } catch (err) {
      setMessage(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="container mt-4">

      <div className="card glass">
        <div className="card-body">

          <h4>Add Staff</h4>

          {message && <p>{message}</p>}

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
                <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Staff Name"
                    value={formData.name}
                    onChange={handleChange}
                />
                </div>

            <div className="mb-3">
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Staff Email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <input
                type="password"
                name="password"
                className="form-control"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <button className="btn btn-accent">
              Add Staff
            </button>

          </form>

        </div>
      </div>

    </div>
  );
}

export default AddStaff;