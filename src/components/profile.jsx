import React from "react";
import "./profile.css";

function Profile({ changePage, logout }) {
  return (
    <div className="profile-page">
      
      <div className="navbar">
        <h2>Gaming Portal</h2>
        <div className="nav-links">
          <button onClick={() => changePage("dashboard")}>Home</button>
          <button onClick={() => changePage("profile")}>Profile</button>
          <button onClick={() => changePage("registered")}>Registered</button>
          <button className="logout-btn" onClick={logout}>Logout</button>
        </div>
      </div>

      <div className="profile-box bordered">
        <h1>Your Profile</h1>
        <div className="personal-info">
          <h3>Personal Info</h3>
          <p><strong>Name:</strong> User</p>
          <p><strong>Email:</strong> user@gmail.com</p>
          <p><strong>Location:</strong> Unknown</p>
        </div>

        <div className="score-section">
          <h3>Score</h3>
          <p className="score">1240</p>
        </div>

        <div className="records">
          <h3>Records</h3>
          <ul>
            <li>Highest Rank: Top 100</li>
            <li>Wins: 24</li>
            <li>Losses: 12</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Profile;
