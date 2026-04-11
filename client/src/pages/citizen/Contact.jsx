/* eslint-disable no-unused-vars */
import { useState } from "react";
import Navbar from "../../components/Navbar";
import axios from "axios"; 

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const { name, email, message } = formData;

  try {
    await axios.post("http://localhost:5000/api/contact", formData);

    setSuccess("Message sent successfully!");
    setError("");
  } catch (err) {
    setError("Something went wrong");
  }

  if (!name || !email || !message) {
    setError("All fields are required");
    setSuccess("");
    return;
  }

  try {
    const res = await axios.post(
      "http://localhost:5000/api/contact",
      {
        name,
        email,
        message,
      }
    );

    setSuccess("Your message has been sent successfully!");
    setError("");

    setFormData({
      name: "",
      email: "",
      message: "",
    });

  } catch (err) {
    console.log(err);
    setError(err.response?.data?.message || "Error sending message");
    setSuccess("");
  }
};

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <div className="row justify-content-center">

          <div className="col-md-8">
            <div className="card glass">
              <div className="card-body">

                <h4 className="mb-3 text-center">
                  Contact Urban Issue Reporting & Resolution System
                </h4>

                <p className="muted-text text-center">
                  Have questions or suggestions? Send us a message.
                </p>

                {error && <div className="alert alert-danger py-2">{error}</div>}
                {success && <div className="alert alert-success py-2">{success}</div>}

                <form onSubmit={handleSubmit}>

                  <div className="mb-3">
                    <label>Your Name</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label>Message</label>
                    <textarea
                      name="message"
                      rows="4"
                      className="form-control"
                      placeholder="Write your message..."
                      value={formData.message}
                      onChange={handleChange}
                    ></textarea>
                  </div>

                  <div className="d-grid">
                    <button className="btn btn-accent">
                      Send Message
                    </button>
                  </div>

                </form>

              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default Contact;