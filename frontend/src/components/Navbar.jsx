import { useNavigate } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="navbar">
      <div className="navbar-left">
        <h3>Resource Allocation System</h3>
      </div>

      <div className="navbar-right">
        <span className="role-badge">{role}</span>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}
