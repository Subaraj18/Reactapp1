import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "./UserContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { savedUsers } = useContext(UserContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = savedUsers.find(u => u.email === email && u.password === password);
    if (user) {
      setError("");
      navigate("/Profile");
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div style={{
      maxWidth: 400,
      margin: "50px auto",
      padding: 20,
      border: "1px solid #ccc",
      borderRadius: 8,
      background: "#fff"
    }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 16, display: "flex", alignItems: "center" }}>
          <label style={{ minWidth: 90, textAlign: "left" }}>Email:</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={{ flex: 1, padding: 8, marginLeft: 8 }}
            required
          />
        </div>
        <div style={{ marginBottom: 16, display: "flex", alignItems: "center" }}>
          <label style={{ minWidth: 90, textAlign: "left" }}>Password:</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{ flex: 1, padding: 8, marginLeft: 8 }}
            required
          />
        </div>
        {error && <div style={{ color: "red", marginBottom: 16 }}>{error}</div>}
        <button type="submit" style={{ width: "50%", padding: 10 }}>Login</button>
      </form>
      <div style={{ marginTop: 16, textAlign: "center" }}>
        <span>Don't have an account? </span>
        <Link to="/register">Register</Link>
      </div>
    </div>
  );
}

export default Login;