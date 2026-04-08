/* eslint-disable no-undef */
import { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import axios from "axios";

function MyIssues() {

// const token = localStorage.getItem("token");

// axios.get("http://localhost:5000/api/issues/my", {
//   headers: {
//     Authorization: `Bearer ${token}`
//   }
// });

  // Temporary dummy data (Later from MongoDB API) with below
  // useEffect(() => {
  //   axios.get("/api/issues/my-issues", {
  //     headers: { Authorization: `Bearer ${token}` }
  //   })
  //   .then(res => setIssues(res.data));
  // }, []);
  // const [issues] = useState([
  //   {
  //     id: 1,
  //     title: "Street light not working",
  //     category: "Electricity",
  //     ward: "5",
  //     status: "Pending",
  //     date: "2026-02-15",
  //   },
  //   {
  //     id: 2,
  //     title: "Garbage not collected",
  //     category: "Garbage",
  //     ward: "3",
  //     status: "In Progress",
  //     date: "2026-02-12",
  //   },
  //   {
  //     id: 3,
  //     title: "Water leakage",
  //     category: "Water Supply",
  //     ward: "7",
  //     status: "Resolved",
  //     date: "2026-02-10",
  //   },
  // ]);


  const [issues, setIssues] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchIssues = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/api/issues/my",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setIssues(res.data);
        setLoading(false);

      } catch (error) {
        console.log(error);
        setLoading(false);
      }
    };

    fetchIssues();
  }, []);


  const getStatusBadge = (status) => {
    switch (status) {
      case "Pending":
        return "badge bg-warning text-dark";
      case "In Progress":
        return "badge bg-primary";
      case "Resolved":
        return "badge bg-success";
      default:
        return "badge bg-secondary";
    }
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <div className="card glass">
          <div className="card-body">

            <h4 className="mb-3">My Reported Issues</h4>

            {/* {issues.length === 0 ? (
              <p className="muted-text">You have not reported any issues yet.</p>
            ) : ( */}
            {loading ? (
              <p>Loading...</p>
            ) : issues.length === 0 ? (
              <p className="muted-text">You have not reported any issues yet.</p>
            ) : (
              <div className="table-responsive">
                <table className="table bg-transparent table-dark table-hover text-white ">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Ward</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {issues.map((issue, index) => (
                      <tr key={issue.id}>
                        <td>{index + 1}</td>
                        <td>{issue.title}</td>
                        <td>{issue.category}</td>
                        <td>{issue.ward}</td>
                        {/* <td>{issue.date}</td> */}
                        <td>
                          {new Date(issue.createdAt).toLocaleDateString()}
                        </td>
                        <td>
                          <span className={getStatusBadge(issue.status)}>
                            {issue.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          </div>
        </div>
      </div>
    </>
  );
}

export default MyIssues;