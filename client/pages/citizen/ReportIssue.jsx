import { useState } from "react";
import Navbar from "../../components/Navbar";
import axios from "axios"; // ✅ added

function ReportIssue() {

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    ward: "",
    location: "",
    description: "",
    // image: null,
  });

  // const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // const handleChange = (e) => {
  //   // if (e.target.name === "image") {
  //   //   const file = e.target.files[0];
  //   //   setFormData({ ...formData, image: file });
  //   //   setPreview(URL.createObjectURL(file));
  //   // } else {
  //   //   setFormData({
  //   //     ...formData,
  //   //     [e.target.name]: e.target.value,
  //   //   });
  //   // }
  //   if (e.target.name === "image") {
  //     const file = e.target.files[0];

  //     setFormData({ ...formData, image: file });

  //     // if (file) {
  //     //   setPreview(URL.createObjectURL(file));
  //     // } else {
  //     //   setPreview(null);
  //     // }

  //   } else {
  //     setFormData({
  //       ...formData,
  //       [e.target.name]: e.target.value,
  //     });
  //   }
  // };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    const { title, category, ward, location, description} = formData;

    if (!title || !category || !ward || !location || !description) {
      setError("All fields are required");
      setSuccess("");
      return;
    }

    try {
      const token = localStorage.getItem("token");


      // const data = new FormData();
      // data.append("title", title);
      // data.append("category", category);
      // data.append("ward", ward);
      // data.append("location", location);
      // data.append("description", description);
      // // ✅ Only append image if exists
      // if (image) {
      //   data.append("image", image);
      // }

      // ✅ Send only required fields (backend currently supports these)
    
      await axios.post(
        "http://localhost:5000/api/issues",
        {
          title,
          category,
          ward,
          location,
          description,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      
      );

      setSuccess("Issue reported successfully!");
      setError("");

      // Reset form
      setFormData({
        title: "",
        category: "",
        ward: "",
        location: "",
        description: "",
        // image: null,
      });

      // setPreview(null);

    } catch (err) {
      console.log(err.response?.data || err.message);
      setError(err.response?.data?.message || "Error submitting issue");
      setSuccess("");
    }
  };
      
      
      // Reset form
      // setFormData({
      //   title: "",
      //   category: "",
      //   ward: "",
      //   location: "",
      //   description: "",
      //   image: null,
        // image: imageUrl, // ✅ added
//         let imageUrl = null;

          // if (formData.image) {
          //   const data = new FormData();
          //   data.append("file", formData.image);
          //   data.append("upload_preset", "YOUR_UPLOAD_PRESET");

          //   const uploadRes = await axios.post(
          //     "https://api.cloudinary.com/v1_1/YOUR_CLOUD_NAME/image/upload",
          //     data
          //   );

          //   imageUrl = uploadRes.data.secure_url;
          // }
  //     });

  //     setPreview(null);

  //   } catch (err) {
  //     console.log(err);
  //     setError(err.response?.data?.message || "Error submitting issue");
  //     setSuccess("");
  //   }
  // };


  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <div className="card glass">
          <div className="card-body">

            <h4 className="mb-3">Report New Issue</h4>

            {error && <div className="alert alert-danger py-2">{error}</div>}
            {success && <div className="alert alert-success py-2">{success}</div>}

            <form onSubmit={handleSubmit}>

              {/* Title */}
              <div className="mb-3">
                <label>Issue Title</label>
                <input
                  type="text"
                  name="title"
                  className="form-control"
                  placeholder="e.g. Street light not working"
                  value={formData.title}
                  onChange={handleChange}
                />
              </div>

              {/* Category */}
              <div className="mb-3">
                <label>Category</label>
                <select
                  name="category"
                  className="form-control"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option value="">Select Category</option>
                  <option>Road</option>
                  <option>Water Supply</option>
                  <option>Electricity</option>
                  <option>Garbage</option>
                  <option>Drainage</option>
                </select>
              </div>

              {/* Ward */}
              <div className="mb-3">
                <label>Ward Number</label>
                <input
                  type="text"
                  name="ward"
                  className="form-control"
                  placeholder="Enter ward number"
                  value={formData.ward}
                  onChange={handleChange}
                />
              </div>

              {/* Location */}
              <div className="mb-3">
                <label>Exact Location</label>
                <input
                  type="text"
                  name="location"
                  className="form-control"
                  placeholder="Street name / Landmark"
                  value={formData.location}
                  onChange={handleChange}
                />
              </div>

              {/* Description */}
              <div className="mb-3">
                <label>Description</label>
                <textarea
                  name="description"
                  rows="3"
                  className="form-control"
                  placeholder="Describe the issue clearly..."
                  value={formData.description}
                  onChange={handleChange}
                ></textarea>
              </div>

              {/* Image Upload */}
              {/* <div className="mb-3">
                <label>Upload Image (optional)</label>
                <input
                  type="file"
                  name="image"
                  className="form-control"
                  accept="image/*"
                  onChange={handleChange}
                />
              </div> */}

              {/* Preview */}
              {/* {preview && (
                <div className="mb-3 text-center">
                  <img
                    src={preview}
                    alt="Preview"
                    className="img-fluid rounded"
                    style={{ maxHeight: "200px" }}
                  />
                </div>
              )} */}

              <div className="d-grid ">
                <button className="mt-2 btn btn-accent">
                  Submit Issue
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default ReportIssue;