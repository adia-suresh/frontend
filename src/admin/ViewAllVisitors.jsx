import { useEffect, useState } from "react";
import axios from "../api/axiosClient";

function ViewAllVisitors() {
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchVisitors = async () => {
    try {
      setLoading(true);
      const response = await axios.get("/adminapi/viewvisitors");
      setVisitors(response.data);
    } catch (error) {
      console.error(error);
      setMessage("Failed to load visitors");
    } finally {
      setLoading(false);
    }
  };

  const deleteVisitor = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this visitor?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`/adminapi/deletevisitor/${id}`);
      setMessage("Visitor deleted successfully");
      fetchVisitors();
    } catch (error) {
      console.error(error);
      setMessage("Failed to delete visitor");
    }
  };

  useEffect(() => {
    fetchVisitors();
  }, []);

  return (
    <div>
      <h2 className="page-title" style={{ fontSize: "1.8rem" }}>All Visitors</h2>
      <p className="page-subtitle">Track and manage all visitor accounts.</p>

      {message && <p className="success-msg">{message}</p>}

      <div className="table-card">
        <div className="table-wrap">
          {loading ? (
            <div className="empty-state">Loading visitors...</div>
          ) : visitors.length === 0 ? (
            <div className="empty-state">No visitors found.</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Username</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Contact</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {visitors.map((visitor) => (
                  <tr key={visitor.id}>
                    <td>{visitor.id}</td>
                    <td>{visitor.username}</td>
                    <td>{visitor.name}</td>
                    <td>{visitor.email}</td>
                    <td>{visitor.contact}</td>
                    <td>
                      <button className="delete-btn" onClick={() => deleteVisitor(visitor.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default ViewAllVisitors;