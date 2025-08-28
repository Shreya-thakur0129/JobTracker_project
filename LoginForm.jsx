import { useEffect, useRef, useState } from "react";

export default function LoginForm({ onSubmit, loading, error }) {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState(""); 
  const [password, setPassword] = useState("");
  const emailRef = useRef(null);

  useEffect(() => {
    emailRef.current?.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Save username in localStorage
    localStorage.setItem("username", username);

    onSubmit({ email, username, password });
  };

  return (
    <form
      aria-labelledby="loginHeading"
      onSubmit={handleSubmit}
      className="card"
      style={{ maxWidth: 420, margin: "40px auto" }}
    >
      <h1 id="loginHeading" style={{ marginTop: 0 }}>
        Sign in
      </h1>

      <div className="grid cols-1" style={{ gap: 14 }}>
        {/* 1️⃣ Email Section */}
        <div className="form-section">
          <label htmlFor="email">Email</label>
          <input
            ref={emailRef}
            id="email"
            type="email"
            className="input"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* 2️⃣ Username Section */}
        <div className="form-section">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            className="input"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        {/* 3️⃣ Password Section */}
        <div className="form-section">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            className="input"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* Sign In Button */}
        <button className="btn primary" disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
        </button>

        {/* Error Message */}
        {error && (
          <div role="status" aria-live="polite" className="alert">
            {error}
          </div>
        )}
      </div>
    </form>
  );
}
