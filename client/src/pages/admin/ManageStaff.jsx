import { useEffect, useState } from "react";
import axios from "axios";

function ManageStaff() {

  const [staffList, setStaffList] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchStaff();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchStaff = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/users/staff",
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    setStaffList(res.data);
  };

  const deleteStaff = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/users/staff/${id}`,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    fetchStaff();
  };

  return (
    <div className="container mt-4">
      <div className="card glass">
        <div className="card-body">
      <h3>Manage Staff</h3>

      <table className="table table-dark">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {staffList.map((s) => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteStaff(s._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
    </div>
    </div>
  );
}

export default ManageStaff;