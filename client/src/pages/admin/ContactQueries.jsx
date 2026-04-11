/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import axios from "axios";

function ContactQueries() {
  const [contacts, setContacts] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/contact",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setContacts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>

      <div className="container mt-4">
        <div className="card glass">
        <div className="card-body">
        <h3>📩 Contact Queries</h3>

        <div className="mt-3">
          <div className="card-body">

            {contacts.length === 0 ? (
              <p>No queries found</p>
            ) : (
              contacts.map((c) => (
                <div key={c._id} className="mb-3 border-bottom pb-2">
                  <h5>{c.name}</h5>
                  <p className="mb-1"><b>Email:</b> {c.email}</p>
                  <p>{c.message}</p>
                </div>
              ))
            )}

          </div>
        </div>
        </div>
        </div>
      </div>
    </>
  );
}

export default ContactQueries;