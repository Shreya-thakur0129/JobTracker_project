import { useState, useEffect } from "react";
import Dashboard from "./Dashboard";
import "../styles/login.css";

export default function AuthGate() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    document.body.classList.add("login-bg");
    return () => document.body.classList.remove("login-bg");
  }, [user]);

  const handleLogin = (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const username = e.target.username.value;
    const password = e.target.password.value;

    if (email && username && password) {
      // Save username and email in state and localStorage
      localStorage.setItem("username", username);
      localStorage.setItem("email", email);
      setUser({ email, username });
    }
  };

  if (!user) {
    return (
      <div className="login-card">
        <h2>Job Tracker Login</h2>
        <form onSubmit={handleLogin}>
          {/* Email */}
          <input type="email" name="email" placeholder="Email" required />

          {/* Username */}
          <input type="text" name="username" placeholder="Username" required />

          {/* Password */}
          <input type="password" name="password" placeholder="Password" required />

          <button type="submit">Log In</button>
        </form>
        <p style={{ color: "rgba(255,255,255,0.7)", marginTop: "1rem", textAlign: "center" }}>
          Don’t have an account? <a href="#" style={{ color: "#43cea2" }}>Sign up</a>
        </p>
      </div>
    );
  }

  return <Dashboard user={user} />;
}
