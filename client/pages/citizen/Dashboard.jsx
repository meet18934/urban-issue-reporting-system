/* eslint-disable react-hooks/exhaustive-deps */
// import Navbar from "../../components/Navbar";
// import { Link } from "react-router-dom";

// function Dashboard() {
//   const user = JSON.parse(localStorage.getItem("user"));

//   // Temporary stats (later from MongoDB API) with blelow
//   // useEffect(() => {
//   //   axios.get("/api/issues/my-stats", {
//   //     headers: { Authorization: `Bearer ${token}` }
//   //   })
//   // })
//   const stats = {
//     total: 12,
//     inProgress: 4,
//     resolved: 6,
//     pending: 2,
//   };

//   return (
//     <>
//       <Navbar />

//       <div className="container mt-4">

//         {/* Welcome Section */}
//         <div className="card glass mb-4">
//           <div className="card-body">
//             <h4>
//               Welcome, {user?.name || "Citizen"} 👋
//             </h4>
//             <p className="muted-text">
//               Report civic problems, track progress, and help improve your city.
//             </p>

//             <div className="d-flex gap-2 mt-3">
//               <Link to="/report" className="btn btn-accent">
//                 Report New Issue
//               </Link>
//               <Link to="/my-issues" className="btn btn-outline-light">
//                 View My Issues
//               </Link>
//             </div>
//           </div>
//         </div>

//         {/* Stats Section */}
//         <div className="row g-4">

//           <div className="col-md-3">
//             <div className="card glass text-center">
//               <div className="card-body">
//                 <h5>Total Issues</h5>
//                 <h2>{stats.total}</h2>
//               </div>
//             </div>
//           </div>

//           <div className="col-md-3">
//             <div className="card glass text-center">
//               <div className="card-body">
//                 <h5>Pending</h5>
//                 <h2>{stats.pending}</h2>
//               </div>
//             </div>
//           </div>

//           <div className="col-md-3">
//             <div className="card glass text-center">
//               <div className="card-body">
//                 <h5>In Progress</h5>
//                 <h2>{stats.inProgress}</h2>
//               </div>
//             </div>
//           </div>

//           <div className="col-md-3">
//             <div className="card glass text-center">
//               <div className="card-body">
//                 <h5>Resolved</h5>
//                 <h2>{stats.resolved}</h2>
//               </div>
//             </div>
//           </div>

//         </div>

//       </div>
//     </>
//   );
// }

// export default Dashboard;




import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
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
        "http://localhost:5000/api/issues/citizen-stats",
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

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        {/* Hero Section */}
        <div className="card glass mb-4">
          <div className="card-body d-md-flex justify-content-between align-items-center">

            <div>
              <h3 className="mb-2">
                Welcome back, {user?.name || "Citizen"} 👋
              </h3>
              <p className="muted-text mb-3">
                Manage your complaints, track progress, and help improve your city.
              </p>

              <Link to="/report" className="btn btn-accent me-2">
                + Report New Issue
              </Link>

              <Link to="/my-issues" className="btn btn-outline-light">
                View My Issues
              </Link>
            </div>

            <div className="mt-4 mt-md-0 text-center">
              <h1 style={{ fontSize: "3rem" }}>🏙️</h1>
            </div>

          </div>
        </div>

        {/* Overview Section */}
        <div className="row g-4">

          <div className="col-md-3">
            <div className="card glass h-100 text-center">
              <div className="card-body">
                <h5>Total Complaints</h5>
                <h2 className="mt-2">{stats.total}</h2>
                <p className="muted-text small">
                  All issues you have submitted
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card glass h-100 text-center">
              <div className="card-body">
                <h5>Pending Issues</h5>
                <h2 className="mt-2">{stats.pending}</h2>
                <p className="muted-text small">
                  Awaiting action from authorities
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card glass h-100 text-center">
              <div className="card-body">
                <h5>In Progress</h5>
                <h2 className="mt-2">{stats.inProgress}</h2>
                <p className="muted-text small">
                  Issues currently being resolved
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card glass h-100 text-center">
              <div className="card-body">
                <h5>Resolved Issues</h5>
                <h2 className="mt-2">{stats.resolved}</h2>
                <p className="muted-text small">
                  Successfully completed complaints
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Information Section */}
        <div className="card glass mt-4">
          <div className="card-body">
            <h5>How It Works</h5>
            <ul className="muted-text mt-3">
              <li>Submit your issue with details and image.</li>
              <li>Admin assigns the issue to staff.</li>
              <li>Staff resolves and updates status.</li>
              <li>You can track progress anytime.</li>
            </ul>
          </div>
        </div>

      </div>
    </>
  );
}

export default Dashboard;