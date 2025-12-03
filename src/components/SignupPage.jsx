import React from "react";
import Signup from "./Signup";

function SignupPage({ changePage }) {
  return (
    <div className="signup-page" style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(180deg, #0f0f0f, #1a1a1a)"
    }}>
      <div style={{ width: 380 }}>
        <button style={{ marginBottom: 12, background: "transparent", color: "#fff", border: "none", cursor: "pointer" }} onClick={() => changePage("login")}>&larr; Back to Login</button>
        <Signup onSignupSuccess={() => changePage("login")} onCancel={() => changePage("login")} />
      </div>
    </div>
  );
}

export default SignupPage;
