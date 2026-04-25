import { useState, useEffect, useRef } from 'react';

export const useGameLogic = (numPoints) => {
  const [points, setPoints] = useState([]);
  const [nextExpected, setNextExpected] = useState(1);
  const [status, setStatus] = useState("LET'S PLAY");
  const [timer, setTimer] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const timerRef = useRef(null);

  const startGame = () => {
    const newPoints = Array.from({ length: numPoints }, (_, i) => ({
      id: i + 1,
      top: Math.random() * 90,
      left: Math.random() * 90,
      isClicked: false,
      zIndex: numPoints - i,
    }));
    setPoints(newPoints);
    setNextExpected(1);
    setStatus("LET'S PLAY");
    setTimer(0);
    setIsPlaying(true);

    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => setTimer((t) => t + 0.1), 100);
  };

  const handlePointClick = (id) => {
    if (id === nextExpected) {
      setPoints(prev => prev.map(p => p.id === id ? { ...p, isClicked: true } : p));
      if (id === numPoints) {
        setStatus("ALL CLEARED");
        clearInterval(timerRef.current);
        setIsPlaying(false);
      } else {
        setNextExpected(id + 1);
      }
    } else {
      setStatus("GAME OVER");
      clearInterval(timerRef.current);
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    if (autoPlay && isPlaying) {
      const timeout = setTimeout(() => handlePointClick(nextExpected), 1000);
      return () => clearTimeout(timeout);
    }
  }, [autoPlay, nextExpected, isPlaying]);

  return { points, nextExpected, status, timer, isPlaying, autoPlay, setAutoPlay, startGame, handlePointClick };
};