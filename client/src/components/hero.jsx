import { useState } from "react";

function Hero() {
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
            onClick={() => setShowMessage(true)}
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
    </main>
  );
}

export default Hero;