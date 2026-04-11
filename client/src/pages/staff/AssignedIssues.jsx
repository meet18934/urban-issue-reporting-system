/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import axios from "axios";

function AssignedIssues() {

  const [issues, setIssues] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchIssues();
    
  }, []);

  async function fetchIssues() {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/issues/my-assigned",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setIssues(res.data);
    } catch (err) {
      console.log(err);
    }
  }

  const handleResolve = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/issues/status/${id}`,
        { status: "Resolved" },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchIssues();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container mt-4">

      <div className="card glass mb-4">
        <div className="card-body">
          <h4>Your Assigned Issues</h4>
          <p className="muted-text">
            Resolve issues assigned by the administrator.
          </p>
        </div>
      </div>

      <div className="card glass">
        <div className="card-body">

          <div className="table-responsive">

            <table className="table table-hover text-white bg-transparent table-dark">

              <thead>
                <tr>
                  <th>#</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Ward</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              {/* <tbody>

                {issues.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center">
                      No assigned issues.
                    </td>
                  </tr>
                ) : (
                  issues.map((issue, index) => (
                    <tr key={issue.id}>
                      <td>{index + 1}</td>
                      <td>{issue.title}</td>
                      <td>{issue.category}</td>
                      <td>{issue.ward}</td>
                      <td>{issue.location}</td>
                      <td>{issue.status}</td>

                      <td>

                        {issue.status !== "Resolved" ? (

                          <button
                            className="btn btn-success btn-sm"
                            onClick={() => handleResolve(issue.id)}
                          >
                            Mark Resolved
                          </button>

                        ) : (

                          <span className="badge bg-success">
                            Completed
                          </span>

                        )}

                      </td>

                    </tr>
                  ))
                )}

              </tbody> */}

               <tbody>
              {issues.map((issue, index) => (
                <tr key={issue._id}>
                  <td>{index + 1}</td>
                  <td>{issue.title}</td>
                  <td>{issue.category}</td>
                  <td>{issue.ward}</td>
                  <td>{issue.status}</td>

                  <td>
                    {issue.status !== "Resolved" ? (
                      <button
                        className="btn btn-success btn-sm"
                        onClick={() => handleResolve(issue._id)}
                      >
                        Mark Resolved
                      </button>
                    ) : (
                      <span className="badge bg-success">Completed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>

            </table>

          </div>

        </div>
      </div>

    </div>
  );
}

export default AssignedIssues;