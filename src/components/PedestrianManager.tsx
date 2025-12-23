import { useEffect, useRef } from 'react';
import { useGameStore } from '../store/gameStore';
import { Pedestrian } from './Pedestrian';

export const PedestrianManager = () => {
  const pedestrians = useGameStore((state) => state.pedestrians);
  const addPedestrian = useGameStore((state) => state.addPedestrian);
  const spawnRate = useGameStore((state) => state.spawnRate);
  const isGameStarted = useGameStore((state) => state.isGameStarted);
  const isGameOver = useGameStore((state) => state.isGameOver);

  const lastSpawnTime = useRef(0);

  useEffect(() => {
    if (!isGameStarted || isGameOver) return;

    const spawnInterval = setInterval(() => {
      const now = Date.now();
      const timeSinceLastSpawn = (now - lastSpawnTime.current) / 1000;

      if (timeSinceLastSpawn >= spawnRate) {
        // Randomly choose left or right side
        const side = Math.random() > 0.5 ? 'left' : 'right';
        const x = side === 'left' ? -3 : 3;

        addPedestrian({
          side,
          x,
          z: -30, // Spawn far away
          hit: false,
        });

        lastSpawnTime.current = now;
      }
    }, 100); // Check every 100ms

    return () => clearInterval(spawnInterval);
  }, [isGameStarted, isGameOver, spawnRate, addPedestrian]);

  return (
    <>
      {pedestrians.map((pedestrian) => (
        <Pedestrian key={pedestrian.id} pedestrian={pedestrian} />
      ))}
    </>
  );
};
