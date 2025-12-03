import React from "react";
import "./registered.css";

function Registered({ changePage, logout }) {
  return (
    <div className="registered-page">

      <div className="navbar">
        <h2>Gaming Portal</h2>
        <div className="nav-links">
          <button onClick={() => changePage("dashboard")}>Home</button>
          <button onClick={() => changePage("profile")}>Profile</button>
          <button onClick={() => changePage("registered")}>Registered</button>
          <button className="logout-btn" onClick={logout}>Logout</button>
        </div>
      </div>

      <h1 style={{ textAlign: 'center', marginTop: 24 }}>Registered Games</h1>

      <div className="registered-list">
        <ul>
          <li>
            <div>
              <strong>Racing Game</strong>
              <div className="registered-meta">Registered on: 2025-11-20</div>
            </div>
            <div className="actions-group">
              <button className="btn btn-outline" onClick={() => alert('Viewing registration')} style={{ marginRight: 8 }}>View</button>
              <button className="btn btn-primary" onClick={() => alert('Unregistering')}>Unregister</button>
            </div>
          </li>

          <li>
            <div>
              <strong>Puzzle Game</strong>
              <div className="registered-meta">Registered on: 2025-10-02</div>
            </div>
            <div className="actions-group">
              <button className="btn btn-outline" onClick={() => alert('Viewing registration')} style={{ marginRight: 8 }}>View</button>
              <button className="btn btn-primary" onClick={() => alert('Unregistering')}>Unregister</button>
            </div>
          </li>

        </ul>
      </div>
    </div>
  );
}

export default Registered;
