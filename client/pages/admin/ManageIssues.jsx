
import { useEffect, useState } from "react";
import axios from "axios";

function ManageIssues() {

  const [issues, setIssues] = useState([]);
  const [filterCategory, setFilterCategory] = useState("");
  const [filterWard, setFilterWard] = useState("");

  const [staffList, setStaffList] = useState([]);
  // const staffMembers = ["Rahul", "Amit", "Priya", "Karan"];
  const token = localStorage.getItem("token");

// ✅ Fetch issues from backend
  useEffect(() => {
    fetchIssues();
    fetchStaff();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchIssues = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/issues/all",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );    
      setIssues(res.data);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  }; 

  const fetchStaff = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/users/staff",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStaffList(res.data);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };
  

  // ✅ Update Status (Backend)
  const handleStatusChange = async (id, newStatus) => {
    try {
      await axios.put(
        `http://localhost:5000/api/issues/status/${id}`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchIssues();
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  // ✅ Assign Staff (Backend)
 const assignStaff = async (id, staffEmail) => {
    try {
      await axios.put(
        `http://localhost:5000/api/issues/assign/${id}`,
        { staffEmail },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchIssues();
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };
  

  const filteredIssues = issues.filter((issue) => {
    return (
      (filterCategory === "" || issue.category === filterCategory) &&
      (filterWard === "" || issue.ward === filterWard)
    );
  });

  // const assignStaff = (id, staffName) => {

  // const updated = issues.map((issue) =>
  //   issue.id === id
  //     ? { ...issue, staff: staffName, status: "In Progress" }
  //     : issue
  // );

  // setIssues(updated);


  return (
    <div className="container mt-4">

      <div className="card glass mb-4">
        <div className="card-body">
          <h4>Manage Reported Issues</h4>
          <p className="muted-text">
            View, filter, and update complaint statuses.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="card glass mb-4">
        <div className="card-body">
          <div className="row g-3">

            <div className="col-md-6">
              <select
                className="form-control"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option value="">Filter by Category</option>
                <option>Road</option>
                <option>Water Supply</option>
                <option>Electricity</option>
                <option>Garbage</option>
                <option>Drainage</option>
              </select>
            </div>

            <div className="col-md-6">
              <input
                type="text"
                className="form-control"
                placeholder="Filter by Ward"
                value={filterWard}
                onChange={(e) => setFilterWard(e.target.value)}
              />
            </div>

          </div>
        </div>
      </div>

      {/* Issues Table */}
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
                  <th>Citizen</th>
                  {/* <th>Image</th> */}
                  <th>Status</th>
                  <th>Assign Staff</th>
                </tr>
              </thead>
              <tbody>

                {filteredIssues.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center">
                      No issues found.
                    </td>
                  </tr>
                ) : (
                  filteredIssues.map((issue, index) => (
                    <tr key={issue._id}>
                      <td>{index + 1}</td>
                      <td>{issue.title}</td>
                      <td>{issue.category}</td>
                      <td>{issue.ward}</td>
                      <td>{issue.createdBy}</td>
                      {/* <td>
                        {issue.image ? (
                          <img
                            src={issue.image}
                            alt="issue"
                            width="80"
                            style={{ borderRadius: "5px" }}
                          />
                        ) : (
                          "No Image"
                        )}
                      </td> */}
                      {/* <td>
                        <select
                          className="form-select"
                          value={issue.status}
                          onChange={(e) =>
                            handleStatusChange(issue.id, e.target.value)
                          }
                        >
                          <option>Pending</option>
                          <option>In Progress</option>
                          <option>Resolved</option>
                        </select>
                      </td> */}
                      {/* ✅ Status */}
                      <td>
                        <select
                          className="form-select"
                          value={issue.status}
                          onChange={(e) =>
                            handleStatusChange(issue._id, e.target.value)
                          }
                        >
                          <option>Pending</option>
                          <option>In Progress</option>
                          <option>Resolved</option>
                        </select>
                      </td>

                      {/* <td>
                      <select
                        className="form-select"
                        value={issue.staff}
                        onChange={(e) => assignStaff(issue.id, e.target.value)}
                      >

                      <option value="">Assign Staff</option>

                      {staffMembers.map((staff, index) => (
                        <option key={index} value={staff}>
                        {staff}
                      </option>
                      ))}

                      </select>

                      </td> */}
                      {/* ✅ Assign Staff */}
                      <td>
                        <select
                          className="form-select"
                          value={issue.assignedTo || ""}
                          onChange={(e) =>
                            assignStaff(issue._id, e.target.value)
                          }
                        >
                          <option value="">Assign Staff</option>

                          {staffList.map((staff) => (
                            <option key={staff._id} value={staff.email}>
                              {staff.name} ({staff.email})
                            </option>
                          ))}
                        </select>
                      </td>

                    </tr>
                  ))
                )}

              </tbody>
            </table>
          </div>

        </div>
      </div>

    </div>
  );
};

export default ManageIssues;