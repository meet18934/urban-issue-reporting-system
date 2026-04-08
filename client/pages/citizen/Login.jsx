// import { Link, useNavigate } from "react-router-dom";
// import { useState } from "react";
// import Navbar from "../../components/Navbar";

// function Login() {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!email || !password) {
//       setError("All fields are required");
//       return;
//     }

//     // Temporary fake login
//     localStorage.setItem("token", "citizen-demo-token");

//     navigate("/dashboard");
//   };

//   return (
//     <>
//       <Navbar />

//       <div className="container d-flex justify-content-center align-items-center mt-5">
//         <div className="col-md-6 col-lg-5">
//           <div className="card glass">
//             <div className="card-body">
//               <div className="text-center mb-3">
//                 <h4>Citizen Login</h4>
//                 <p className="muted-text">
//                   Access your account to manage issues
//                 </p>
//               </div>

//               {error && (
//                 <div className="alert alert-danger py-2">{error}</div>
//               )}

//               <form onSubmit={handleSubmit}>
//                 <div className="mb-3">
//                   <label>Email</label>
//                   <input
//                     type="email"
//                     className="form-control"
//                     placeholder="you@example.com"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                   />
//                 </div>

//                 <div className="mb-3">
//                   <label>Password</label>
//                   <input
//                     type="password"
//                     className="form-control"
//                     placeholder="Enter password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                   />
//                 </div>

//                 <div className="d-grid">
//                   <button className="btn btn-accent">Login</button>
//                 </div>

//                 <div className="text-center mt-3">
//                   <small className="muted-text">
//                     Don’t have an account?{" "}
//                     <Link to="/register">Register</Link>
//                   </small>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Login;




import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (localStorage.getItem("token")) {
      navigate("/dashboard");
    }
  }, []);

//   if (localStorage.getItem("token")) {
//   navigate("/dashboard");
// }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("All fields are required");
      return;
    }

  try {
    const res = await axios.post(
      "http://127.0.0.1:5000/api/auth/login",
      { email, password }
    );

    // localStorage.setItem("token", "real-token");
    localStorage.setItem("token", res.data.token);

    // ✅ Store role (IMPORTANT)
    localStorage.setItem("role", res.data.role);
    // localStorage.setItem("user", JSON.stringify(res.data.user));

    // navigate("/dashboard");
    setSuccess("Login successful! Redirecting...");

    setTimeout(() => {
      navigate("/dashboard");
    }, 1000);
  } catch (err) {
    setError(err.response?.data?.message || "Login failed");
  }
};


  return (
    <>
      <Navbar />

      <div
        className="container d-flex justify-content-center align-items-center"
        style={{ minHeight: "85vh" }}
      >
        <div className="col-md-6 col-lg-5">
          <div className="card glass p-4">
            <div className="card-body">

              {/* Header */}
              <div className="text-center mb-4">
                <h3 className="fw-semibold">Welcome back</h3>
                <p className="muted-text">
                  Sign in to manage reports and track issues
                </p>
              </div>

              {error && (
                <div className="alert alert-danger py-2">{error}</div>
              )}

              <form onSubmit={handleSubmit}>

                {/* Email */}
                <div className="mb-3">
                  <label className="mb-1">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                {/* Password */}
                <div className="mb-2 d-flex justify-content-between">
                  <label>Password</label>
                  <small className="muted-text">Need help?</small>
                </div>

                <div className="mb-3">
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                {/* Login Button */}
                <div className="d-grid mb-3">
                  <button className="btn btn-accent py-2">
                    Sign in
                  </button>
                </div>

                {success && (
                  <div className="alert alert-success py-2 mt-1">
                    {success}
                  </div>
                )}

                {/* Remember + Create */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div>
                    <input type="checkbox" className="form-check-input me-2" />
                    <small className="muted-text">Remember me</small>
                  </div>

                  <Link to="/register" className="muted-text">
                    Create account
                  </Link>
                </div>

                {/* Social Login */}
                <div className="text-center mb-2">
                  <small className="muted-text">Or sign in with</small>
                </div>

                <div className="d-flex justify-content-center gap-3">
                  <button
                    type="button"
                    className="btn btn-outline-light btn-sm"
                  >
                    Google
                  </button>

                  {/* <button
                    type="button"
                    className="btn btn-outline-light btn-sm"
                  >
                    GitHub
                  </button> */}
                </div>

              </form>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;