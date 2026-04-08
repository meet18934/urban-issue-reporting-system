import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("token");
  const handleLogout = () => {
    localStorage.removeItem("token");
    // localStorage.removeItem("user");
    navigate("/");
  };
  return (
    <nav className="navbar navbar-expand-lg navbar-dark">
      <div className="container">
        <Link className="navbar-brand" to="/dashboard">
          Urban Issue Reporting
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarsExample"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarsExample">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/dashboard">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/report">
                Report Issue
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/my-issues">
                My Issues
              </Link>
              
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                Contact
              </Link>
              {/* <Link to="/contact" className="nav-link">
                Contact
              </Link> */}
            </li>
          </ul>

          {/* <div className="d-flex gap-2">
            <Link className="btn btn-outline-light btn-sm" to="/">
              Login
            </Link>
            <Link className="btn btn-accent btn-sm" to="/register">
              Register
            </Link>
          </div> */}

          {/* Right Side Buttons */}

          <div className="d-flex gap-2">

            {isLoggedIn ? (

              <button
                className="btn btn-danger btn-sm"
                onClick={handleLogout}
              >
                Logout
              </button>

            ) : (

              <>
                <Link className="btn btn-outline-light btn-sm" to="/">
                  Login
                </Link>

                <Link className="btn btn-accent btn-sm" to="/register">
                  Register
                </Link>
              </>

            )}

          </div>
          
        </div>
      </div>
    </nav>
  );
}

export default Navbar;