import React from "react";
import "./dashboard.css";

const games = [
  { id: 1, img: "https://images.unsplash.com/photo-1471339038031-6fb8a5a6a4b2?auto=format&fit=crop&w=1400&q=80", title: "Racing Game" },
  { id: 2, img: "https://images.unsplash.com/photo-1585079545880-4be3c5f3d6a8?auto=format&fit=crop&w=1400&q=80", title: "Shooting Game" },
  { id: 3, img: "https://images.unsplash.com/photo-1526401485004-4b1c4a5c6f27?auto=format&fit=crop&w=1400&q=80", title: "Puzzle Game" },
  { id: 4, img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1400&q=80", title: "Strategy Game" },
  { id: 5, img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1400&q=80", title: "Sports Game" },
  { id: 6, img: "https://images.unsplash.com/photo-1502880195258-3c5a0b777d1b?auto=format&fit=crop&w=1400&q=80", title: "Adventure Game" },
  { id: 7, img: "https://images.unsplash.com/photo-1603781261523-4f2b7b3f9a2d?auto=format&fit=crop&w=1400&q=80", title: "RPG Game" },
  { id: 8, img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1400&q=80", title: "Fighting Game" },
  { id: 9, img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80", title: "Simulation Game" },
  { id: 10, img: "https://images.unsplash.com/photo-1522199710521-72d69614c702?auto=format&fit=crop&w=1400&q=80", title: "Indie Game" },
];

function Dashboard({ changePage, logout }) {
  const handleImgLoad = (e) => {
    e.target.classList.add("loaded");
  };

  const handleImgError = (e) => {
    try {
      console.error("Image failed to load:", e.target.src);
      if (e.target.dataset && e.target.dataset.fallback) return;
      e.target.onerror = null;
      e.target.dataset.fallback = "true";
      e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360"><rect width="100%" height="100%" fill="%23222"/><text x="50%" y="50%" fill="%23ccc" font-size="20" font-family="Arial" text-anchor="middle" dy=".3em">Image unavailable</text></svg>';
      e.target.classList.add("loaded");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="dashboard">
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

      <h1>Available Games</h1>

      <div className="games-container">
        {games.map((game) => (
          <div key={game.id} className="game-card">
            <img
              src={game.img}
              alt={game.title}
              className="game-image"
              onLoad={handleImgLoad}
              onError={handleImgError}
              loading="lazy"
            />
            <div className="game-title">{game.title}</div>
            <div className="game-actions">
              <button className="btn btn-primary">Register</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
