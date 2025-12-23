import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '../store/gameStore';
import * as THREE from 'three';

const RoadSegment = ({ position }: { position: [number, number, number] }) => {
  return (
    <group position={position}>
      {/* Main road */}
      <mesh receiveShadow position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6, 20]} />
        <meshStandardMaterial color="#555555" />
      </mesh>

      {/* Center line dashes */}
      {Array.from({ length: 10 }).map((_, i) => (
        <mesh key={`center-${i}`} position={[0, 0.01, -9 + i * 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[0.1, 1]} />
          <meshStandardMaterial color="#ffff00" />
        </mesh>
      ))}

      {/* Left sidewalk */}
      <mesh receiveShadow position={[-3.5, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1, 20]} />
        <meshStandardMaterial color="#888888" />
      </mesh>

      {/* Right sidewalk */}
      <mesh receiveShadow position={[3.5, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1, 20]} />
        <meshStandardMaterial color="#888888" />
      </mesh>

      {/* Left edge */}
      <mesh receiveShadow position={[-4, 0.05, 0]}>
        <boxGeometry args={[0.2, 0.1, 20]} />
        <meshStandardMaterial color="#333333" />
      </mesh>

      {/* Right edge */}
      <mesh receiveShadow position={[4, 0.05, 0]}>
        <boxGeometry args={[0.2, 0.1, 20]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
    </group>
  );
};

export const Road = () => {
  const roadGroupRef = useRef<THREE.Group>(null);
  const gameSpeed = useGameStore((state) => state.gameSpeed);
  const isGameStarted = useGameStore((state) => state.isGameStarted);
  const isGameOver = useGameStore((state) => state.isGameOver);

  useFrame((_, delta) => {
    if (!isGameStarted || isGameOver || !roadGroupRef.current) return;

    // Move road segments forward
    roadGroupRef.current.position.z += gameSpeed * delta;

    // Reset position when segment moves too far
    if (roadGroupRef.current.position.z > 20) {
      roadGroupRef.current.position.z -= 20;
    }
  });

  return (
    <group ref={roadGroupRef}>
      {/* Create 3 segments for seamless loop */}
      <RoadSegment position={[0, 0, 0]} />
      <RoadSegment position={[0, 0, -20]} />
      <RoadSegment position={[0, 0, -40]} />
    </group>
  );
};
