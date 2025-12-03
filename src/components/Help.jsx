import React from "react";
import "./dashboard.css";

function Help({ changePage, logout }) {
  return (
    <div className="help-page">
      <div className="navbar">
        <h2>Gaming Portal</h2>
        <div className="nav-links">
          <button onClick={() => changePage("dashboard")}>Home</button>
          <button onClick={() => changePage("profile")}>Profile</button>
          <button onClick={() => changePage("registered")}>Registered</button>
          <button onClick={() => changePage("tournaments")}>Tournaments</button>
          <button onClick={() => changePage("help")}>Help</button>
          <button className="logout-btn" onClick={logout}>Logout</button>
        </div>
      </div>

      <header style={{ textAlign: 'center', padding: '20px 0' }}>
        <h1>Help & FAQ</h1>
        <p style={{ color: 'rgba(255,255,255,0.7)' }}>Find answers to common questions or contact support.</p>
      </header>

      <div className="tournaments-grid">
        <div className="help-card">
          <h3>How to register for a game?</h3>
          <p>Click the Register button below any game. For tournaments, use the Register/Join button.</p>
        </div>
        <div className="help-card">
          <h3>Payment</h3>
          <p>All tournament payments are handled externally. Contact support for manual payment.</p>
        </div>
        <div className="help-card">
          <h3>Support</h3>
          <p>Contact: support@gaming-portal.example</p>
        </div>
      </div>
    </div>
  );
}

export default Help;
