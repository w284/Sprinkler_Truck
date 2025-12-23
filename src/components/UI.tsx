import { useGameStore } from '../store/gameStore';
import './UI.css';

export const UI = () => {
  const {
    isGameStarted,
    isGameOver,
    score,
    strikes,
    isComboActive,
    scoreMultiplier,
    startGame,
    resetGame,
  } = useGameStore();

  if (!isGameStarted) {
    return (
      <div className="ui-overlay">
        <div className="menu">
          <h1 className="title">Sprinkler Truck</h1>
          <p className="instructions">
            Control the water sprayers to clean the road!
          </p>
          <div className="controls">
            <p><strong>Controls:</strong></p>
            <p>Left Arrow / A - Left Sprayer</p>
            <p>Right Arrow / D - Right Sprayer</p>
          </div>
          <div className="rules">
            <p><strong>Rules:</strong></p>
            <p>✓ Earn +10 points every 100ms when spraying</p>
            <p>✓ Spray for 3+ seconds for 2x combo!</p>
            <p>✗ DON'T hit pedestrians (3 strikes = Game Over)</p>
            <p>✗ Hitting pedestrians pauses scoring for 2 seconds</p>
          </div>
          <button className="start-button" onClick={startGame}>
            Start Game
          </button>
        </div>
      </div>
    );
  }

  if (isGameOver) {
    return (
      <div className="ui-overlay">
        <div className="menu game-over">
          <h1 className="title game-over-title">Game Over!</h1>
          <p className="final-score">Final Score: {Math.floor(score)}</p>
          <p className="stats">You got {strikes} strikes</p>
          <button className="restart-button" onClick={resetGame}>
            Play Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="hud">
      <div className="hud-top">
        <div className="score-container">
          <div className="score-label">SCORE</div>
          <div className="score-value">{Math.floor(score)}</div>
          {isComboActive && (
            <div className="combo-indicator">
              COMBO! x{scoreMultiplier}
            </div>
          )}
        </div>

        <div className="strikes-container">
          <div className="strikes-label">STRIKES</div>
          <div className="strikes-display">
            {Array.from({ length: 3 }).map((_, i) => (
              <span
                key={i}
                className={`strike ${i < strikes ? 'active' : ''}`}
              >
                {i < strikes ? '✗' : '○'}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="hud-bottom">
        <div className="controls-hint">
          <span className="key">←/A</span> Left Spray
          <span className="separator">|</span>
          <span className="key">→/D</span> Right Spray
        </div>
      </div>
    </div>
  );
};
