import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '../store/gameStore';

export const GameLogic = () => {
  const {
    isGameStarted,
    isGameOver,
    isLeftSpraying,
    isRightSpraying,
    pedestrians,
    setLeftSpraying,
    setRightSpraying,
    addScore,
    addStrike,
    updateComboTimer,
    updateGameTime,
    updateDifficulty,
    markPedestrianHit,
  } = useGameStore();

  const scoringInterval = useRef(0);
  const difficultyUpdateInterval = useRef(0);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isGameStarted || isGameOver) return;

      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        setLeftSpraying(true);
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        setRightSpraying(true);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        setLeftSpraying(false);
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        setRightSpraying(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [isGameStarted, isGameOver, setLeftSpraying, setRightSpraying]);

  // Main game loop
  useFrame((_, delta) => {
    if (!isGameStarted || isGameOver) return;

    // Update game time
    updateGameTime(delta);

    // Update combo timer
    updateComboTimer(delta);

    // Award points for spraying (every 100ms)
    scoringInterval.current += delta;
    if (scoringInterval.current >= 0.1) {
      // 100ms
      if (isLeftSpraying || isRightSpraying) {
        addScore(10); // +10 points every 100ms
      }
      scoringInterval.current = 0;
    }

    // Update difficulty every 10 seconds
    difficultyUpdateInterval.current += delta;
    if (difficultyUpdateInterval.current >= 10) {
      updateDifficulty();
      difficultyUpdateInterval.current = 0;
    }

    // Collision detection
    checkCollisions();
  });

  const checkCollisions = () => {
    const truckZRange = [-2, 2]; // Truck's Z position range

    pedestrians.forEach((ped) => {
      // Skip if already hit
      if (ped.hit) return;

      // Check if pedestrian is in truck's Z range
      const isInRange = ped.z >= truckZRange[0] && ped.z <= truckZRange[1];

      if (isInRange) {
        let hit = false;

        // Check left side collision
        if (ped.side === 'left' && isLeftSpraying) {
          hit = true;
        }

        // Check right side collision
        if (ped.side === 'right' && isRightSpraying) {
          hit = true;
        }

        if (hit) {
          markPedestrianHit(ped.id);
          addStrike();
        }
      }
    });
  };

  return null; // This component doesn't render anything
};
