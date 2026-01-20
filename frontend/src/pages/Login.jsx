import { useState } from "react";
import api from "../api/axios";
import "../styles/auth.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    const res = await api.post("/auth/login", { email, password });
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("role", res.data.role);

    window.location.href =
      res.data.role === "ADMIN" ? "/admin" : "/user";
  };

  return (
  <div className="auth-page">
    <div className="auth-container">
      <h2>Login</h2>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={login}>Login</button>

      <p onClick={() => (window.location.href = "/register")}>
        Create account
      </p>
    </div>
  </div>
);

}
