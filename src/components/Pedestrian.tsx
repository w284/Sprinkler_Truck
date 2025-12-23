import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '../store/gameStore';
import type { Pedestrian as PedestrianType } from '../store/gameStore';
import * as THREE from 'three';

interface PedestrianProps {
  pedestrian: PedestrianType;
}

export const Pedestrian = ({ pedestrian }: PedestrianProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const gameSpeed = useGameStore((state) => state.gameSpeed);
  const isGameStarted = useGameStore((state) => state.isGameStarted);
  const isGameOver = useGameStore((state) => state.isGameOver);
  const updatePedestrianPosition = useGameStore((state) => state.updatePedestrianPosition);
  const removePedestrian = useGameStore((state) => state.removePedestrian);

  useFrame((_, delta) => {
    if (!isGameStarted || isGameOver) return;

    // Move pedestrian forward (toward camera)
    const newZ = pedestrian.z + gameSpeed * delta;
    updatePedestrianPosition(pedestrian.id, newZ);

    // Remove pedestrian when it passes the camera
    if (newZ > 15) {
      removePedestrian(pedestrian.id);
    }

    // Update visual position
    if (groupRef.current) {
      groupRef.current.position.z = newZ;
    }
  });

  const color = pedestrian.hit ? '#ff0000' : '#4a90e2';
  const xPosition = pedestrian.side === 'left' ? -3 : 3;

  return (
    <group ref={groupRef} position={[xPosition, 0, pedestrian.z]}>
      {/* Body (capsule approximation with cylinder + spheres) */}
      <mesh position={[0, 0.8, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 1.2, 16]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.7, 0]} castShadow>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshStandardMaterial color={pedestrian.hit ? '#cc0000' : '#f0e68c'} />
      </mesh>

      {/* Arms */}
      <mesh position={[-0.4, 1.0, 0]} rotation={[0, 0, Math.PI / 6]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 0.8, 8]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0.4, 1.0, 0]} rotation={[0, 0, -Math.PI / 6]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 0.8, 8]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* Legs */}
      <mesh position={[-0.15, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.5, 8]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0.15, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.5, 8]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* Water splash effect when hit */}
      {pedestrian.hit && (
        <group position={[0, 1, 0]}>
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2;
            return (
              <mesh
                key={i}
                position={[Math.cos(angle) * 0.5, Math.sin(angle) * 0.5, 0]}
              >
                <sphereGeometry args={[0.1, 8, 8]} />
                <meshStandardMaterial
                  color="#4cc9f0"
                  transparent
                  opacity={0.7}
                />
              </mesh>
            );
          })}
        </group>
      )}
    </group>
  );
};
