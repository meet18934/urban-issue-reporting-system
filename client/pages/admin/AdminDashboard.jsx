/* eslint-disable react-hooks/exhaustive-deps */
// import { Link } from "react-router-dom";

// function AdminDashboard() {
//   return (
//     <div className="container mt-4">

//       <div className="card glass mb-4">
//         <div className="card-body">
//           <h3>Admin Dashboard</h3>
//           <p className="muted-text">
//             Monitor all reported issues and manage system operations.
//           </p>

//           <Link to="/admin/manage" className="btn btn-accent mt-2">
//             Manage Issues
//           </Link>
//         </div>
//       </div>

//       <div className="row g-4">

//         <div className="col-md-4">
//           <div className="card glass text-center">
//             <div className="card-body">
//               <h5>Total Issues</h5>
//               <h2>--</h2>
//             </div>
//           </div>
//         </div>

//         <div className="col-md-4">
//           <div className="card glass text-center">
//             <div className="card-body">
//               <h5>Pending</h5>
//               <h2>--</h2>
//             </div>
//           </div>
//         </div>

//         <div className="col-md-4">
//           <div className="card glass text-center">
//             <div className="card-body">
//               <h5>Resolved</h5>
//               <h2>--</h2>
//             </div>
//           </div>
//         </div>

//       </div>

//     </div>
//   );
// }

// export default AdminDashboard;







import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const navigate = useNavigate();

  // Temporary stats (Later from MongoDB)
  // const stats = {
  //   total: 25,
  //   pending: 8,
  //   inProgress: 10,
  //   resolved: 7,
  // };
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });
  const token = localStorage.getItem("token");


  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/issues/stats",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStats(res.data);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };



  const handleLogout = () => {
    localStorage.removeItem("token");   // ✅ remove JWT
    localStorage.removeItem("role");    // optional
    navigate("/admin");
  };

  return (
    <div className="container mt-4">

      {/* Top Admin Panel */}
      <div className="card glass mb-4">
        <div className="card-body d-md-flex justify-content-between align-items-center">

          <div>
            <h3 className="mb-2">Admin Control Panel</h3>
            <p className="muted-text">
              Monitor and manage all urban issues reported by citizens.
            </p>

            <Link to="/admin/manage" className="btn btn-accent me-2">
              Manage Issues
            </Link>

            <Link to="/admin/add-staff" className="btn btn-accent me-2">
              Add Staff
            </Link>

            <Link to="/admin/staff" className="btn btn-accent me-2">
              Manage Staff
            </Link>

            <button
              className="btn btn-outline-light"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>

          <div className="text-center mt-4 mt-md-0">
            <h1 style={{ fontSize: "3rem" }}>🛠️</h1>
          </div>

        </div>
      </div>

      {/* Issue Statistics */}
      <div className="row g-4">

        <div className="col-md-3">
          <div className="card glass text-center h-100">
            <div className="card-body">
              <h6>Total Issues</h6>
              <h2 className="mt-2">{stats.total}</h2>
              <p className="muted-text small">
                All complaints submitted
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card glass text-center h-100">
            <div className="card-body">
              <h6>Pending</h6>
              <h2 className="mt-2">{stats.pending}</h2>
              <p className="muted-text small">
                Awaiting assignment
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card glass text-center h-100">
            <div className="card-body">
              <h6>In Progress</h6>
              <h2 className="mt-2">{stats.inProgress}</h2>
              <p className="muted-text small">
                Currently being resolved
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card glass text-center h-100">
            <div className="card-body">
              <h6>Resolved</h6>
              <h2 className="mt-2">{stats.resolved}</h2>
              <p className="muted-text small">
                Successfully completed
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* System Information */}
      <div className="card glass mt-4">
        <div className="card-body">
          <h5>System Overview</h5>

          <ul className="muted-text mt-3">
            <li>Citizens report civic problems through the system.</li>
            <li>Admin reviews and manages reported complaints.</li>
            <li>Issues are assigned to staff members.</li>
            <li>Staff resolves and updates the complaint status.</li>
            <li>Citizens can track progress through their dashboard.</li>
          </ul>

        </div>
      </div>

    </div>
  );
}

export default AdminDashboard;