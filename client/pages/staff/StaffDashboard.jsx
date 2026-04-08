/* eslint-disable react-hooks/exhaustive-deps */
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";


function StaffDashboard() {

  const navigate = useNavigate();


  const [stats, setStats] = useState({
    assigned: 0,
    resolved: 0,
  });

  const token = localStorage.getItem("token");
  // Temporary stats (Later from MongoDB)
  // const stats = {
  //   assigned: 6,
  //   resolved: 3,
  // };

  useEffect(() => {
    if (!token) {
      navigate("/staff");
      return;
    }

    fetchStats();
  }, [token]);

  const fetchStats = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/issues/staff-stats",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStats(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/staff");
  };

  return (
    <div className="container mt-4">

      {/* Staff Control Panel */}
      <div className="card glass mb-4">
        <div className="card-body d-md-flex justify-content-between align-items-center">

          <div>
            <h3 className="mb-2">Staff Dashboard</h3>
            <p className="muted-text">
              View and resolve issues assigned by the administrator.
            </p>

            <Link to="/staff/issues" className="btn btn-accent me-2">
              View Assigned Issues
            </Link>

            <button
              className="btn btn-outline-light"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>

          <div className="text-center mt-4 mt-md-0">
            <h1 style={{ fontSize: "3rem" }}>👨‍🔧</h1>
          </div>

        </div>
      </div>

      {/* Statistics */}
      <div className="row g-4">

        <div className="col-md-6">
          <div className="card glass text-center h-100">
            <div className="card-body">

              <h5>Assigned Issues</h5>

              <h2 className="mt-3">{stats.assigned}</h2>

              <p className="muted-text small">
                Issues currently assigned to you
              </p>

            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card glass text-center h-100">
            <div className="card-body">

              <h5>Resolved Issues</h5>

              <h2 className="mt-3">{stats.resolved}</h2>

              <p className="muted-text small">
                Issues successfully resolved
              </p>

            </div>
          </div>
        </div>

      </div>

      {/* Instructions */}
      <div className="card glass mt-4">
        <div className="card-body">

          <h5>Staff Instructions</h5>

          <ul className="muted-text mt-3">
            <li>Check your assigned issues regularly.</li>
            <li>Visit the issue location and resolve the problem.</li>
            <li>Update the status to <b>Resolved</b> once completed.</li>
            <li>Ensure accurate resolution for better citizen service.</li>
          </ul>

        </div>
      </div>

    </div>
  );
}

export default StaffDashboard;