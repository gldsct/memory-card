import "../styles/Scores.css";

function Scores ({ currentScore = 0, highScore = 0 }) {
    return (
        <div className = "score-container">
            <div className = "current-score">
                <h3>Current Score:</h3>
                <p>{currentScore}</p>
            </div>
            <div className = "high-score">
                <h3>High Score:</h3>
                <p>{highScore}</p>
            </div>
        </div>
    );
}

export { Scores };