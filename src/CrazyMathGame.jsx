import { useState } from 'react';
import { useGameLogic } from './useGameLogic';
import './GameStyles.css';
import { Point } from './Point';

export const CrazyMathGame = () => {
  const [inputPoints, setInputPoints] = useState('');

  const [gamePoints, setGamePoints] = useState(5);

  const { 
    points, nextExpected, status, timer, isPlaying, 
    autoPlay, setAutoPlay, startGame, handlePointClick 
  } = useGameLogic(gamePoints);

  const handleStart = () => {
    if (!inputPoints) return;

    setGamePoints(Number(inputPoints));
    startGame();
  };

  return (
    <div className="game-container">

      <h2 className={
        status === "LET'S PLAY" ? "lets-play" :
        status === "ALL CLEARED" ? "all-cleared" :
        "game-over"
      }>
        {status}
      </h2>

      <div className="controls">
        <input
          type="number"
          value={inputPoints}
          placeholder="Points"
          onChange={(e) => setInputPoints(e.target.value)}
        />

        <div className="button-group">
          <button onClick={handleStart}>
            {isPlaying ? 'Restart' : 'Play'}
          </button>

          <button onClick={() => setAutoPlay(!autoPlay)}>
            Auto {autoPlay ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      <div className="info-bar">
        <span>⏱ {timer.toFixed(1)}s</span>
        <span>🎯 Next: {nextExpected}</span>
      </div>

      <div className="play-area">
        {points.map(p => (
          <Point key={p.id} point={p} onClick={handlePointClick} />
        ))}
      </div>

    </div>
  );
};

export default CrazyMathGame;