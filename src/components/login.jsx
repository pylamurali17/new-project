import React, { useState } from "react";
import "./Login.css";

function Login({ onLoginSuccess, changePage }) {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (loginData.email && loginData.password) {
      if (onLoginSuccess) onLoginSuccess();
      if (changePage) changePage("dashboard");
    } else {
      alert("Please enter email and password");
    }
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h2>Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={loginData.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={loginData.password}
            onChange={handleChange}
          />

          <button type="submit">Login</button>
        </form>

        {/* Signup trigger placed below login button - navigates to separate signup page */}
        <div className="signup-area">
          <p>Don't have an account?</p>
          <button className="open-signup" onClick={() => changePage("signup")}>
            Sign up
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
