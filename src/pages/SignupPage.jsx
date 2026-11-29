
// Name: Abdul Haseeb
// Registration Number: 2500613

import { useState, useRef, useEffect } from "react";
import Card from "../components/Card";
import Button from "../components/Button";

function SignupPage({ signup, goToLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const usernameRef = useRef(null);

  useEffect(() => {
    usernameRef.current.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (username.trim().length < 3) {
      setError("Username must contain at least 3 characters.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const result = signup(username.trim(), password);

    if (result === false) {
      setError("Username already exists. Please choose another.");
      return;
    }

    setSuccess("Account created successfully! You can now login.");

    setUsername("");
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="form-container">
      <Card>
        <h1>Student Course Portal</h1>
        <h2>Create Account</h2>

        <form onSubmit={handleSubmit}>
          <label>Username</label>
          <input
            ref={usernameRef}
            type="text"
            placeholder="Choose a username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Create password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          {error && <p className="error-message">{error}</p>}

          {success && <p className="success-message">{success}</p>}

          <Button type="submit" block>
            Create Account
          </Button>

          <Button
            type="button"
            variant="secondary"
            onClick={goToLogin}
            block
          >
            Back to Login
          </Button>
        </form>
      </Card>
    </div>
  );
}

export default SignupPage;
