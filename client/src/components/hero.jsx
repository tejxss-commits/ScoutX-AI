import { useState } from "react";

function Hero() {

    const [players , setPlayers] = useState([]);
    const [showMessage, setShowMessage] = useState(false);
  
    return (
    <main className="hero">
      <h1>
        Discover the next <span>football star.</span>
      </h1>

      <p>
        Analyze players, evaluate performance, and generate
        AI-powered scouting reports.
      </p>

      <div className="buttons">
        <button 
            className="primary-btn"
            onClick={() => {
              fetch("http://localhost:5000/api/players")
                .then(response => response.json())
                .then(data => {
                  setPlayers(data);
                  setShowMessage(true);
                });
                
            }}
        >
          Explore Players
        </button>

        <button className="secondary-btn">
          Analyze Video
        </button>
      </div>

      { showMessage && (
        <p>
            Player scouting module coming soon ⚽
        </p>
      )}

      {players.length > 0 && (
        <div>
          {players.map(player => (
            <p key ={player.id}>
                {player.name} - {player.position} - {player.club}
            </p>
          ))}
        </div>
      ) }
    </main>
  );
}

export default Hero;