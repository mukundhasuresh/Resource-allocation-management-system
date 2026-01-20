import { useEffect, useState } from "react";
import api from "../api/axios";
import "../styles/dashboard.css";
import Navbar from "../components/Navbar";


export default function UserDashboard() {
  const [resources, setResources] = useState([]);

  useEffect(() => {
    api.get("/resources").then(res => setResources(res.data));
  }, []);

  const request = (id) => {
    api.post("/allocations/request", { resourceId: id })
      .then(() => alert("Requested"))
      .catch(err => alert(err.response.data.message));
  };

  return (
  <>
    <Navbar />
    <div className="dashboard">
      <h2>Available Resources</h2>

      <div className="grid">
        {resources.map(r => (
          <div className="card" key={r.id}>
            <h3>{r.name}</h3>
            <p>{r.description}</p>
            <button onClick={() => request(r.id)}>Request</button>
          </div>
        ))}
      </div>
    </div>
  </>
);

}
