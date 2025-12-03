import React from "react";
import "./dashboard.css";

function Tournaments({ changePage, logout }) {
  return (
    <div className="tournaments-page">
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

      <header className="tournaments-hero">
        <h1>Upcoming Tournaments</h1>
        <p className="page-subtitle">Compete with players globally. Click register to join.</p>
      </header>

      <div className="tournaments-grid">
        <div className="tournament-card">
          <div className="tournament-badge">Open</div>
           <h3>Winter Racing Cup</h3>
           <p className="tournament-meta">Starts: 2026-01-10 • Prize Pool: $5,000</p>
          <div className="card-actions">
            <button className="btn btn-primary" style={{ marginRight: 8 }}>Register Team</button>
            <button className="btn btn-outline" onClick={() => alert('Details')}>Details</button>
          </div>
         </div>
 
         <div className="tournament-card">
          <div className="tournament-badge">Popular</div>
           <h3>FPS Showdown</h3>
          <p className="tournament-meta">Starts: 2026-02-20 • Prize Pool: $10,000</p>
          <div className="card-actions">
            <button className="btn btn-primary" style={{ marginRight: 8 }}>Join Solo</button>
            <button className="btn btn-outline" onClick={() => alert('Details')}>Details</button>
          </div>
         </div>
 
         <div className="tournament-card">
          <div className="tournament-badge">Limited</div>
           <h3>Puzzle Masters</h3>
          <p className="tournament-meta">Starts: 2026-03-05 • Prize Pool: $1,000</p>
          <div className="card-actions">
            <button className="btn btn-primary" style={{ marginRight: 8 }}>Register</button>
            <button className="btn btn-outline" onClick={() => alert('Details')}>Details</button>
          </div>
         </div>

       </div>
     </div>
   );
 }
 
 export default Tournaments;
