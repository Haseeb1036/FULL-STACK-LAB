
// Name: Abdul Haseeb
// Registration Number: 2500613

import { useState, useRef, useEffect } from "react";
import Card from "../components/Card";
import Button from "../components/Button";

function LoginPage({ login }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const usernameRef = useRef(null);

  useEffect(() => {
    usernameRef.current.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Please enter username and password.");
      return;
    }

    const result = login(username, password);

    if (result === false) {
      setError("Invalid username or password.");
    }
  };

  return (
    <div className="form-container">
      <Card>
        <h1>Student Course Portal</h1>
        <h2>Login</h2>

        <form onSubmit={handleSubmit}>
          <label>Username</label>
          <input
            ref={usernameRef}
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="error-message">{error}</p>}

          <Button type="submit" block>
            Login
          </Button>
        </form>
      </Card>
    </div>
  );
}

export default LoginPage;
