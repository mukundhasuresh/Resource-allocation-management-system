import { useEffect, useState } from "react";
import api from "../api/axios";
import "../styles/dashboard.css";
import Navbar from "../components/Navbar";


export default function AdminDashboard() {
  const [requests, setRequests] = useState([]);

  const fetchRequests = () => {
    api.get("/allocations")
      .then(res => setRequests(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const approve = (id) => {
    api.put(`/allocations/${id}/approve`)
      .then(() => fetchRequests())
      .catch(err => alert(err.response.data.message));
  };

  const reject = (id) => {
    api.put(`/allocations/${id}/reject`)
      .then(() => fetchRequests())
      .catch(err => alert(err.response.data.message));
  };

  return (
  <>
    <Navbar />
    <div className="dashboard">
      <h2>Allocation Requests</h2>

      <div className="grid">
        {requests.map(req => (
          <div className="card" key={req.id}>
            <h3>{req.Resource?.name}</h3>
            <p>User: {req.User?.email}</p>
            <p>Status: <b>{req.status}</b></p>

            {req.status === "PENDING" && (
              <div className="btn-group">
                <button className="approve" onClick={() => approve(req.id)}>
                  Approve
                </button>
                <button className="reject" onClick={() => reject(req.id)}>
                  Reject
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  </>
);

}
