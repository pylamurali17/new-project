import React, { useState } from "react";
import "./Signup.css";

function Signup({ onSignupSuccess, onCancel }) {
  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const handleChange = (e) => {
    setSignupData({ ...signupData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!signupData.name || !signupData.email || !signupData.password) {
      alert("Please fill all fields");
      return;
    }

    if (signupData.password !== signupData.confirm) {
      alert("Passwords do not match");
      return;
    }

    // In a real app you'd send data to the server here
    alert("Signup successful! You can now login.");

    if (onSignupSuccess) onSignupSuccess();
  };

  return (
    <div className="signup-box">
      <h3>Create Account</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={signupData.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={signupData.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={signupData.password}
          onChange={handleChange}
        />

        <input
          type="password"
          name="confirm"
          placeholder="Confirm Password"
          value={signupData.confirm}
          onChange={handleChange}
        />

        <div className="signup-actions">
          <button type="submit" className="signup-submit">Sign up</button>
          <button type="button" className="cancel-btn" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default Signup;
