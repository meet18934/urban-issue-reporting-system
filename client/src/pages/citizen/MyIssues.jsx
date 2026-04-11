
import { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import axios from "axios";

function MyIssues() {

  const [issues, setIssues] = useState([]);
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